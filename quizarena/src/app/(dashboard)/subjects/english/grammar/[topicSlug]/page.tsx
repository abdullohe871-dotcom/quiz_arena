import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, PlayCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getServerI18n } from "@/lib/i18n/server";
import { getGrammarTopicWithTests } from "@/lib/english/grammar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function GrammarTopicTestsPage({
  params,
}: {
  params: Promise<{ topicSlug: string }>;
}) {
  const { topicSlug } = await params;
  const { locale, t } = await getServerI18n();
  const data = getGrammarTopicWithTests(topicSlug);
  if (!data) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const bestScores: Record<number, number> = {};
  if (user) {
    try {
      const { data: topicRow } = await supabase
        .from("grammar_topics")
        .select("id")
        .eq("slug", topicSlug)
        .maybeSingle();
      if (topicRow?.id) {
        const { data: attempts } = await supabase
          .from("user_test_attempts")
          .select("score_percent, grammar_tests(test_number)")
          .eq("user_id", user.id)
          .eq("topic_id", topicRow.id);

        for (const a of attempts ?? []) {
          const rel = a.grammar_tests as unknown as { test_number?: number } | null;
          if (!rel?.test_number) continue;
          const prev = bestScores[rel.test_number] ?? -1;
          bestScores[rel.test_number] = Math.max(prev, Math.round(Number(a.score_percent)));
        }
      }
    } catch {
      // Gracefully ignore before migration
    }
  }

  return (
    <div className="space-y-6 qf-reveal-in">
      <div className="space-y-3">
        <Link
          href="/subjects/english/grammar"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.grammar.backToTopics}
        </Link>

        <div className="rounded-2xl bg-card border border-border p-6 shadow-qf-card space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="pro">{data.topic.group_name}</Badge>
            <Badge variant="secondary">{data.topic.cefr_level}</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{data.topic.title}</h1>
          <p className="text-sm text-muted-foreground">
            {locale === "en" ? data.topic.description_en : data.topic.description_uz}
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {data.tests.map((test) => {
          const best = bestScores[test.test_number];
          const done = best !== undefined;
          return (
            <Link
              key={test.test_number}
              href={`/subjects/english/grammar/${data.topic.slug}/${test.test_number}`}
              className="group"
            >
              <Card className="h-full hover:border-primary/50 hover:shadow-qf transition-all">
                <CardContent className="p-5 flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-base font-bold group-hover:text-primary transition-colors">
                      {test.title}
                    </span>
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : (
                      <PlayCircle className="h-5 w-5 text-primary/70 group-hover:text-primary" />
                    )}
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="capitalize">{test.difficulty}</span>
                    <span className="font-medium text-foreground">
                      {done ? `${t.grammar.bestScore}: ${best}%` : `15 ${t.grammar.questionsLabel}`}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

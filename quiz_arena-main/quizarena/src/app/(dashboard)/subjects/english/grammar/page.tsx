import Link from "next/link";
import { ArrowLeft, GraduationCap, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getServerI18n } from "@/lib/i18n/server";
import { getAllGrammarTopics } from "@/lib/english/grammar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function GrammarTopicsPage() {
  const { locale, t } = await getServerI18n();
  const topics = getAllGrammarTopics();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const completedByTopic: Record<string, number> = {};
  if (user) {
    try {
      const { data } = await supabase
        .from("user_test_attempts")
        .select("test_id, grammar_topics(slug)")
        .eq("user_id", user.id);

      const seen = new Map<string, Set<string>>();
      for (const row of data ?? []) {
        const rel = row.grammar_topics as unknown as { slug?: string } | null;
        if (!rel?.slug || !row.test_id) continue;
        if (!seen.has(rel.slug)) seen.set(rel.slug, new Set());
        seen.get(rel.slug)!.add(row.test_id);
      }
      for (const [slug, s] of seen.entries()) {
        completedByTopic[slug] = s.size;
      }
    } catch {
      // Migration 0005 not yet run — show 0 gracefully
    }
  }

  const groups = new Map<string, typeof topics>();
  for (const topic of topics) {
    if (!groups.has(topic.group_name)) groups.set(topic.group_name, []);
    groups.get(topic.group_name)!.push(topic);
  }

  return (
    <div className="space-y-8 qf-reveal-in">
      <div className="space-y-3">
        <Link
          href="/subjects/english"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.grammar.backToEnglish}
        </Link>

        <div className="rounded-2xl bg-qf-deep text-white p-6 shadow-qf space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-200">
            <GraduationCap className="h-4 w-4" />
            30 Topics • 600 Tests • 9,000 Interactive Exercises
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{t.grammar.title}</h1>
          <p className="text-sm text-slate-200 max-w-2xl">{t.grammar.subtitle}</p>
        </div>
      </div>

      {Array.from(groups.entries()).map(([groupName, groupTopics]) => (
        <section key={groupName} className="space-y-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">{groupName}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {groupTopics.map((topic) => {
              const done = completedByTopic[topic.slug] ?? 0;
              const desc = locale === "en" ? topic.description_en : topic.description_uz;
              return (
                <Link
                  key={topic.slug}
                  href={`/subjects/english/grammar/${topic.slug}`}
                  className="group"
                >
                  <Card className="h-full border-border hover:border-primary/50 hover:shadow-qf transition-all overflow-hidden">
                    <div className="h-1 bg-qf-primary opacity-80 group-hover:opacity-100" />
                    <CardHeader className="pb-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="secondary">{topic.cefr_level}</Badge>
                        <span className="text-xs font-semibold text-primary">
                          {topic.tests_count} {t.grammar.testsLabel}
                        </span>
                      </div>
                      <CardTitle className="text-base flex items-center justify-between gap-2 group-hover:text-primary transition-colors">
                        <span>{topic.title}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                      </CardTitle>
                      <CardDescription className="text-xs">{desc}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-1">
                        <span>300 exercises</span>
                        <span>
                          {done}/{topic.tests_count} {t.grammar.completed.toLowerCase()}
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                        <div
                          className="h-full bg-qf-primary rounded-full"
                          style={{ width: `${Math.round((done / topic.tests_count) * 100)}%` }}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

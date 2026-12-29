import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getServerI18n } from "@/lib/i18n/server";
import { mergeAdditionalSubjects } from "@/lib/subjects/catalog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import type { Subject } from "@/types/database";
import type { Quiz } from "@/types/quiz";

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; subject?: string; lang?: string; difficulty?: string }>;
}) {
  const sp = await searchParams;
  const { locale, t } = await getServerI18n();
  const supabase = await createClient();

  const { data: subjectsData } = await supabase.from("subjects").select("*").order("sort_order");
  const subjects = mergeAdditionalSubjects((subjectsData ?? []) as Subject[]);
  const subjectMap = new Map(subjects.map((s) => [s.id, s]));

  let query = supabase
    .from("quizzes")
    .select("*, questions(count)")
    .eq("status", "published")
    .eq("visibility", "public")
    .order("created_at", { ascending: false });

  if (sp.subject && !sp.subject.startsWith("builtin-")) query = query.eq("subject_id", sp.subject);
  if (sp.lang) query = query.eq("language", sp.lang);
  if (sp.difficulty) query = query.eq("difficulty", sp.difficulty);
  if (sp.q) query = query.ilike("title", `%${sp.q}%`);

  const { data: quizData } = await query;
  const quizzes = sp.subject?.startsWith("builtin-")
    ? []
    : ((quizData ?? []) as (Quiz & { questions?: { count: number }[] })[]);

  const getSubjectName = (id: string) => {
    const s = subjectMap.get(id);
    if (!s) return "";
    return locale === "ru" ? s.name_ru : locale === "en" ? s.name_en : s.name_uz;
  };

  return (
    <div className="space-y-6 qf-reveal-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {t.explore.title}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">{t.explore.subtitle}</p>
      </div>

      <form className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 bg-card p-4 rounded-2xl border border-border shadow-qf-card">
        <div className="relative lg:col-span-2">
          <Search className="h-4 w-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            name="q"
            defaultValue={sp.q || ""}
            placeholder={t.explore.searchPlaceholder}
            className="pl-10 rounded-xl"
          />
        </div>
        <select
          name="subject"
          defaultValue={sp.subject || ""}
          className="h-10 rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">{t.explore.allSubjects}</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {getSubjectName(s.id)}
            </option>
          ))}
        </select>
        <select
          name="lang"
          defaultValue={sp.lang || ""}
          className="h-10 rounded-xl border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">{t.explore.allLanguages}</option>
          <option value="uz">UZ</option>
          <option value="ru">RU</option>
          <option value="en">EN</option>
        </select>
        <Button type="submit">{t.explore.startQuiz.split(" ")[0]} / Filter</Button>
      </form>

      {quizzes.length === 0 ? (
        <Card className="border-dashed border-input bg-secondary/35">
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            {t.explore.noResults}
          </CardContent>
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quizzes.map((quiz) => (
            <Card key={quiz.id} className="flex flex-col hover:border-primary/45 transition-all">
              <CardHeader className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <Badge variant="secondary">{getSubjectName(quiz.subject_id)}</Badge>
                  <Badge variant="outline" className="uppercase">
                    {quiz.language}
                  </Badge>
                </div>
                <CardTitle className="text-base">{quiz.title}</CardTitle>
                <CardDescription className="line-clamp-2">
                  {quiz.description || quiz.difficulty}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between pt-0 border-t border-border/60 mt-auto py-4">
                <span className="text-xs text-muted-foreground">
                  {quiz.questions?.[0]?.count ?? 0} {t.quizzes.questionsCount} •{" "}
                  {quiz.attempts_count}
                </span>
                <Link href={`/quiz/${quiz.share_slug}`}>
                  <Button size="sm">{t.explore.startQuiz}</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

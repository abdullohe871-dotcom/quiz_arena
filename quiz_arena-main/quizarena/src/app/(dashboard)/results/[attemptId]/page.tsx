import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getServerI18n } from "@/lib/i18n/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default async function ResultsPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = await params;
  const { t } = await getServerI18n();
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: attempt } = await supabase
    .from("quiz_attempts")
    .select("*, quizzes(title, share_slug, passing_score)")
    .eq("id", attemptId)
    .maybeSingle();

  if (!attempt) notFound();

  const { data: answers } = await supabase
    .from("student_answers")
    .select("id, question_id, is_correct, points_earned, text_answer, questions(prompt, question_type, points)")
    .eq("attempt_id", attemptId);

  const quizMeta = attempt.quizzes as { title: string; share_slug: string; passing_score: number } | null;
  const passed = Number(attempt.percentage) >= (quizMeta?.passing_score ?? 60);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>{t.results.title}: {quizMeta?.title}</CardTitle>
            <Badge variant={attempt.needs_manual_grading ? "pro" : passed ? "default" : "outline"}>
              {attempt.needs_manual_grading
                ? t.results.pending
                : passed
                ? t.results.passed
                : t.results.notPassed}
            </Badge>
          </div>
          {attempt.needs_manual_grading && (
            <p className="text-sm text-amber-700 dark:text-amber-400">{t.results.manualPending}</p>
          )}
        </CardHeader>
        <CardContent className="grid sm:grid-cols-3 gap-4">
          <div className="rounded-xl bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground">{t.results.score}</p>
            <p className="text-2xl font-bold">{attempt.score} / {attempt.max_score}</p>
          </div>
          <div className="rounded-xl bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground">{t.results.percentage}</p>
            <p className="text-2xl font-bold">{attempt.percentage}%</p>
          </div>
          <div className="rounded-xl bg-muted/50 p-4">
            <p className="text-xs text-muted-foreground">{t.results.timeSpent}</p>
            <p className="text-2xl font-bold">{attempt.time_spent_seconds}s</p>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {(answers ?? []).map((ans, idx) => {
          const q = ans.questions as { prompt?: string; question_type?: string; points?: number } | null;
          return (
            <Card key={ans.id}>
              <CardContent className="p-4 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium">#{idx + 1}. {q?.prompt}</p>
                  {ans.text_answer && (
                    <p className="text-xs text-muted-foreground">{ans.text_answer}</p>
                  )}
                </div>
                <Badge variant={ans.is_correct === null ? "pro" : ans.is_correct ? "default" : "outline"}>
                  {ans.is_correct === null
                    ? t.results.pending
                    : ans.is_correct
                    ? t.results.correct
                    : t.results.incorrect}
                </Badge>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="flex gap-3">
        <Link href="/explore">
          <Button variant="outline">{t.results.backToExplore}</Button>
        </Link>
        {quizMeta?.share_slug && (
          <Link href={`/quiz/${quizMeta.share_slug}`}>
            <Button>{t.results.retake}</Button>
          </Link>
        )}
      </div>
    </div>
  );
}

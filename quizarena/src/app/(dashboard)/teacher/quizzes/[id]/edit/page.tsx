import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdmin, isTeacherOrAdmin } from "@/lib/auth/roles";
import { getUserEntitlements } from "@/lib/subscriptions/entitlements";
import { QuizEditor } from "@/components/quizzes/quiz-editor";
import type { Subject, UserRole } from "@/types/database";
import type { Category, QuestionDraft, Quiz } from "@/types/quiz";

export default async function EditQuizPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const [{ data: profile }, { data: quiz }] = await Promise.all([
    supabase.from("profiles").select("role").eq("id", user.id).single(),
    supabase.from("quizzes").select("*").eq("id", id).maybeSingle(),
  ]);

  const role = profile?.role as UserRole | null;
  // unified dashboard: role redirect removed
  if (!quiz) notFound();
  if (quiz.owner_id !== user.id && !isAdmin(role)) redirect("/teacher/quizzes");

  const [{ data: subjects }, { data: categories }, { data: questions }, entitlements] = await Promise.all([
    supabase.from("subjects").select("*").order("sort_order"),
    supabase.from("categories").select("*").order("sort_order"),
    supabase
      .from("questions")
      .select("*, answer_options(*)")
      .eq("quiz_id", id)
      .order("sort_order", { ascending: true }),
    getUserEntitlements(user.id),
  ]);

  const mappedQuestions: QuestionDraft[] = (questions ?? []).map((q) => ({
    id: q.id,
    question_type: q.question_type,
    prompt: q.prompt,
    explanation: q.explanation || "",
    media_url: q.media_url || null,
    accepted_answers: q.accepted_answers || [],
    case_sensitive: Boolean(q.case_sensitive),
    rubric: q.rubric || null,
    points: q.points,
    time_limit_seconds: q.time_limit_seconds,
    sort_order: q.sort_order,
    options: (q.answer_options ?? [])
      .sort((a: { sort_order: number }, b: { sort_order: number }) => a.sort_order - b.sort_order)
      .map((opt: { id: string; option_text: string; match_text?: string | null; is_correct: boolean; sort_order: number }) => ({
        id: opt.id,
        option_text: opt.option_text,
        match_text: opt.match_text || null,
        is_correct: opt.is_correct,
        sort_order: opt.sort_order,
      })),
  }));

  return (
    <QuizEditor
      initialQuiz={quiz as Quiz}
      initialQuestions={mappedQuestions}
      subjects={(subjects ?? []) as Subject[]}
      categories={(categories ?? []) as Category[]}
      isProOrAdmin={isAdmin(role) || entitlements.isPro}
    />
  );
}

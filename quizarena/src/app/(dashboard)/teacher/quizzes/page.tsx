import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdmin, isTeacherOrAdmin } from "@/lib/auth/roles";
import { mergeAdditionalSubjects } from "@/lib/subjects/catalog";
import { QuizList } from "@/components/quizzes/quiz-list";
import type { Subject, UserRole } from "@/types/database";
import type { Quiz } from "@/types/quiz";

export default async function TeacherQuizzesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  const role = (profile?.role as UserRole | null) ?? "teacher";
  // unified dashboard: role redirect removed

  let query = supabase
    .from("quizzes")
    .select("*, questions(count)")
    .order("updated_at", { ascending: false });

  if (!isAdmin(role)) {
    query = query.eq("owner_id", user.id);
  }

  const [{ data: quizzes }, { data: subjects }] = await Promise.all([
    query,
    supabase.from("subjects").select("*").order("sort_order"),
  ]);

  return (
    <QuizList
      initialQuizzes={(quizzes ?? []) as (Quiz & { questions?: { count: number }[] })[]}
      subjects={mergeAdditionalSubjects((subjects ?? []) as Subject[])}
    />
  );
}

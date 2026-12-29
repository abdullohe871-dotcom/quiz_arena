import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isAdmin, isTeacherOrAdmin } from "@/lib/auth/roles";
import { getUserEntitlements } from "@/lib/subscriptions/entitlements";
import { QuizEditor } from "@/components/quizzes/quiz-editor";
import type { Subject, UserRole } from "@/types/database";
import type { Category } from "@/types/quiz";

export default async function NewQuizPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  const role = profile?.role as UserRole | null;
  // unified dashboard: role redirect removed

  const [{ data: subjects }, { data: categories }, entitlements] = await Promise.all([
    supabase.from("subjects").select("*").order("sort_order"),
    supabase.from("categories").select("*").order("sort_order"),
    getUserEntitlements(user.id),
  ]);

  return (
    <QuizEditor
      initialQuiz={null}
      initialQuestions={[]}
      subjects={(subjects ?? []) as Subject[]}
      categories={(categories ?? []) as Category[]}
      isProOrAdmin={isAdmin(role) || entitlements.isPro}
    />
  );
}

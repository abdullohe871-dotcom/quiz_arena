import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { isAdmin } from "@/lib/auth/roles";
import type { UserRole } from "@/types/database";

export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [{ data: profile }, { data: source }] = await Promise.all([
    supabase.from("profiles").select("role").eq("id", user.id).single(),
    supabase.from("quizzes").select("*").eq("id", id).maybeSingle(),
  ]);

  if (!source) return NextResponse.json({ error: "Quiz not found" }, { status: 404 });
  if (source.owner_id !== user.id && !isAdmin(profile?.role as UserRole)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { data: copy, error: copyErr } = await supabase
    .from("quizzes")
    .insert({
      owner_id: user.id,
      subject_id: source.subject_id,
      category_id: source.category_id,
      title: `${source.title} (Copy)`,
      description: source.description,
      language: source.language,
      difficulty: source.difficulty,
      grade_level: source.grade_level,
      status: "draft",
      visibility: source.visibility,
      is_timed: source.is_timed,
      time_limit_seconds: source.time_limit_seconds,
      shuffle_questions: source.shuffle_questions,
      shuffle_options: source.shuffle_options,
      passing_score: source.passing_score,
    })
    .select("*")
    .single();

  if (copyErr || !copy) return NextResponse.json({ error: copyErr?.message || "Failed" }, { status: 400 });

  const { data: questions } = await supabase
    .from("questions")
    .select("*, answer_options(*)")
    .eq("quiz_id", id)
    .order("sort_order", { ascending: true });

  for (const q of questions ?? []) {
    const { data: newQ } = await supabase
      .from("questions")
      .insert({
        quiz_id: copy.id,
        question_type: q.question_type,
        prompt: q.prompt,
        explanation: q.explanation,
        points: q.points,
        time_limit_seconds: q.time_limit_seconds,
        sort_order: q.sort_order,
      })
      .select("id")
      .single();

    if (newQ && Array.isArray(q.answer_options) && q.answer_options.length > 0) {
      await supabase.from("answer_options").insert(
        q.answer_options.map((opt: { option_text: string; is_correct: boolean; sort_order: number }) => ({
          question_id: newQ.id,
          option_text: opt.option_text,
          is_correct: opt.is_correct,
          sort_order: opt.sort_order,
        }))
      );
    }
  }

  return NextResponse.json({ quiz: copy }, { status: 201 });
}

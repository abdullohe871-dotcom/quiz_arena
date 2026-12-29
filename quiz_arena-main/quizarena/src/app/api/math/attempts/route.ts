import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const attemptSchema = z.object({
  subjectSlug: z.string().min(1).max(60),
  grade: z.number().int().min(1).max(9).nullable().optional(),
  testNumber: z.number().int().min(1).max(15),
  totalQuestions: z.number().int().min(1).max(20),
  correctCount: z.number().int().min(0).max(20),
  incorrectCount: z.number().int().min(0).max(20),
  unansweredCount: z.number().int().min(0).max(20),
  scorePercent: z.number().min(0).max(100),
  timerPerQuestionSec: z.union([
    z.literal(15),
    z.literal(20),
    z.literal(25),
    z.literal(30),
  ]),
  timeSpentSec: z.number().int().min(0),
  answers: z.array(
    z.object({
      questionNumber: z.number().int().min(1).max(20),
      userAnswer: z.string().nullable(),
      isCorrect: z.boolean(),
      isUnanswered: z.boolean(),
    })
  ),
});

export async function GET(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ attempts: [] }, { status: 200 });

  const { searchParams } = new URL(request.url);
  const subjectSlug = searchParams.get("subjectSlug");
  try {
    let query = supabase
      .from("user_math_attempts")
      .select("grade, score_percent, completed_at, math_tests(test_number), math_subjects(slug)")
      .eq("user_id", user.id)
      .order("completed_at", { ascending: false });

    if (subjectSlug) {
      const { data: subj } = await supabase
        .from("math_subjects")
        .select("id")
        .eq("slug", subjectSlug)
        .maybeSingle();
      if (subj?.id) query = query.eq("subject_id", subj.id);
    }

    const { data } = await query;
    return NextResponse.json({ attempts: data ?? [] });
  } catch {
    return NextResponse.json({ attempts: [] });
  }
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = attemptSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid attempt payload" }, { status: 400 });
  }

  const d = parsed.data;
  const { data: subject } = await supabase
    .from("math_subjects")
    .select("id")
    .eq("slug", d.subjectSlug)
    .maybeSingle();

  if (!subject) {
    return NextResponse.json(
      { saved: false, needsSeed: true, message: "Seed math tables in Supabase to persist attempts." },
      { status: 200 }
    );
  }

  let testQuery = supabase
    .from("math_tests")
    .select("id, class_id")
    .eq("subject_id", subject.id)
    .eq("test_number", d.testNumber);

  if (d.grade) {
    testQuery = testQuery.eq("grade", d.grade);
  } else {
    testQuery = testQuery.is("grade", null);
  }

  const { data: test } = await testQuery.maybeSingle();
  if (!test) {
    return NextResponse.json({ saved: false, needsSeed: true }, { status: 200 });
  }

  const { data: attempt, error } = await supabase
    .from("user_math_attempts")
    .insert({
      user_id: user.id,
      subject_id: subject.id,
      class_id: test.class_id ?? null,
      test_id: test.id,
      grade: d.grade ?? null,
      total_questions: d.totalQuestions,
      correct_count: d.correctCount,
      incorrect_count: d.incorrectCount,
      unanswered_count: d.unansweredCount,
      score_percent: d.scorePercent,
      timer_per_question_sec: d.timerPerQuestionSec,
      time_spent_sec: d.timeSpentSec,
    })
    .select("id")
    .single();

  if (error || !attempt) {
    return NextResponse.json({ saved: false, error: error?.message }, { status: 500 });
  }

  if (d.answers.length > 0) {
    await supabase.from("user_math_answers").insert(
      d.answers.map((a) => ({
        attempt_id: attempt.id,
        question_number: a.questionNumber,
        user_answer: a.userAnswer,
        is_correct: a.isCorrect,
        is_unanswered: a.isUnanswered,
      }))
    );
  }

  return NextResponse.json({ saved: true, attemptId: attempt.id });
}

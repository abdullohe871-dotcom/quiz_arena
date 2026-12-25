import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const attemptSchema = z.object({
  topicSlug: z.string().min(1).max(80),
  testNumber: z.number().int().min(1).max(20),
  totalQuestions: z.number().int().min(1).max(15),
  correctCount: z.number().int().min(0).max(15),
  incorrectCount: z.number().int().min(0).max(15),
  unansweredCount: z.number().int().min(0).max(15),
  scorePercent: z.number().min(0).max(100),
  timerPerQuestionSec: z.number().int().min(15).max(30),
  timeSpentSec: z.number().int().min(0),
  answers: z.array(
    z.object({
      questionNumber: z.number().int().min(1).max(15),
      selectedLabel: z.enum(["A", "B", "C", "D"]).nullable(),
      isCorrect: z.boolean(),
      isUnanswered: z.boolean(),
    })
  ),
});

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
  const { data: topic } = await supabase
    .from("grammar_topics")
    .select("id")
    .eq("slug", d.topicSlug)
    .maybeSingle();

  if (!topic) {
    return NextResponse.json(
      { saved: false, needsSeed: true, message: "Seed grammar tables in Supabase to persist attempts." },
      { status: 200 }
    );
  }

  const { data: test } = await supabase
    .from("grammar_tests")
    .select("id")
    .eq("topic_id", topic.id)
    .eq("test_number", d.testNumber)
    .maybeSingle();

  if (!test) {
    return NextResponse.json({ saved: false, needsSeed: true }, { status: 200 });
  }

  const { data: attempt, error } = await supabase
    .from("user_test_attempts")
    .insert({
      user_id: user.id,
      topic_id: topic.id,
      test_id: test.id,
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
    return NextResponse.json({ saved: false, error: error?.message }, { status: 400 });
  }

  const { data: qRows } = await supabase
    .from("grammar_questions")
    .select("id, question_number")
    .eq("test_id", test.id);

  if (qRows && qRows.length > 0) {
    const qMap = new Map(qRows.map((q) => [q.question_number, q.id]));
  if (qRows && qRows.length > 0) {
    const qMap = new Map(qRows.map((q) => [q.question_number, q.id]));

    const rows = d.answers
      .map((a) => {
        const qid = qMap.get(a.questionNumber);
        if (!qid) return null;
        return {
          attempt_id: attempt.id,
          user_id: user.id,
          question_id: qid,
          selected_label: a.selectedLabel,
          is_correct: a.isCorrect,
          is_unanswered: a.isUnanswered,
        };
      })
      .filter((row): row is NonNullable<typeof row> => row !== null);

    if (rows.length > 0) {
      await supabase.from("user_question_answers").insert(rows);
    }
  }

  return NextResponse.json({ saved: true, attemptId: attempt.id });
}
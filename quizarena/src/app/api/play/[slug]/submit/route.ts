import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const submitSchema = z.object({
  time_spent_seconds: z.number().int().min(0).default(0),
  answers: z.array(
    z.object({
      question_id: z.string().uuid(),
      selected_option_ids: z.array(z.string()).optional().default([]),
      text_answer: z.string().max(10000).optional(),
      matching_answer: z.record(z.string(), z.string()).optional(),
      ordering_answer: z.array(z.string()).optional(),
    })
  ),
});

function normalize(val: string, caseSensitive: boolean): string {
  const trimmed = val.trim().replace(/\s+/g, " ");
  return caseSensitive ? trimmed : trimmed.toLowerCase();
}

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = submitSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }

  const admin = createAdminClient();
  const { data: quiz } = await admin
    .from("quizzes")
    .select("id, passing_score, attempts_count, owner_id, status, visibility")
    .eq("share_slug", slug)
    .maybeSingle();

  if (!quiz) return NextResponse.json({ error: "Quiz not found" }, { status: 404 });

  // Same access rule as loading the quiz (GET /api/play/[slug]).
  let canPlay =
    quiz.owner_id === user.id ||
    (quiz.status === "published" && (quiz.visibility === "public" || quiz.visibility === "unlisted"));
  if (!canPlay) {
    const { data: prof } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
    canPlay = prof?.role === "admin";
  }
  if (!canPlay) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { data: questions } = await admin
    .from("questions")
    .select("id, question_type, points, accepted_answers, case_sensitive, answer_options(id, option_text, match_text, is_correct, sort_order)")
    .eq("quiz_id", quiz.id)
    .order("sort_order", { ascending: true });

  const answerMap = new Map(parsed.data.answers.map((a) => [a.question_id, a]));

  let score = 0;
  let maxScore = 0;
  let pendingManualPoints = 0;
  let needsManualGrading = false;
  const gradedRows: Array<{
    question_id: string;
    selected_option_ids: string[];
    text_answer: string | null;
    json_answer: Record<string, unknown> | null;
    is_correct: boolean | null;
    points_earned: number;
  }> = [];

  for (const q of questions ?? []) {
    const submitted = answerMap.get(q.id);
    const pts = q.points ?? 1;
    maxScore += pts;
    const opts = (q.answer_options ?? []).sort((a, b) => a.sort_order - b.sort_order);

    let isCorrect: boolean | null = false;
    let earned = 0;
    let jsonAns: Record<string, unknown> | null = null;

    if (q.question_type === "essay") {
      isCorrect = null;
      needsManualGrading = true;
      pendingManualPoints += pts;
    } else if (q.question_type === "fill_blank" || q.question_type === "short_answer") {
      const userText = normalize(submitted?.text_answer || "", q.case_sensitive);
      const accepted = (q.accepted_answers ?? []).map((x: string) => normalize(x, q.case_sensitive));
      isCorrect = userText.length > 0 && accepted.includes(userText);
      earned = isCorrect ? pts : 0;
    } else if (q.question_type === "matching") {
      const map = submitted?.matching_answer ?? {};
      jsonAns = { matching: map };
      isCorrect =
        opts.length > 0 &&
        opts.every((o) => (map[o.id] || "").trim() === (o.match_text || "").trim());
      earned = isCorrect ? pts : 0;
    } else if (q.question_type === "ordering") {
      const order = submitted?.ordering_answer ?? [];
      jsonAns = { ordering: order };
      const expected = opts.map((o) => o.id);
      isCorrect =
        expected.length > 0 &&
        order.length === expected.length &&
        expected.every((id, idx) => order[idx] === id);
      earned = isCorrect ? pts : 0;
    } else {
      // single_choice, multiple_select, true_false, image, audio
      const correctIds = opts.filter((o) => o.is_correct).map((o) => o.id).sort();
      const selected = [...(submitted?.selected_option_ids ?? [])].sort();
      isCorrect =
        correctIds.length > 0 &&
        selected.length === correctIds.length &&
        correctIds.every((id, idx) => selected[idx] === id);
      earned = isCorrect ? pts : 0;
    }

    score += earned;
    gradedRows.push({
      question_id: q.id,
      selected_option_ids: submitted?.selected_option_ids ?? [],
      text_answer: submitted?.text_answer ?? null,
      json_answer: jsonAns,
      is_correct: isCorrect,
      points_earned: earned,
    });
  }

  const autoDenominator = Math.max(maxScore - pendingManualPoints, 1);
  const percentage = Math.round((score / autoDenominator) * 10000) / 100;

  const { data: attempt, error: attErr } = await admin
    .from("quiz_attempts")
    .insert({
      quiz_id: quiz.id,
      user_id: user.id,
      score,
      max_score: maxScore,
      percentage: Math.min(percentage, 100),
      time_spent_seconds: parsed.data.time_spent_seconds,
      status: needsManualGrading ? "pending_review" : "completed",
      needs_manual_grading: needsManualGrading,
      pending_manual_points: pendingManualPoints,
      completed_at: new Date().toISOString(),
    })
    .select("id")
    .single();

  if (attErr || !attempt) {
    return NextResponse.json({ error: attErr?.message || "Failed to save attempt" }, { status: 400 });
  }

  if (gradedRows.length > 0) {
    await admin.from("student_answers").insert(
      gradedRows.map((r) => ({ ...r, attempt_id: attempt.id }))
    );
  }

  await admin
    .from("quizzes")
    .update({ attempts_count: (quiz.attempts_count || 0) + 1 })
    .eq("id", quiz.id);

  return NextResponse.json({ attemptId: attempt.id });
}

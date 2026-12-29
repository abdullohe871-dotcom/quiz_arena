import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { isAdmin } from "@/lib/auth/roles";
import { PAYMENTS_ENABLED, STANDARD_QUESTION_TYPES } from "@/config/site";
import { getUserEntitlements } from "@/lib/subscriptions/entitlements";
import type { UserRole } from "@/types/database";

const optionSchema = z.object({
  option_text: z.string().min(1).max(400),
  match_text: z.string().max(400).nullable().optional(),
  is_correct: z.boolean().default(false),
  sort_order: z.number().int().min(0),
});

const questionSchema = z.object({
  question_type: z.enum([
    "single_choice",
    "multiple_select",
    "true_false",
    "fill_blank",
    "matching",
    "ordering",
    "image",
    "audio",
    "short_answer",
    "essay",
  ]),
  prompt: z.string().min(1).max(2000),
  explanation: z.string().max(1500).optional().default(""),
  media_url: z.string().max(1000).nullable().optional(),
  accepted_answers: z.array(z.string().min(1).max(300)).optional().default([]),
  case_sensitive: z.boolean().optional().default(false),
  rubric: z.object({ criteria: z.string().max(2000) }).nullable().optional(),
  points: z.number().int().min(0).max(100).default(1),
  time_limit_seconds: z.number().int().min(5).max(900).nullable().optional(),
  sort_order: z.number().int().min(0),
  options: z.array(optionSchema).max(12).optional().default([]),
});

const saveQuestionsSchema = z.object({
  questions: z.array(questionSchema).max(100),
});

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [{ data: profile }, { data: quiz }] = await Promise.all([
    supabase.from("profiles").select("role").eq("id", user.id).single(),
    supabase.from("quizzes").select("id, owner_id").eq("id", id).maybeSingle(),
  ]);

  const role = profile?.role as UserRole | null;
  if (!quiz) return NextResponse.json({ error: "Quiz not found" }, { status: 404 });
  if (quiz.owner_id !== user.id && !isAdmin(role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await request.json().catch(() => null);
  const parsed = saveQuestionsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid questions payload", details: parsed.error.flatten() }, { status: 400 });
  }

  // Server-side Standard vs Pro question type enforcement
  const entitlements = await getUserEntitlements(user.id);
  const hasFullAccess = !PAYMENTS_ENABLED || isAdmin(role) || entitlements.isPro;
  if (!hasFullAccess) {
    const allowedSet = new Set<string>(STANDARD_QUESTION_TYPES);
    const forbiddenQ = parsed.data.questions.find((q) => !allowedSet.has(q.question_type));
    if (forbiddenQ) {
      return NextResponse.json(
        {
          error:
            "Standard plan only allows Single-choice and True/False questions. Upgrade to Pro to unlock all 10 question types.",
        },
        { status: 403 }
      );
    }
  }

  const { error: delError } = await supabase.from("questions").delete().eq("quiz_id", id);
  if (delError) return NextResponse.json({ error: delError.message }, { status: 400 });

  for (let i = 0; i < parsed.data.questions.length; i++) {
    const q = parsed.data.questions[i];
    const { data: insertedQ, error: qErr } = await supabase
      .from("questions")
      .insert({
        quiz_id: id,
        question_type: q.question_type,
        prompt: q.prompt,
        explanation: q.explanation || null,
        media_url: q.media_url || null,
        accepted_answers: q.accepted_answers ?? [],
        case_sensitive: q.case_sensitive ?? false,
        rubric: q.rubric ?? null,
        points: q.points,
        time_limit_seconds: q.time_limit_seconds ?? null,
        sort_order: i,
      })
      .select("id")
      .single();

    if (qErr || !insertedQ) {
      return NextResponse.json({ error: qErr?.message || "Failed to save question" }, { status: 400 });
    }

    if (q.options.length > 0) {
      const opts = q.options.map((opt, idx) => ({
        question_id: insertedQ.id,
        option_text: opt.option_text,
        match_text: opt.match_text ?? null,
        is_correct: opt.is_correct,
        sort_order: idx,
      }));
      const { error: optErr } = await supabase.from("answer_options").insert(opts);
      if (optErr) return NextResponse.json({ error: optErr.message }, { status: 400 });
    }
  }

  return NextResponse.json({ saved: true, count: parsed.data.questions.length });
}

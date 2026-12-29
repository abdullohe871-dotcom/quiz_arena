import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { isAdmin } from "@/lib/auth/roles";
import type { UserRole } from "@/types/database";

const updateQuizSchema = z.object({
  title: z.string().min(2).max(160).optional(),
  description: z.string().max(1000).optional(),
  subject_id: z.string().uuid().optional(),
  category_id: z.string().uuid().nullable().optional(),
  language: z.enum(["uz", "ru", "en"]).optional(),
  difficulty: z.string().min(1).max(40).optional(),
  grade_level: z.string().max(40).nullable().optional(),
  status: z.enum(["draft", "published", "archived"]).optional(),
  visibility: z.enum(["public", "unlisted", "private"]).optional(),
  is_timed: z.boolean().optional(),
  time_limit_seconds: z.number().int().positive().nullable().optional(),
  shuffle_questions: z.boolean().optional(),
  shuffle_options: z.boolean().optional(),
  passing_score: z.number().int().min(0).max(100).optional(),
  background_theme: z.string().min(1).max(60).optional(),
  animation_effect: z.string().min(1).max(60).optional(),
});

async function assertAccess(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };

  const [{ data: profile }, { data: quiz }] = await Promise.all([
    supabase.from("profiles").select("role").eq("id", user.id).single(),
    supabase.from("quizzes").select("*").eq("id", id).maybeSingle(),
  ]);

  if (!quiz) return { error: NextResponse.json({ error: "Quiz not found" }, { status: 404 }) };
  if (quiz.owner_id !== user.id && !isAdmin(profile?.role as UserRole)) {
    return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }
  return { supabase, user, quiz };
}

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ctx = await assertAccess(id);
  if ("error" in ctx) return ctx.error;

  const { data: questions } = await ctx.supabase
    .from("questions")
    .select("*, answer_options(*)")
    .eq("quiz_id", id)
    .order("sort_order", { ascending: true });

  return NextResponse.json({ quiz: ctx.quiz, questions: questions ?? [] });
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ctx = await assertAccess(id);
  if ("error" in ctx) return ctx.error;

  const body = await request.json().catch(() => null);
  const parsed = updateQuizSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload", details: parsed.error.flatten() }, { status: 400 });
  }

  const { data, error } = await ctx.supabase
    .from("quizzes")
    .update(parsed.data)
    .eq("id", id)
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ quiz: data });
}

export async function DELETE(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ctx = await assertAccess(id);
  if ("error" in ctx) return ctx.error;

  const { error } = await ctx.supabase.from("quizzes").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ deleted: true });
}

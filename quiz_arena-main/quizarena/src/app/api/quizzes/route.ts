import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { isAdmin, isTeacherOrAdmin } from "@/lib/auth/roles";
import { PAYMENTS_ENABLED } from "@/config/site";
import { getUserEntitlements } from "@/lib/subscriptions/entitlements";
import type { UserRole } from "@/types/database";

const createQuizSchema = z.object({
  title: z.string().min(2).max(160),
  description: z.string().max(1000).default(""),
  subject_id: z.string().uuid(),
  category_id: z.string().uuid().nullable().optional(),
  language: z.enum(["uz", "ru", "en"]).default("uz"),
  difficulty: z.string().min(1).max(40).default("beginner"),
  grade_level: z.string().max(40).nullable().optional(),
  visibility: z.enum(["public", "unlisted", "private"]).default("public"),
  background_theme: z.string().min(1).max(60).optional(),
  animation_effect: z.string().min(1).max(60).optional(),
});

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!isTeacherOrAdmin(profile?.role as UserRole)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let query = supabase
    .from("quizzes")
    .select("*, questions(count)")
    .order("updated_at", { ascending: false });

  if (!isAdmin(profile?.role as UserRole)) {
    query = query.eq("owner_id", user.id);
  }

  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  return NextResponse.json({ quizzes: data ?? [] });
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  const role = profile?.role as UserRole | null;
  if (!isTeacherOrAdmin(role)) {
    return NextResponse.json({ error: "Only teachers or admins can create quizzes." }, { status: 403 });
  }

  // Server-side plan limit check (admins bypass limits)
  if (PAYMENTS_ENABLED && !isAdmin(role)) {
    const entitlements = await getUserEntitlements(user.id);
    if (entitlements.planConfig.limits.maxQuizzes !== null) {
      const { count } = await supabase
        .from("quizzes")
        .select("id", { count: "exact", head: true })
        .eq("owner_id", user.id);
      if ((count ?? 0) >= entitlements.planConfig.limits.maxQuizzes) {
        return NextResponse.json({ error: "Standard plan quiz limit reached." }, { status: 403 });
      }
    }
  }

  const body = await request.json().catch(() => null);
  const parsed = createQuizSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid quiz data", details: parsed.error.flatten() }, { status: 400 });
  }

  const { data, error } = await supabase
    .from("quizzes")
    .insert({
      ...parsed.data,
      owner_id: user.id,
      status: "draft",
    })
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ quiz: data }, { status: 201 });
}

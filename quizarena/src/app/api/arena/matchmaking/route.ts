import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error: authErr,
    } = await supabase.auth.getUser();

    if (authErr || !user) {
      return NextResponse.json({ error: "Avval tizimga kiring" }, { status: 401 });
    }

    const body = await req.json();
    const subject = typeof body.subject === "string" ? body.subject : "Mixed";
    const questionCount = [15, 20, 25].includes(Number(body.questionCount))
      ? Number(body.questionCount)
      : 15;
    const rating = Number.isFinite(Number(body.rating)) ? Number(body.rating) : 1000;
    const ratingRange = Math.min(600, Math.max(50, Number(body.ratingRange) || 100));
    const username =
      typeof body.username === "string" && body.username.trim()
        ? body.username.trim()
        : user.email?.split("@")[0] || "O'yinchi";

    const { data, error } = await supabase.rpc("join_arena_queue", {
      p_username: username,
      p_subject: subject,
      p_question_count: questionCount,
      p_rating: rating,
      p_rating_range: ratingRange,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Matchmaking server xatosi" }, { status: 500 });
  }
}

export async function DELETE() {
  const supabase = await createClient();
  const { error } = await supabase.rpc("leave_arena_queue");
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { isAdmin } from "@/lib/auth/roles";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Loads a playable quiz WITHOUT exposing is_correct, accepted_answers, or explanations.
 */
export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const admin = createAdminClient();
  const { data: quiz } = await admin
    .from("quizzes")
    .select("id, owner_id, title, description, language, difficulty, passing_score, status, visibility, shuffle_questions, shuffle_options, share_slug, time_limit_seconds, is_timed, background_theme, animation_effect")
    .eq("share_slug", slug)
    .maybeSingle();

  if (!quiz) return NextResponse.json({ error: "Quiz not found" }, { status: 404 });

  const isOwner = user && quiz.owner_id === user.id;
  let userIsAdmin = false;
  if (user) {
    const { data: prof } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
    userIsAdmin = isAdmin(prof?.role);
  }

  const canPlay =
    isOwner ||
    userIsAdmin ||
    (quiz.status === "published" && (quiz.visibility === "public" || quiz.visibility === "unlisted"));

  if (!canPlay) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { data: rawQuestions } = await admin
    .from("questions")
    .select("id, question_type, prompt, media_url, points, time_limit_seconds, sort_order, answer_options(id, option_text, match_text, sort_order)")
    .eq("quiz_id", quiz.id)
    .order("sort_order", { ascending: true });

  const sanitized = (rawQuestions ?? []).map((q) => {
    const opts = (q.answer_options ?? []).sort((a, b) => a.sort_order - b.sort_order);

    if (q.question_type === "matching") {
      return {
        id: q.id,
        question_type: q.question_type,
        prompt: q.prompt,
        media_url: q.media_url,
        points: q.points,
        time_limit_seconds: q.time_limit_seconds,
        left_items: opts.map((o) => ({ id: o.id, text: o.option_text })),
        right_pool: shuffle(opts.map((o) => o.match_text || "")),
      };
    }

    if (q.question_type === "ordering") {
      return {
        id: q.id,
        question_type: q.question_type,
        prompt: q.prompt,
        media_url: q.media_url,
        points: q.points,
        time_limit_seconds: q.time_limit_seconds,
        options: shuffle(opts.map((o) => ({ id: o.id, option_text: o.option_text }))),
      };
    }

    return {
      id: q.id,
      question_type: q.question_type,
      prompt: q.prompt,
      media_url: q.media_url,
      points: q.points,
      time_limit_seconds: q.time_limit_seconds,
      options: quiz.shuffle_options
        ? shuffle(opts.map((o) => ({ id: o.id, option_text: o.option_text })))
        : opts.map((o) => ({ id: o.id, option_text: o.option_text })),
    };
  });

  return NextResponse.json({
    quiz,
    questions: quiz.shuffle_questions ? shuffle(sanitized) : sanitized,
  });
}

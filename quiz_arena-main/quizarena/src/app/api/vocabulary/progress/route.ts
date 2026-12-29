import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const updateSchema = z.object({
  setSlug: z.string().min(1).max(60),
  word: z.string().min(1).max(120),
  action: z.enum(["learned", "difficult", "favorite"]),
  value: z.boolean(),
});

export async function GET(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const setSlug = searchParams.get("setSlug");

  try {
    let setId: string | null = null;
    if (setSlug) {
      const { data: setRow } = await supabase
        .from("vocabulary_sets")
        .select("id")
        .eq("slug", setSlug)
        .maybeSingle();
      setId = setRow?.id ?? null;
    }

    const progQuery = supabase
      .from("user_vocabulary_progress")
      .select("is_learned, is_difficult, vocabulary_words(word), vocabulary_sets(slug)")
      .eq("user_id", user.id);

    const favQuery = supabase
      .from("user_favorite_words")
      .select("vocabulary_words(word), vocabulary_sets(slug)")
      .eq("user_id", user.id);

    const [{ data: prog }, { data: favs }] = await Promise.all([
      setId ? progQuery.eq("set_id", setId) : progQuery,
      setId ? favQuery.eq("set_id", setId) : favQuery,
    ]);

    return NextResponse.json({
      progress: prog ?? [],
      favorites: favs ?? [],
    });
  } catch {
    return NextResponse.json({ progress: [], favorites: [] });
  }
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { setSlug, word, action, value } = parsed.data;

  const [{ data: setRow }, { data: wordRow }] = await Promise.all([
    supabase.from("vocabulary_sets").select("id").eq("slug", setSlug).maybeSingle(),
    supabase.from("vocabulary_words").select("id").eq("word", word).maybeSingle(),
  ]);

  if (!setRow || !wordRow) {
    return NextResponse.json(
      {
        saved: false,
        needsSeed: true,
        message: "Run Supabase migration 0005 and vocabulary seed to persist progress across devices.",
      },
      { status: 200 }
    );
  }

  if (action === "favorite") {
    if (value) {
      await supabase.from("user_favorite_words").upsert(
        { user_id: user.id, word_id: wordRow.id, set_id: setRow.id },
        { onConflict: "user_id,word_id" }
      );
    } else {
      await supabase
        .from("user_favorite_words")
        .delete()
        .eq("user_id", user.id)
        .eq("word_id", wordRow.id);
    }
    return NextResponse.json({ saved: true });
  }

  const { data: existing } = await supabase
    .from("user_vocabulary_progress")
    .select("is_learned, is_difficult, review_count")
    .eq("user_id", user.id)
    .eq("word_id", wordRow.id)
    .maybeSingle();

  const payload = {
    user_id: user.id,
    word_id: wordRow.id,
    set_id: setRow.id,
    is_learned: action === "learned" ? value : Boolean(existing?.is_learned),
    is_difficult: action === "difficult" ? value : Boolean(existing?.is_difficult),
    review_count: (existing?.review_count ?? 0) + 1,
    last_reviewed_at: new Date().toISOString(),
  };

  const { error } = await supabase
    .from("user_vocabulary_progress")
    .upsert(payload, { onConflict: "user_id,word_id" });

  if (error) {
    return NextResponse.json({ saved: false, error: error.message }, { status: 400 });
  }
  return NextResponse.json({ saved: true });
}

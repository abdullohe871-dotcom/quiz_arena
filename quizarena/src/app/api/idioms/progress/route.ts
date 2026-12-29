import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const updateSchema = z.object({
  slug: z.string().min(1).max(120),
  action: z.enum(["learned", "favorite"]),
  value: z.boolean(),
});

export async function GET() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ learned: [], favorites: [] }, { status: 200 });

  try {
    const [{ data: prog }, { data: favs }] = await Promise.all([
      supabase
        .from("user_idiom_progress")
        .select("is_learned, idioms(slug)")
        .eq("user_id", user.id)
        .eq("is_learned", true),
      supabase
        .from("user_favorite_idioms")
        .select("idioms(slug)")
        .eq("user_id", user.id),
    ]);

    const learned = (prog ?? [])
      .map((row) => (row as { idioms?: { slug?: string } | null }).idioms?.slug)
      .filter((s): s is string => Boolean(s));
    const favorites = (favs ?? [])
      .map((row) => (row as { idioms?: { slug?: string } | null }).idioms?.slug)
      .filter((s): s is string => Boolean(s));

    return NextResponse.json({ learned, favorites });
  } catch {
    return NextResponse.json({ learned: [], favorites: [] });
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

  const { slug, action, value } = parsed.data;
  const { data: idiomRow } = await supabase
    .from("idioms")
    .select("id")
    .eq("slug", slug)
    .maybeSingle();

  if (!idiomRow) {
    return NextResponse.json({ saved: false, needsSeed: true }, { status: 200 });
  }

  if (action === "learned") {
    const { error } = await supabase.from("user_idiom_progress").upsert(
      {
        user_id: user.id,
        idiom_id: idiomRow.id,
        is_learned: value,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,idiom_id" }
    );
    if (error) return NextResponse.json({ saved: false, error: error.message }, { status: 500 });
  } else {
    if (value) {
      const { error } = await supabase.from("user_favorite_idioms").upsert(
        { user_id: user.id, idiom_id: idiomRow.id },
        { onConflict: "user_id,idiom_id" }
      );
      if (error) return NextResponse.json({ saved: false, error: error.message }, { status: 500 });
    } else {
      await supabase
        .from("user_favorite_idioms")
        .delete()
        .eq("user_id", user.id)
        .eq("idiom_id", idiomRow.id);
    }
  }

  return NextResponse.json({ saved: true });
}

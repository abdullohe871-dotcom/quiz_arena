import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getVocabularySetBySlug } from "@/lib/english/vocabulary";
import { FlashcardPlayer } from "@/components/english/flashcard-player";

export default async function VocabularySetPage({
  params,
}: {
  params: Promise<{ setSlug: string }>;
}) {
  const { setSlug } = await params;
  const data = getVocabularySetBySlug(setSlug);
  if (!data) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const learned: string[] = [];
  const difficult: string[] = [];
  const favorites: string[] = [];

  if (user) {
    try {
      const { data: setRow } = await supabase
        .from("vocabulary_sets")
        .select("id")
        .eq("slug", setSlug)
        .maybeSingle();

      if (setRow?.id) {
        const [{ data: prog }, { data: favs }] = await Promise.all([
          supabase
            .from("user_vocabulary_progress")
            .select("is_learned, is_difficult, vocabulary_words(word)")
            .eq("user_id", user.id)
            .eq("set_id", setRow.id),
          supabase
            .from("user_favorite_words")
            .select("vocabulary_words(word)")
            .eq("user_id", user.id)
            .eq("set_id", setRow.id),
        ]);

        for (const row of prog ?? []) {
          const w = row.vocabulary_words as unknown as { word?: string } | null;
          if (!w?.word) continue;
          if (row.is_learned) learned.push(w.word);
          if (row.is_difficult) difficult.push(w.word);
        }
        for (const row of favs ?? []) {
          const w = row.vocabulary_words as unknown as { word?: string } | null;
          if (w?.word) favorites.push(w.word);
        }
      }
    } catch {
      // Gracefully ignore if migration 0005 hasn't been executed yet
    }
  }

  return (
    <FlashcardPlayer
      setMeta={data.meta}
      words={data.words}
      initialLearned={learned}
      initialDifficult={difficult}
      initialFavorites={favorites}
    />
  );
}

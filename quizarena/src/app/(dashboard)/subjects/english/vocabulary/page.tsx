import { createClient } from "@/lib/supabase/server";
import { getAllVocabularySets } from "@/lib/english/vocabulary";
import { VocabularySetsBrowser } from "@/components/english/vocabulary-sets-browser";

export default async function VocabularySetsPage() {
  const sets = getAllVocabularySets();
  const totalWords = sets.reduce((sum, s) => sum + (s.word_count || 0), 0);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const learnedBySlug: Record<string, number> = {};
  if (user) {
    try {
      const { data } = await supabase
        .from("user_vocabulary_progress")
        .select("is_learned, vocabulary_sets(slug)")
        .eq("user_id", user.id)
        .eq("is_learned", true);

      for (const row of data ?? []) {
        const rel = row.vocabulary_sets as unknown as { slug?: string } | null;
        if (rel?.slug) {
          learnedBySlug[rel.slug] = (learnedBySlug[rel.slug] ?? 0) + 1;
        }
      }
    } catch {
      // Migration not yet run — display 0 progress gracefully
    }
  }

  return (
    <VocabularySetsBrowser
      sets={sets}
      learnedBySlug={learnedBySlug}
      totalWords={totalWords}
    />
  );
}

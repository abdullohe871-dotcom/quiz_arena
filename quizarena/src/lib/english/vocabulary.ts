import fs from "fs";
import path from "path";

export interface VocabularySetMeta {
  set_number: number;
  slug: string;
  title_en: string;
  title_uz: string;
  title_ru: string;
  cefr_range: string;
  word_count: number;
}

export interface VocabularyWordItem {
  word: string;
  translation_uz: string;
  definition_en: string;
  example_en: string;
  example_uz: string;
  cefr_level: "A2" | "B1" | "B2" | "C1";
  sort_order: number;
}

const DATA_DIR = path.join(process.cwd(), "src", "data", "vocabulary");

export function getAllVocabularySets(): VocabularySetMeta[] {
  const file = path.join(DATA_DIR, "sets.json");
  return JSON.parse(fs.readFileSync(file, "utf-8")) as VocabularySetMeta[];
}

export function getVocabularySetBySlug(slug: string): {
  meta: VocabularySetMeta;
  words: VocabularyWordItem[];
} | null {
  const sets = getAllVocabularySets();
  const meta = sets.find((s) => s.slug === slug);
  if (!meta) return null;
  const wordFile = path.join(DATA_DIR, `${slug}.json`);
  if (!fs.existsSync(wordFile)) return null;
  const words = JSON.parse(fs.readFileSync(wordFile, "utf-8")) as VocabularyWordItem[];
  return { meta, words };
}

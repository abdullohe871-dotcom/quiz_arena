import type { CefrLevel, SchoolGrade } from "./structure";

export interface GrammarLesson {
  id: string;
  groupCode: "A" | "B" | "C" | "D" | "E" | "F";
  slug: string;
  titleRu: string;
  titleUz: string;
  explanationRu: string;
  explanationUz: string;
  rules: string[];
  examples: Array<{ ru: string; uz: string }>;
  comparisons?: Array<{ wrong: string; right: string; noteUz: string }>;
  commonMistakes: string[];
  quiz: CurriculumQuestion[];
}

export interface VocabFlashcard {
  id: string;
  wordRu: string;
  stressRu: string;
  translationUz: string;
  translationEn?: string;
  exampleRu: string;
  exampleUz: string;
  topic: string;
  level: CefrLevel;
}

export interface ReadingPassage {
  id: string;
  titleRu: string;
  level: CefrLevel;
  genre: "dialogue" | "story" | "article" | "history" | "science" | "news" | "info";
  textRu: string;
  translationUz: string;
  vocabulary: Array<{ wordRu: string; translationUz: string }>;
  questions: CurriculumQuestion[];
}

export interface CurriculumQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  // Optional fields for Physics numerical problems
  given?: string;
  required?: string;
  formula?: string;
}

export interface GradedTestMeta {
  id: string;
  subject: "biology" | "physics" | "history";
  grade: SchoolGrade;
  testNumber: number; // 1..25
  title: string;
  topic: string;
  questionCount: 20;
}

export function getBatchRange(page: number, pageSize = 25) {
  const safePage = Math.max(1, Math.floor(page));
  const from = (safePage - 1) * pageSize;
  const to = from + pageSize - 1;
  return { from, to, pageSize };
}
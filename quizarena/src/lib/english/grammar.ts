import fs from "fs";
import path from "path";

export interface GrammarTopicMeta {
  slug: string;
  title: string;
  group_name: string;
  cefr_level: string;
  description_uz: string;
  description_en: string;
  sort_order: number;
  tests_count: number;
}

export interface GrammarAnswerOption {
  option_label: "A" | "B" | "C" | "D";
  option_text: string;
  is_correct: boolean;
}

export interface GrammarQuestionItem {
  question_number: number;
  prompt: string;
  explanation: string;
  answers: GrammarAnswerOption[];
}

export interface GrammarTestItem {
  test_number: number;
  title: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  questions: GrammarQuestionItem[];
}

const DATA_DIR = path.join(process.cwd(), "src", "data", "grammar");

export function getAllGrammarTopics(): GrammarTopicMeta[] {
  const file = path.join(DATA_DIR, "topics.json");
  return JSON.parse(fs.readFileSync(file, "utf-8")) as GrammarTopicMeta[];
}

export function getGrammarTopicWithTests(slug: string): {
  topic: GrammarTopicMeta;
  tests: GrammarTestItem[];
} | null {
  const topics = getAllGrammarTopics();
  const topic = topics.find((t) => t.slug === slug);
  if (!topic) return null;
  const testFile = path.join(DATA_DIR, `${slug}.json`);
  if (!fs.existsSync(testFile)) return null;
  const tests = JSON.parse(fs.readFileSync(testFile, "utf-8")) as GrammarTestItem[];
  return { topic, tests };
}

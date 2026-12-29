import fs from "fs";
import path from "path";

export type MathQuestionType =
  | "multiple_choice"
  | "numerical"
  | "true_false"
  | "fill_blank"
  | "matching";

export interface MathSubjectMeta {
  slug: string;
  name_uz: string;
  name_en: string;
  name_ru: string;
  description_uz: string;
  type: "standard" | "class_based";
  accent_color: string;
  icon: string;
  sort_order: number;
  tests_count: number;
  questions_per_test: number;
  classes?: number[];
}

export interface MathAnswerOption {
  option_label: "A" | "B" | "C" | "D";
  option_text: string;
  is_correct: boolean;
}

export interface MathMatchingPair {
  left: string;
  right: string;
}

export interface MathQuestionItem {
  question_number: number;
  question_type: MathQuestionType;
  prompt: string;
  correct_answer: string;
  explanation: string;
  answers: MathAnswerOption[];
  pairs?: MathMatchingPair[];
}

export interface MathTestItem {
  test_number: number;
  title: string;
  grade?: number;
  difficulty: "easy" | "medium" | "hard";
  questions: MathQuestionItem[];
}

const DATA_DIR = path.join(process.cwd(), "src", "data", "math");

export function getAllMathSubjects(): MathSubjectMeta[] {
  const file = path.join(DATA_DIR, "subjects.json");
  return JSON.parse(fs.readFileSync(file, "utf-8")) as MathSubjectMeta[];
}

export function getMathSubjectBySlug(slug: string): MathSubjectMeta | null {
  return getAllMathSubjects().find((s) => s.slug === slug) ?? null;
}

export function getMathTests(slug: string, grade?: number): MathTestItem[] {
  const subject = getMathSubjectBySlug(slug);
  if (!subject) return [];
  const fileName =
    subject.type === "class_based" && grade
      ? `${slug}-grade-${grade}.json`
      : `${slug}.json`;
  const file = path.join(DATA_DIR, fileName);
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, "utf-8")) as MathTestItem[];
}

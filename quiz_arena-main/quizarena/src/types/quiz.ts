import type { AppLocale } from "@/config/site";

export type QuizStatus = "draft" | "published" | "archived";
export type QuizVisibility = "public" | "unlisted" | "private";

export type QuestionType =
  | "single_choice"
  | "multiple_select"
  | "true_false"
  | "fill_blank"
  | "matching"
  | "ordering"
  | "image"
  | "audio"
  | "short_answer"
  | "essay";

export const ALL_QUESTION_TYPES: QuestionType[] = [
  "single_choice",
  "multiple_select",
  "true_false",
  "fill_blank",
  "matching",
  "ordering",
  "image",
  "audio",
  "short_answer",
  "essay",
];

export interface Category {
  id: string;
  subject_id: string;
  slug: string;
  name_uz: string;
  name_ru: string;
  name_en: string;
  sort_order: number;
  is_active: boolean;
}

export interface Quiz {
  id: string;
  owner_id: string;
  subject_id: string;
  category_id: string | null;
  title: string;
  description: string;
  language: AppLocale;
  difficulty: string;
  grade_level: string | null;
  status: QuizStatus;
  visibility: QuizVisibility;
  share_slug: string | null;
  is_timed: boolean;
  time_limit_seconds: number | null;
  shuffle_questions: boolean;
  shuffle_options: boolean;
  max_attempts: number | null;
  show_answers_mode: string;
  passing_score: number;
  background_theme?: string;
  animation_effect?: string;
  attempts_count: number;
  created_at: string;
  updated_at: string;
}

export interface AnswerOptionDraft {
  id?: string;
  option_text: string;
  match_text?: string | null;
  is_correct: boolean;
  sort_order: number;
}

export interface QuestionDraft {
  id?: string;
  question_type: QuestionType;
  prompt: string;
  explanation: string;
  media_url?: string | null;
  accepted_answers?: string[];
  case_sensitive?: boolean;
  rubric?: { criteria: string } | null;
  points: number;
  time_limit_seconds: number | null;
  sort_order: number;
  options: AnswerOptionDraft[];
}

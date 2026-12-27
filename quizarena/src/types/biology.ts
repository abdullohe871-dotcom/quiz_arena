export type GradeLevel = 7 | 8 | 9 | 10 | 11;

export type OptionKey = "A" | "B" | "C" | "D";

export interface BiologyQuestion {
  /** Yagona savol identifikatori. Masalan: "bio-7-t01-q01" */
  id: string;
  /** Savol matni */
  question: string;
  /** A, B, C, D variantlari (aniq 4 ta) */
  options: [string, string, string, string];
  /** To'g'ri javob indeksi: 0=A, 1=B, 2=C, 3=D */
  correctIndex: 0 | 1 | 2 | 3;
  /** Savol tegishli bo'lgan darslik mavzusi */
  topic: string;
  /** Natija ekranida ko'rsatiladigan qisqa ilmiy izoh */
  explanation?: string;
}

export interface BiologyTest {
  /** URL va identifikatsiya uchun: "test-1" .. "test-25" */
  id: string;
  /** 1..25 oralig'idagi test raqami */
  number: number;
  /** Foydalanuvchiga ko'rinadigan nom: "Test 1" .. "Test 25" */
  title: string;
  /** Ushbu test qamrab oladigan sinf darsligi mavzusi */
  topic: string;
  /** Qisqa tavsif */
  description: string;
  /** Har bir to'liq testda 20 ta savol bo'ladi */
  questions: BiologyQuestion[];
}

export interface BiologyGradeMeta {
  grade: GradeLevel;
  slug: string;
  title: string;
  courseName: string;
  subtitle: string;
  totalTests: number;
  questionsPerTest: number;
  accentGradient: string;
  badgeClasses: string;
  topicsPreview: string[];
}

export interface BiologyGradeData extends BiologyGradeMeta {
  tests: BiologyTest[];
}

export interface TestAttemptResult {
  grade: GradeLevel;
  testId: string;
  testTitle: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  percentage: number;
  answers: Record<string, number>;
  completedAt: string;
}

export const OPTION_KEYS: readonly OptionKey[] = ["A", "B", "C", "D"] as const;
export const GRADE_LEVELS: readonly GradeLevel[] = [7, 8, 9, 10, 11] as const;
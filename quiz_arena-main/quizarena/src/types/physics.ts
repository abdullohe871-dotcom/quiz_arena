export type GradeLevel = 7 | 8 | 9 | 10 | 11;

export type OptionKey = "A" | "B" | "C" | "D";

export type QuestionDifficulty = "easy" | "medium" | "hard";

export interface PhysicsQuestion {
  /** Yagona savol identifikatori. Masalan: "phy-10-t01-q01" */
  id: string;
  /** Savol matni */
  question: string;
  /** A, B, C, D variantlari (aniq 4 ta) */
  options: [string, string, string, string];
  /** To'g'ri javob indeksi: 0=A, 1=B, 2=C, 3=D */
  correctIndex: 0 | 1 | 2 | 3;
  /** Savol tegishli bo'lgan darslik mavzusi */
  topic: string;
  /** Qiyinlik darajasi (ixtiyoriy — eski va yangi testlarga mos) */
  difficulty?: QuestionDifficulty;
  /** Natija ekranida ko'rsatiladigan qisqa ilmiy izoh yoki yechim */
  explanation?: string;
}

export interface PhysicsTest {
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
  questions: PhysicsQuestion[];
}

export interface PhysicsGradeMeta {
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

export interface PhysicsGradeData extends PhysicsGradeMeta {
  tests: PhysicsTest[];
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
import type {
  BiologyGradeData,
  BiologyTest,
  GradeLevel,
} from "@/types/biology.ts";
import { GRADE_LEVELS } from "@/types/biology";
import { biologyGrade7 } from "@/data/biology/grade-7";
import { biologyGrade8 } from "@/data/biology/grade-8";
import { biologyGrade9 } from "@/data/biology/grade-9";
import { biologyGrade10 } from "@/data/biology/grade-10";
import { biologyGrade11 } from "@/data/biology/grade-11";

export const BIOLOGY_DATA: Record<GradeLevel, BiologyGradeData> = {
  7: biologyGrade7,
  8: biologyGrade8,
  9: biologyGrade9,
  10: biologyGrade10,
  11: biologyGrade11,
};

export function parseGradeParam(param: string): GradeLevel | null {
  const numeric = Number(param.replace(/-sinf$/i, ""));
  if (GRADE_LEVELS.includes(numeric as GradeLevel)) {
    return numeric as GradeLevel;
  }
  return null;
}

export function getAllBiologyGrades(): BiologyGradeData[] {
  return GRADE_LEVELS.map((grade) => BIOLOGY_DATA[grade]);
}

export function getBiologyGrade(grade: GradeLevel): BiologyGradeData {
  return BIOLOGY_DATA[grade];
}

export function getBiologyTest(
  grade: GradeLevel,
  testId: string
): BiologyTest | null {
  const gradeData = BIOLOGY_DATA[grade];
  return gradeData.tests.find((t) => t.id === testId) ?? null;
}

export function getBiologyStats(gradeData: BiologyGradeData) {
  const readyTests = gradeData.tests.filter((t) => t.questions.length > 0).length;
  const totalQuestions = gradeData.tests.reduce(
    (sum, t) => sum + t.questions.length,
    0
  );
  return {
    totalSlots: gradeData.tests.length,
    readyTests,
    totalQuestions,
    targetQuestions: gradeData.totalTests * gradeData.questionsPerTest,
  };
}
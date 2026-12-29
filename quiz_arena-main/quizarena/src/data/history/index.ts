import type {
  GradeLevel,
  HistoryGradeData,
  HistoryGradeMeta,
  HistoryTest,
} from "@/types/history";
import { HISTORY_GRADES_META, HISTORY_CURRICULUM_TOPICS } from "./curriculum";
import { GRADE_7_HISTORY_DATA, GRADE_7_HISTORY_TESTS } from "./grade-7";
import { GRADE_8_HISTORY_DATA, GRADE_8_HISTORY_TESTS } from "./grade-8";
import { GRADE_9_HISTORY_DATA, GRADE_9_HISTORY_TESTS } from "./grade-9";
import { GRADE_10_HISTORY_DATA, GRADE_10_HISTORY_TESTS } from "./grade-10";
import { GRADE_11_HISTORY_DATA, GRADE_11_HISTORY_TESTS } from "./grade-11";

export const HISTORY_GRADES_BY_LEVEL: Record<GradeLevel, HistoryGradeData> = {
  7: GRADE_7_HISTORY_DATA,
  8: GRADE_8_HISTORY_DATA,
  9: GRADE_9_HISTORY_DATA,
  10: GRADE_10_HISTORY_DATA,
  11: GRADE_11_HISTORY_DATA,
};

const TESTS_BY_GRADE: Record<GradeLevel, HistoryTest[]> = {
  7: GRADE_7_HISTORY_TESTS,
  8: GRADE_8_HISTORY_TESTS,
  9: GRADE_9_HISTORY_TESTS,
  10: GRADE_10_HISTORY_TESTS,
  11: GRADE_11_HISTORY_TESTS,
};

export function getHistoryGradeData(grade: GradeLevel): HistoryGradeData {
  return HISTORY_GRADES_BY_LEVEL[grade];
}

export function getAllHistoryGrades(): HistoryGradeMeta[] {
  return [
    HISTORY_GRADES_META[7],
    HISTORY_GRADES_META[8],
    HISTORY_GRADES_META[9],
    HISTORY_GRADES_META[10],
    HISTORY_GRADES_META[11],
  ];
}

export function getHistoryGrade(grade: number): HistoryGradeMeta | null {
  if (grade < 7 || grade > 11) return null;
  return HISTORY_GRADES_META[grade as GradeLevel] ?? null;
}

export function getHistoryTestsByGrade(grade: number): HistoryTest[] {
  if (grade < 7 || grade > 11) return [];
  return TESTS_BY_GRADE[grade as GradeLevel] ?? [];
}

export function getHistoryTestById(grade: number, testId: string): HistoryTest | null {
  return getHistoryTestsByGrade(grade).find((test) => test.id === testId) ?? null;
}

export {
  GRADE_7_HISTORY_DATA,
  GRADE_8_HISTORY_DATA,
  GRADE_9_HISTORY_DATA,
  GRADE_10_HISTORY_DATA,
  GRADE_11_HISTORY_DATA,
  GRADE_7_HISTORY_TESTS,
  GRADE_8_HISTORY_TESTS,
  GRADE_9_HISTORY_TESTS,
  GRADE_10_HISTORY_TESTS,
  GRADE_11_HISTORY_TESTS,
  HISTORY_GRADES_META,
  HISTORY_CURRICULUM_TOPICS,
};

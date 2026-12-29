import { PHYSICS_GRADES_META } from "./curriculum";
import { GRADE_7_PHYSICS_TESTS } from "./grade-7";
import { GRADE_8_PHYSICS_TESTS } from "./grade-8";
import { GRADE_9_PHYSICS_TESTS } from "./grade-9";
import { GRADE_10_PHYSICS_DATA } from "./grade-10";
import { GRADE_11_PHYSICS_DATA } from "./grade-11";
import type {
  GradeLevel,
  PhysicsGradeMeta,
  PhysicsTest,
} from "@/types/physics";

const TESTS_BY_GRADE: Record<GradeLevel, PhysicsTest[]> = {
  7: GRADE_7_PHYSICS_TESTS,
  8: GRADE_8_PHYSICS_TESTS,
  9: GRADE_9_PHYSICS_TESTS,
  10: GRADE_10_PHYSICS_DATA.tests,
  11: GRADE_11_PHYSICS_DATA.tests,
};

export function getAllPhysicsGrades(): PhysicsGradeMeta[] {
  return Object.values(PHYSICS_GRADES_META);
}

export function getPhysicsGrade(grade: number): PhysicsGradeMeta | null {
  return PHYSICS_GRADES_META[grade as GradeLevel] ?? null;
}

export function getPhysicsTestsByGrade(grade: number): PhysicsTest[] {
  if (grade < 7 || grade > 11) return [];
  return TESTS_BY_GRADE[grade as GradeLevel] ?? [];
}

export function getPhysicsTestById(grade: number, testId: string): PhysicsTest | null {
  return getPhysicsTestsByGrade(grade).find((test) => test.id === testId) ?? null;
}
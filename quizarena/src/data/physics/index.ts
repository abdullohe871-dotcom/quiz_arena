import { PHYSICS_CURRICULUM } from "./curriculum";
import { GRADE_7_PHYSICS_TESTS } from "./grade-7";
import { GRADE_8_PHYSICS_TESTS } from "./grade-8";
import { GRADE_9_PHYSICS_TESTS } from "./grade-9";
import { GRADE_10_PHYSICS_TESTS } from "./grade-10";
import { GRADE_11_PHYSICS_TESTS } from "./grade-11";
import type { PhysicsCurriculumGrade, PhysicsGradeNumber, PhysicsTest } from "@/types/physics";

const TESTS_BY_GRADE: Record<PhysicsGradeNumber, PhysicsTest[]> = {
  7: GRADE_7_PHYSICS_TESTS,
  8: GRADE_8_PHYSICS_TESTS,
  9: GRADE_9_PHYSICS_TESTS,
  10: GRADE_10_PHYSICS_TESTS,
  11: GRADE_11_PHYSICS_TESTS,
};

export function getAllPhysicsGrades(): PhysicsCurriculumGrade[] {
  return PHYSICS_CURRICULUM;
}

export function getPhysicsGrade(grade: number): PhysicsCurriculumGrade | null {
  return PHYSICS_CURRICULUM.find((item) => item.grade === grade) ?? null;
}

export function getPhysicsTestsByGrade(grade: number): PhysicsTest[] {
  if (grade < 7 || grade > 11) return [];
  return TESTS_BY_GRADE[grade as PhysicsGradeNumber] ?? [];
}

export function getPhysicsTestById(grade: number, testId: string): PhysicsTest | null {
  return getPhysicsTestsByGrade(grade).find((test) => test.id === testId) ?? null;
}
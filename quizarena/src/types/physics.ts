export type PhysicsGradeNumber = 7 | 8 | 9 | 10 | 11;

export interface PhysicsQuestion {
  id: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  topic: string;
  difficulty: "easy" | "medium" | "hard";
}

export interface PhysicsTest {
  id: string;
  grade: PhysicsGradeNumber;
  order: number;
  title: string;
  description: string;
  durationMinutes: number;
  topic: string;
  questions: PhysicsQuestion[];
}

export interface PhysicsCurriculumGrade {
  grade: PhysicsGradeNumber;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  topics: string[];
  accentColor: string;
}
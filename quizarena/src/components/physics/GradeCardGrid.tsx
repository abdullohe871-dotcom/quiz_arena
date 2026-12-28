import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import type { PhysicsGradeData } from "@/types/physics";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface GradeCardGridProps {
  grades: PhysicsGradeData[];
}

export function GradeCardGrid({ grades }: GradeCardGridProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {grades.map((grade) => {
        const totalQuestions = grade.tests.reduce((sum, t) => sum + t.questions.length, 0);
        return (
          <Link
            key={grade.grade}
            href={`/subjects/physics/${grade.grade}`}
            className="group"
          >
            <Card className="h-full border-border hover:border-primary/50 hover:shadow-qf transition-all overflow-hidden">
              <div className="h-1.5" style={{ backgroundColor: "#2563EB" }} />
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="h-11 w-11 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <Badge variant="secondary">{grade.tests.length} ta test</Badge>
                </div>
                <CardTitle className="flex items-center justify-between text-xl">
                  <span>{grade.title}</span>
                  <ArrowRight className="h-5 w-5 text-blue-600 dark:text-blue-400 transition-transform group-hover:translate-x-1" />
                </CardTitle>
                <CardDescription>{grade.subtitle}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0 flex flex-wrap gap-2">
                <Badge variant="outline">
                  {grade.tests.length} ta test • {totalQuestions} savol
                </Badge>
                <Badge variant="outline">15s–30s taymer</Badge>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}

import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import type { BiologyGradeData } from "@/types/biology";
import { getBiologyStats } from "@/data/biology";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface GradeCardGridProps {
  grades: BiologyGradeData[];
  basePath?: string;
}

export function GradeCardGrid({
  grades,
  basePath = "/subjects/biology",
}: GradeCardGridProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {grades.map((grade) => {
        const stats = getBiologyStats(grade);
        return (
          <Link
            key={grade.grade}
            href={`${basePath}/${grade.slug}`}
            className="group"
          >
            <Card className="h-full border-border hover:border-primary/50 hover:shadow-qf transition-all overflow-hidden">
              <div className="h-1.5" style={{ backgroundColor: "#10B981" }} />
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="h-11 w-11 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <Badge variant="secondary">{grade.totalTests} ta test</Badge>
                </div>
                <CardTitle className="flex items-center justify-between text-xl">
                  <span>{grade.title}</span>
                  <ArrowRight className="h-5 w-5 text-emerald-600 dark:text-emerald-400 transition-transform group-hover:translate-x-1" />
                </CardTitle>
                <CardDescription>
                  {grade.courseName} — {grade.subtitle}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 flex flex-wrap gap-2">
                <Badge variant="outline">
                  {stats.readyTests}/{stats.totalSlots} tayyor • {stats.totalQuestions} savol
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

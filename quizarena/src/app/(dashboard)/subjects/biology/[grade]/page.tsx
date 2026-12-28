import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  getBiologyGrade,
  getBiologyStats,
  parseGradeParam,
} from "@/data/biology";
import { GRADE_LEVELS } from "@/types/biology";
import { Badge } from "@/components/ui/badge";
import { TestGrid } from "@/components/biology/TestGrid";

interface GradePageProps {
  params: Promise<{ grade: string }>;
}

export async function generateStaticParams() {
  return GRADE_LEVELS.map((grade) => ({ grade: `${grade}-sinf` }));
}

export async function generateMetadata({
  params,
}: GradePageProps): Promise<Metadata> {
  const { grade: gradeParam } = await params;
  const gradeLevel = parseGradeParam(gradeParam);
  if (!gradeLevel) return { title: "Sinf topilmadi | Biologiya" };
  const data = getBiologyGrade(gradeLevel);
  return {
    title: `${data.title} — ${data.courseName} | Biologiya`,
    description: `${data.title} biologiya fanidan ${data.totalTests} ta test.`,
  };
}

export default async function BiologyGradeTestsPage({ params }: GradePageProps) {
  const { grade: gradeParam } = await params;
  const gradeLevel = parseGradeParam(gradeParam);
  if (!gradeLevel) notFound();

  const gradeData = getBiologyGrade(gradeLevel);
  const stats = getBiologyStats(gradeData);

  return (
    <div className="space-y-6 qf-reveal-in">
      <div className="space-y-3">
        <Link
          href="/subjects/biology"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Biologiya — sinflar
        </Link>

        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-qf-card">
          <div className="h-2" style={{ backgroundColor: "#10B981" }} />
          <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">
                  Biologiya — {gradeData.title}
                </h1>
                <Badge variant="outline">
                  {stats.readyTests}/{stats.totalSlots} tayyor • {stats.totalQuestions} savol
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground max-w-2xl">
                {gradeData.subtitle}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                <Badge variant="secondary" className="font-normal">
                  {gradeData.courseName}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      <TestGrid
        grade={gradeData.grade}
        gradeSlug={gradeData.slug}
        tests={gradeData.tests}
        basePath="/subjects/biology"
      />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  getBiologyGrade,
  getBiologyTest,
  parseGradeParam,
} from "@/data/biology";
import { TestRunner } from "@/components/biology/TestRunner";

interface TestPageProps {
  params: Promise<{ grade: string; testId: string }>;
}

export async function generateMetadata({
  params,
}: TestPageProps): Promise<Metadata> {
  const { grade: gradeParam, testId } = await params;
  const gradeLevel = parseGradeParam(gradeParam);
  if (!gradeLevel) return { title: "Test topilmadi | Biologiya" };

  const gradeData = getBiologyGrade(gradeLevel);
  const test = getBiologyTest(gradeLevel, testId);
  if (!test) return { title: "Test topilmadi | Biologiya" };

  return {
    title: `${test.title} — ${gradeData.title} Biologiya`,
    description: `${gradeData.title} biologiya: ${test.topic}`,
  };
}

export default async function BiologyTestPage({ params }: TestPageProps) {
  const { grade: gradeParam, testId } = await params;
  const gradeLevel = parseGradeParam(gradeParam);
  if (!gradeLevel) notFound();

  const gradeData = getBiologyGrade(gradeLevel);
  const test = getBiologyTest(gradeLevel, testId);
  if (!test) notFound();

  return (
    <div className="space-y-5 qf-reveal-in">
      <Link
        href={`/subjects/biology/${gradeData.slug}`}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Testlar ro&apos;yxatiga qaytish
      </Link>

      <TestRunner
        grade={gradeData.grade}
        gradeSlug={gradeData.slug}
        test={test}
        basePath="/subjects/biology"
      />
    </div>
  );
}

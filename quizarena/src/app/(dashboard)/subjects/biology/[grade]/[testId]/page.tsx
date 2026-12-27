import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
  if (!gradeLevel) {
    notFound();
  }

  const gradeData = getBiologyGrade(gradeLevel);
  const test = getBiologyTest(gradeLevel, testId);
  if (!test) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <Link href="/subjects/biology" className="transition-colors hover:text-emerald-600">
          Biologiya
        </Link>
        <span>/</span>
        <Link
          href={`/subjects/biology/${gradeData.slug}`}
          className="transition-colors hover:text-emerald-600"
        >
          {gradeData.title}
        </Link>
        <span>/</span>
        <span className="font-medium text-slate-900 dark:text-white">
          {test.title}
        </span>
      </nav>

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
            {gradeData.title} · {test.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {test.topic}
          </p>
        </div>

        <Link
          href={`/subjects/biology/${gradeData.slug}`}
          className="rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:text-sm dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          ← Testlarga qaytish
        </Link>
      </div>

      <TestRunner
        grade={gradeData.grade}
        gradeSlug={gradeData.slug}
        test={test}
        basePath="/subjects/biology"
      />
    </main>
  );
}
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getBiologyGrade,
  getBiologyStats,
  parseGradeParam,
} from "@/data/biology";
import { GRADE_LEVELS, type GradeLevel } from "@/types/biology";
import { TestGrid } from "@/components/biology/TestGrid";

const GRADE_COLORS: Record<GradeLevel, { from: string; to: string; accent: string }> = {
  7: { from: "#10b981", to: "#0d9488", accent: "#34d399" },
  8: { from: "#0ea5e9", to: "#2563eb", accent: "#38bdf8" },
  9: { from: "#8b5cf6", to: "#7c3aed", accent: "#a78bfa" },
  10: { from: "#f59e0b", to: "#ea580c", accent: "#fbbf24" },
  11: { from: "#ec4899", to: "#e11d48", accent: "#f472b6" },
};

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
  if (!gradeLevel) {
    return { title: "Sinf topilmadi | Biologiya" };
  }
  const data = getBiologyGrade(gradeLevel);
  return {
    title: `${data.title} — ${data.courseName} | Biologiya`,
    description: `${data.title} biologiya fanidan ${data.totalTests} ta test.`,
  };
}

export default async function BiologyGradeTestsPage({ params }: GradePageProps) {
  const { grade: gradeParam } = await params;
  const gradeLevel = parseGradeParam(gradeParam);

  if (!gradeLevel) {
    notFound();
  }

  const gradeData = getBiologyGrade(gradeLevel);
  const stats = getBiologyStats(gradeData);
  const color = GRADE_COLORS[gradeData.grade] ?? GRADE_COLORS[7];

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <Link href="/" className="transition-colors hover:text-emerald-600">
          Bosh sahifa
        </Link>
        <span>/</span>
        <Link href="/subjects" className="transition-colors hover:text-emerald-600">
          Ta’lim fanlari
        </Link>
        <span>/</span>
        <Link
          href="/subjects/biology"
          className="transition-colors hover:text-emerald-600"
        >
          Biologiya
        </Link>
        <span>/</span>
        <span className="font-medium text-slate-900 dark:text-white">
          {gradeData.title}
        </span>
      </nav>

      <header className="mb-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div
          className="h-2 w-full"
          style={{
            background: `linear-gradient(to right, ${color.from}, ${color.to})`,
          }}
        />
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span
                className="inline-flex rounded-full border px-3 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: `${color.accent}1A`,
                  borderColor: `${color.accent}40`,
                  color: color.accent,
                }}
              >
                {gradeData.courseName}
              </span>
              <h1 className="mt-3 text-3xl font-extrabold text-slate-900 dark:text-white">
                {gradeData.title} — Biologiya testlari
              </h1>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base dark:text-slate-300">
                {gradeData.subtitle}
              </p>
            </div>

            <Link
              href="/subjects/biology"
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              ← Boshqa sinflar
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap gap-4 border-t border-slate-100 pt-4 text-xs text-slate-600 sm:text-sm dark:border-slate-800 dark:text-slate-400">
            <span>
              Jami bo‘limlar:{" "}
              <strong className="text-slate-900 dark:text-white">
                {stats.totalSlots} ta test
              </strong>
            </span>
            <span>
              Tayyor testlar:{" "}
              <strong className="text-emerald-600 dark:text-emerald-400">
                {stats.readyTests} ta ({stats.totalQuestions} savol)
              </strong>
            </span>
            <span>
              Maqsadli hajm:{" "}
              <strong className="text-slate-900 dark:text-white">
                {stats.targetQuestions} ta savol
              </strong>
            </span>
          </div>
        </div>
      </header>

      <TestGrid
        grade={gradeData.grade}
        gradeSlug={gradeData.slug}
        tests={gradeData.tests}
        basePath="/subjects/biology"
      />
    </main>
  );
}
import type { Metadata } from "next";
import Link from "next/link";
import { getAllBiologyGrades, getBiologyStats } from "@/data/biology";
import { GradeCardGrid } from "@/components/biology/GradeCardGrid";

export const metadata: Metadata = {
  title: "Biologiya | Ta’lim fanlari",
  description:
    "7–11-sinflar uchun biologiya fanidan mavzulashtirilgan testlar to‘plami.",
};

export default function BiologyGradesPage() {
  const grades = getAllBiologyGrades();
  const totalSlots = grades.reduce((sum, g) => sum + getBiologyStats(g).totalSlots, 0);
  const readyQuestions = grades.reduce(
    (sum, g) => sum + getBiologyStats(g).totalQuestions,
    0
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <Link href="/" className="transition-colors hover:text-emerald-600">
          Bosh sahifa
        </Link>
        <span>/</span>
        <Link href="/subjects" className="transition-colors hover:text-emerald-600">
          Ta’lim fanlari
        </Link>
        <span>/</span>
        <span className="font-medium text-slate-900 dark:text-white">Biologiya</span>
      </nav>

      <header className="mb-8 rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-6 sm:p-8 dark:border-emerald-900/50 dark:from-emerald-950/40 dark:via-slate-900 dark:to-teal-950/30">
        <span className="inline-flex items-center rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-semibold text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
          Ta’lim fanlari · Biologiya
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Biologiya fanidan sinflar bo‘yicha testlar
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          O‘z sinfingizni tanlang. Har bir sinf darslik dasturiga mos 25 ta test
          bo‘limi va har bir testda 20 tadan ilmiy asoslangan savol tuzilmasi
          tayyorlangan.
        </p>

        <div className="mt-5 flex flex-wrap gap-3 text-xs sm:text-sm">
          <div className="rounded-xl border border-emerald-200/80 bg-white/90 px-3.5 py-2 text-slate-700 dark:border-emerald-900 dark:bg-slate-900/80 dark:text-slate-200">
            <strong className="text-emerald-700 dark:text-emerald-400">5 ta</strong> sinf (7–11)
          </div>
          <div className="rounded-xl border border-emerald-200/80 bg-white/90 px-3.5 py-2 text-slate-700 dark:border-emerald-900 dark:bg-slate-900/80 dark:text-slate-200">
            <strong className="text-emerald-700 dark:text-emerald-400">{totalSlots} ta</strong> test bo‘limi
          </div>
          <div className="rounded-xl border border-emerald-200/80 bg-white/90 px-3.5 py-2 text-slate-700 dark:border-emerald-900 dark:bg-slate-900/80 dark:text-slate-200">
            <strong className="text-emerald-700 dark:text-emerald-400">{readyQuestions} ta</strong> tayyor savol
          </div>
        </div>
      </header>

      <section>
        <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">
          Sinfni tanlang
        </h2>
        <GradeCardGrid grades={grades} basePath="/subjects/biology" />
      </section>
    </main>
  );
}
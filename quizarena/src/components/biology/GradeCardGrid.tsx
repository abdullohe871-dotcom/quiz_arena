import Link from "next/link";
import type { BiologyGradeData, GradeLevel } from "@/types/biology";
import { getBiologyStats } from "@/data/biology";

interface GradeCardGridProps {
  grades: BiologyGradeData[];
  basePath?: string;
}

const GRADE_COLORS: Record<GradeLevel, { from: string; to: string; accent: string }> = {
  7: { from: "#10b981", to: "#0d9488", accent: "#34d399" },
  8: { from: "#0ea5e9", to: "#2563eb", accent: "#38bdf8" },
  9: { from: "#8b5cf6", to: "#7c3aed", accent: "#a78bfa" },
  10: { from: "#f59e0b", to: "#ea580c", accent: "#fbbf24" },
  11: { from: "#ec4899", to: "#e11d48", accent: "#f472b6" },
};

export function GradeCardGrid({
  grades,
  basePath = "/subjects/biology",
}: GradeCardGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {grades.map((grade) => {
        const stats = getBiologyStats(grade);
        const color = GRADE_COLORS[grade.grade] ?? GRADE_COLORS[7];

        return (
          <Link
            key={grade.grade}
            href={`${basePath}/${grade.slug}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-700"
          >
            <div
              className="absolute inset-x-0 top-0 h-1.5"
              style={{
                background: `linear-gradient(to right, ${color.from}, ${color.to})`,
              }}
            />

            <div className="mb-4 flex items-start justify-between gap-3">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white shadow-sm transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: `linear-gradient(to bottom right, ${color.from}, ${color.to})`,
                }}
              >
                {grade.grade}
              </div>
              <span
                className="rounded-full border px-3 py-1 text-xs font-medium"
                style={{
                  backgroundColor: `${color.accent}1A`,
                  borderColor: `${color.accent}40`,
                  color: color.accent,
                }}
              >
                {grade.totalTests} ta test
              </span>
            </div>

            <h2 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
              {grade.title}
            </h2>
            <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
              {grade.courseName}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {grade.subtitle}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {grade.topicsPreview.slice(0, 3).map((topic) => (
                <span
                  key={topic}
                  className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                >
                  {topic}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span>
                Tayyor:{" "}
                <strong className="text-slate-900 dark:text-white">
                  {stats.readyTests}/{stats.totalSlots}
                </strong>{" "}
                test ({stats.totalQuestions} savol)
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 transition-transform duration-300 group-hover:translate-x-1 dark:text-emerald-400">
                Kirish
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
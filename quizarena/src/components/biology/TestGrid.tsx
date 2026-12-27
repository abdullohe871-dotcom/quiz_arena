"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { BiologyTest, GradeLevel } from "@/types/biology";

interface TestGridProps {
  grade: GradeLevel;
  gradeSlug: string;
  tests: BiologyTest[];
  basePath?: string;
}

type SavedScoreMap = Record<string, { percentage: number; correct: number; total: number }>;

export function TestGrid({
  grade,
  gradeSlug,
  tests,
  basePath = "/app/dashboard/subjects/biology",
}: TestGridProps) {
  const [savedScores, setSavedScores] = useState<SavedScoreMap>({});
  const [filter, setFilter] = useState<"all" | "ready">("all");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`biology-scores-${grade}`);
      if (raw) {
        setSavedScores(JSON.parse(raw));
      }
    } catch {
      // localStorage mavjud bo'lmasa xatolikni e'tiborsiz qoldiramiz
    }
  }, [grade]);

  const visibleTests =
    filter === "ready" ? tests.filter((t) => t.questions.length > 0) : tests;
  const readyCount = tests.filter((t) => t.questions.length > 0).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
              filter === "all"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            Barchasi ({tests.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("ready")}
            className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
              filter === "ready"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            Tayyor ({readyCount})
          </button>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Har bir testda 20 ta savol · 4 ta javob varianti (A–D)
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {visibleTests.map((test) => {
          const isReady = test.questions.length > 0;
          const saved = savedScores[test.id];

          const cardClasses = isReady
            ? "group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-600"
            : "flex flex-col justify-between rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-5 opacity-80 dark:border-slate-800 dark:bg-slate-900/40";

          const content = (
            <>
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {test.title}
                  </span>
                  {isReady ? (
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {test.questions.length} savol
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      Tez kunda
                    </span>
                  )}
                </div>

                <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {test.topic}
                </p>
              </div>

              <div className="mt-4 pt-3">
                {saved ? (
                  <div className="mb-2 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500 dark:text-slate-400">
                      Oxirgi natija
                    </span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {saved.correct}/{saved.total} ({saved.percentage}%)
                    </span>
                  </div>
                ) : null}

                {isReady ? (
                  <div className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition-colors group-hover:bg-emerald-700">
                    <span>{saved ? "Qayta ishlash" : "Boshlash"}</span>
                    <svg
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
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
                  </div>
                ) : (
                  <div className="flex w-full items-center justify-center rounded-xl border border-slate-200 px-3 py-2 text-xs font-medium text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    Savollar qo‘shiladi
                  </div>
                )}
              </div>
            </>
          );

          return isReady ? (
            <Link
              key={test.id}
              href={`${basePath}/${gradeSlug}/${test.id}`}
              className={cardClasses}
            >
              {content}
            </Link>
          ) : (
            <div key={test.id} className={cardClasses}>
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}
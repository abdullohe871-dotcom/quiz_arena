"use client";

import Link from "next/link";
import {
  OPTION_KEYS,
  type BiologyQuestion,
  type TestAttemptResult,
} from "@/types/biology";

interface ResultSummaryProps {
  result: TestAttemptResult;
  questions: BiologyQuestion[];
  gradeSlug: string;
  basePath?: string;
  onRetry: () => void;
}

export function ResultSummary({
  result,
  questions,
  gradeSlug,
  basePath = "/app/dashboard/subjects/biology",
  onRetry,
}: ResultSummaryProps) {
  const verdict =
    result.percentage >= 86
      ? {
          label: "A’lo natija!",
          color: "text-emerald-700 dark:text-emerald-400",
          ring: "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40",
        }
      : result.percentage >= 70
      ? {
          label: "Yaxshi natija!",
          color: "text-sky-700 dark:text-sky-400",
          ring: "border-sky-500 bg-sky-50 dark:bg-sky-950/40",
        }
      : result.percentage >= 50
      ? {
          label: "Qoniqarli natija",
          color: "text-amber-700 dark:text-amber-400",
          ring: "border-amber-500 bg-amber-50 dark:bg-amber-950/40",
        }
      : {
          label: "Yana mashq qiling",
          color: "text-rose-700 dark:text-rose-400",
          ring: "border-rose-500 bg-rose-50 dark:bg-rose-950/40",
        };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div
          className={`mx-auto mb-4 flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 ${verdict.ring}`}
        >
          <span className={`text-3xl font-extrabold ${verdict.color}`}>
            {result.percentage}%
          </span>
          <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
            Umumiy ball
          </span>
        </div>

        <h2 className={`text-2xl font-bold ${verdict.color}`}>
          {verdict.label}
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {result.grade}-sinf · {result.testTitle} yakuniy natijalari
        </p>

        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900 dark:bg-emerald-950/30">
            <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
              {result.correctCount}
            </div>
            <div className="mt-0.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
              To‘g‘ri
            </div>
          </div>
          <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-4 dark:border-rose-900 dark:bg-rose-950/30">
            <div className="text-2xl font-bold text-rose-700 dark:text-rose-400">
              {result.wrongCount}
            </div>
            <div className="mt-0.5 text-xs font-medium text-rose-800 dark:text-rose-300">
              Noto‘g‘ri
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
            <div className="text-2xl font-bold text-slate-700 dark:text-slate-200">
              {result.unansweredCount}
            </div>
            <div className="mt-0.5 text-xs font-medium text-slate-600 dark:text-slate-400">
              Belgilanmagan
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
          >
            Testni qayta ishlash
          </button>
          <Link
            href={`${basePath}/${gradeSlug}`}
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            Testlar ro‘yxatiga qaytish
          </Link>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          Savollar tahlili
        </h3>
        {questions.map((q, index) => {
          const userIndex = result.answers[q.id];
          const isCorrect = userIndex === q.correctIndex;
          const isSkipped = userIndex === undefined;

          return (
            <div
              key={q.id}
              className={`rounded-2xl border p-5 ${
                isCorrect
                  ? "border-emerald-200 bg-white dark:border-emerald-900/60 dark:bg-slate-900"
                  : isSkipped
                  ? "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                  : "border-rose-200 bg-white dark:border-rose-900/60 dark:bg-slate-900"
              }`}
            >
              <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                <p className="font-semibold text-slate-900 dark:text-white">
                  {index + 1}. {q.question}
                </p>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    isCorrect
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                      : isSkipped
                      ? "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                  }`}
                >
                  {isCorrect
                    ? "To‘g‘ri"
                    : isSkipped
                    ? "Javob berilmagan"
                    : "Noto‘g‘ri"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const isOptCorrect = optIdx === q.correctIndex;
                  const isOptChosen = optIdx === userIndex;

                  let style =
                    "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300";
                  if (isOptCorrect) {
                    style =
                      "border-emerald-400 bg-emerald-50 text-emerald-900 font-medium dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200";
                  } else if (isOptChosen && !isOptCorrect) {
                    style =
                      "border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/50 dark:text-rose-200";
                  }

                  return (
                    <div
                      key={OPTION_KEYS[optIdx]}
                      className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-sm ${style}`}
                    >
                      <span className="font-bold">{OPTION_KEYS[optIdx]}.</span>
                      <span>{opt}</span>
                    </div>
                  );
                })}
              </div>

              {q.explanation ? (
                <p className="mt-3 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                  <strong className="text-slate-800 dark:text-slate-100">
                    Izoh:
                  </strong>{" "}
                  {q.explanation}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
"use client";

export interface QuestionMapItem {
  id: string;
}

interface QuestionMapProps {
  questions: QuestionMapItem[];
  answers: Record<string, number>;
  currentIndex: number;
  onSelectQuestion: (index: number) => void;
  title?: string;
  accentColor?: "emerald" | "blue" | "amber";
}

/**
 * Biologiya, Fizika va Tarix testlari uchun umumiy, moslashuvchan Savollar xaritasi.
 * Mavjud taymer, ball hisoblash yoki test mantiqiga ta'sir qilmaydi.
 */
export function QuestionMap({
  questions,
  answers,
  currentIndex,
  onSelectQuestion,
  title = "Savollar xaritasi",
  accentColor = "emerald",
}: QuestionMapProps) {
  const answeredCount = questions.reduce(
    (acc, q) => (answers[q.id] !== undefined ? acc + 1 : acc),
    0
  );
  const unansweredCount = questions.length - answeredCount;

  const activeClasses =
    accentColor === "blue"
      ? "bg-blue-600 text-white ring-2 ring-blue-300 ring-offset-1 dark:bg-blue-500 dark:ring-blue-400 dark:ring-offset-slate-900 scale-[1.03]"
      : accentColor === "amber"
      ? "bg-amber-600 text-white ring-2 ring-amber-300 ring-offset-1 dark:bg-amber-500 dark:ring-amber-400 dark:ring-offset-slate-900 scale-[1.03]"
      : "bg-emerald-600 text-white ring-2 ring-emerald-300 ring-offset-1 dark:bg-emerald-500 dark:ring-emerald-400 dark:ring-offset-slate-900 scale-[1.03]";

  const answeredClasses =
    "bg-emerald-100 text-emerald-800 border border-emerald-300 hover:bg-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-700/70 dark:hover:bg-emerald-900/70";

  const unansweredClasses =
    "bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700 dark:hover:bg-slate-700";

  const legendActiveDot =
    accentColor === "blue"
      ? "bg-blue-600 ring-2 ring-blue-300 dark:bg-blue-500 dark:ring-blue-400"
      : accentColor === "amber"
      ? "bg-amber-600 ring-2 ring-amber-300 dark:bg-amber-500 dark:ring-amber-400"
      : "bg-emerald-600 ring-2 ring-emerald-300 dark:bg-emerald-500 dark:ring-emerald-400";

  return (
    <section
      aria-label={title}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-colors sm:p-5 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {title}
        </p>
        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
          {answeredCount} / {questions.length} javob berildi
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
        {questions.map((q, idx) => {
          const isCurrent = idx === currentIndex;
          const isAnswered = answers[q.id] !== undefined;

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onSelectQuestion(idx)}
              aria-current={isCurrent ? "step" : undefined}
              aria-label={`Savol ${idx + 1}: ${
                isCurrent
                  ? "joriy savol"
                  : isAnswered
                  ? "javob berilgan"
                  : "javob berilmagan"
              }`}
              className={`flex h-9 w-full items-center justify-center rounded-lg text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${
                isCurrent
                  ? activeClasses
                  : isAnswered
                  ? answeredClasses
                  : unansweredClasses
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
        <div className="flex items-center gap-1.5">
          <span
            className="h-3 w-3 rounded-sm border border-emerald-300 bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/70"
            aria-hidden="true"
          />
          <span>Javob berilgan ({answeredCount})</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className={`h-3 w-3 rounded-sm ${legendActiveDot}`}
            aria-hidden="true"
          />
          <span>Joriy savol (#{currentIndex + 1})</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span
            className="h-3 w-3 rounded-sm border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800"
            aria-hidden="true"
          />
          <span>Javob berilmagan ({unansweredCount})</span>
        </div>
      </div>
    </section>
  );
}
"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import {
  OPTION_KEYS,
  type BiologyTest,
  type GradeLevel,
  type TestAttemptResult,
} from "@/types/biology";
import { ResultSummary } from "./ResultSummary";

interface TestRunnerProps {
  grade: GradeLevel;
  gradeSlug: string;
  test: BiologyTest;
  basePath?: string;
}

export function TestRunner({
  grade,
  gradeSlug,
  test,
  basePath = "/app/dashboard/subjects/biology",
}: TestRunnerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<TestAttemptResult | null>(null);

  const questions = test.questions;
  const currentQuestion = questions[currentIndex];
  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);
  const progressPercent = questions.length
    ? Math.round(((currentIndex + 1) / questions.length) * 100)
    : 0;

  const handleSelectOption = useCallback(
    (questionId: string, optionIndex: number) => {
      setAnswers((prev) => ({
        ...prev,
        [questionId]: optionIndex,
      }));
    },
    []
  );

  const handleSubmit = useCallback(() => {
    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;

    for (const q of questions) {
      const selected = answers[q.id];
      if (selected === undefined) {
        unansweredCount += 1;
      } else if (selected === q.correctIndex) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }
    }

    const percentage = questions.length
      ? Math.round((correctCount / questions.length) * 100)
      : 0;

    const computed: TestAttemptResult = {
      grade,
      testId: test.id,
      testTitle: test.title,
      totalQuestions: questions.length,
      correctCount,
      wrongCount,
      unansweredCount,
      percentage,
      answers,
      completedAt: new Date().toISOString(),
    };

    try {
      const storageKey = `biology-scores-${grade}`;
      const existing = JSON.parse(localStorage.getItem(storageKey) || "{}");
      existing[test.id] = {
        percentage,
        correct: correctCount,
        total: questions.length,
      };
      localStorage.setItem(storageKey, JSON.stringify(existing));
    } catch {
      // localStorage yozish imkoni bo'lmasa davom etamiz
    }

    setResult(computed);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [answers, grade, questions, test.id, test.title]);

  const handleRetry = useCallback(() => {
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  if (questions.length === 0) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {test.title} tez kunda qo‘shiladi
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Mavzu: {test.topic}
        </p>
        <Link
          href={`${basePath}/${gradeSlug}`}
          className="mt-6 inline-flex rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Orqaga qaytish
        </Link>
      </div>
    );
  }

  if (result) {
    return (
      <ResultSummary
        result={result}
        questions={questions}
        gradeSlug={gradeSlug}
        basePath={basePath}
        onRetry={handleRetry}
      />
    );
  }

  const selectedForCurrent = answers[currentQuestion.id];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-semibold text-slate-900 dark:text-white">
            Savol {currentIndex + 1} / {questions.length}
          </span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Javob berildi: {answeredCount} / {questions.length}
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div
        key={currentQuestion.id}
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-opacity duration-300 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="mb-3 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
          {currentQuestion.topic}
        </div>

        <h2 className="text-lg font-bold leading-snug text-slate-900 sm:text-xl dark:text-white">
          {currentIndex + 1}. {currentQuestion.question}
        </h2>

        <div className="mt-6 space-y-3">
          {currentQuestion.options.map((option, optIdx) => {
            const isSelected = selectedForCurrent === optIdx;
            return (
              <button
                key={OPTION_KEYS[optIdx]}
                type="button"
                onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
                className={`flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left text-sm transition-all duration-200 sm:text-base ${
                  isSelected
                    ? "border-emerald-500 bg-emerald-50 text-emerald-950 shadow-sm ring-1 ring-emerald-500 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-100"
                    : "border-slate-200 bg-white text-slate-800 hover:border-emerald-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800/70"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-bold transition-colors ${
                    isSelected
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  {OPTION_KEYS[optIdx]}
                </span>
                <span className="flex-1">{option}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            ← Oldingi
          </button>

          <div className="flex items-center gap-2.5">
            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))
                }
                className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                Keyingi →
              </button>
            ) : null}

            <button
              type="button"
              onClick={handleSubmit}
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors ${
                currentIndex === questions.length - 1
                  ? "bg-emerald-600 text-white hover:bg-emerald-700"
                  : "border border-emerald-600 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-500 dark:text-emerald-400 dark:hover:bg-emerald-950/40"
              }`}
            >
              Testni yakunlash
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Savollar xaritasi
        </p>
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
          {questions.map((q, idx) => {
            const isActive = idx === currentIndex;
            const isAnswered = answers[q.id] !== undefined;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-9 rounded-lg text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-emerald-600 text-white ring-2 ring-emerald-300 dark:ring-emerald-700"
                    : isAnswered
                    ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400"
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
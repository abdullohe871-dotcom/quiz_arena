"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, Clock, Timer } from "lucide-react";
import {
  OPTION_KEYS,
  type BiologyTest,
  type GradeLevel,
  type TestAttemptResult,
} from "@/types/biology";
import { ResultSummary } from "./ResultSummary";

type TimerChoice = 15 | 20 | 25 | 30;
type Phase = "setup" | "running" | "results";

const TIMER_CHOICES: TimerChoice[] = [15, 20, 25, 30];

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
  basePath = "/subjects/biology",
}: TestRunnerProps) {
  const [phase, setPhase] = useState<Phase>("setup");
  const [timerChoice, setTimerChoice] = useState<TimerChoice>(20);
  const [timeLeft, setTimeLeft] = useState<number>(20);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<TestAttemptResult | null>(null);

  const questions = test.questions;
  const currentQuestion = questions[currentIndex];
  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);
  const progressPercent = questions.length
    ? Math.round(((currentIndex + 1) / questions.length) * 100)
    : 0;
  const timerPercent = Math.round((timeLeft / timerChoice) * 100);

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
    setPhase("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [answers, grade, questions, test.id, test.title]);

  const startTest = useCallback(() => {
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setTimeLeft(timerChoice);
    setPhase("running");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [timerChoice]);

  const goToQuestion = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= questions.length) return;
      setCurrentIndex(idx);
      setTimeLeft(timerChoice);
    },
    [questions.length, timerChoice]
  );

  // Per-question countdown timer (math-test-runner style)
  useEffect(() => {
    if (phase !== "running" || questions.length === 0) return;

    if (timeLeft <= 0) {
      if (currentIndex + 1 < questions.length) {
        setCurrentIndex((i) => i + 1);
        setTimeLeft(timerChoice);
      } else {
        handleSubmit();
      }
      return;
    }

    const id = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [phase, timeLeft, currentIndex, questions.length, timerChoice, handleSubmit]);

  const handleRetry = useCallback(() => {
    setAnswers({});
    setCurrentIndex(0);
    setResult(null);
    setTimeLeft(timerChoice);
    setPhase("setup");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [timerChoice]);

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

  // ---------- SETUP PHASE (Timer selector from math-test-runner) ----------
  if (phase === "setup") {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="overflow-hidden rounded-3xl border border-emerald-500/25 bg-white shadow-sm dark:bg-slate-900">
          <div className="h-2 bg-gradient-to-r from-emerald-500 to-teal-500" />
          <div className="space-y-6 p-6 sm:p-8">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-slate-200 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-300">
                  Biologiya
                </span>
                <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {grade}-sinf
                </span>
                <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  {test.title}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {test.title} — Taymer va boshlash
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Ushbu testda <strong>{questions.length} ta savol</strong> mavjud. Har bir
                savol uchun alohida vaqt chegarasini tanlang:
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {TIMER_CHOICES.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => {
                    setTimerChoice(sec);
                    setTimeLeft(sec);
                  }}
                  className={`rounded-2xl border p-4 text-center transition-all ${
                    timerChoice === sec
                      ? "scale-[1.02] border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm dark:bg-emerald-950/50 dark:text-emerald-300"
                      : "border-slate-200 bg-white text-slate-800 hover:border-emerald-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  }`}
                >
                  <Timer className="mx-auto mb-1 h-5 w-5" />
                  <div className="text-xl font-extrabold">{sec}s</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    har savolga
                  </div>
                </button>
              ))}
            </div>

            <div className="space-y-1 rounded-xl bg-slate-50 p-4 text-xs text-slate-600 dark:bg-slate-800/60 dark:text-slate-400">
              <p>• Taymer 0 ga yetganda, savol javobsiz deb belgilanadi va keyingi savolga o&apos;tiladi.</p>
              <p>• Savollar xaritasi orqali istalgan savolga o&apos;tishingiz mumkin.</p>
              <p>• Test tugagach, barcha xatolar izohi bilan ko&apos;rsatiladi va natija saqlanadi.</p>
            </div>

            <button
              type="button"
              onClick={startTest}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              Testni boshlash
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------- RESULTS PHASE ----------
  if (phase === "results" && result) {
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

  // ---------- RUNNING PHASE ----------
  const selectedForCurrent = answers[currentQuestion.id];
  const isUrgent = timeLeft <= 5;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold text-slate-900 dark:text-white">
              Savol {currentIndex + 1} / {questions.length}
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Javob berildi: {answeredCount} / {questions.length}
            </span>
          </div>

          <div
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-bold tabular-nums transition-colors ${
              isUrgent
                ? "animate-pulse border-rose-500/50 bg-rose-500/10 text-rose-600 dark:text-rose-400"
                : "border-emerald-500/30 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
            }`}
          >
            <Clock className="h-4 w-4" />
            {timeLeft}s
          </div>
        </div>

        {/* Countdown Bar */}
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-linear ${
              isUrgent ? "bg-rose-500" : "bg-emerald-500"
            }`}
            style={{ width: `${timerPercent}%` }}
          />
        </div>

        {/* Overall Progress Bar */}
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
            onClick={() => goToQuestion(currentIndex - 1)}
            className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            ← Oldingi
          </button>

          <div className="flex items-center gap-2.5">
            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => goToQuestion(currentIndex + 1)}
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
                onClick={() => goToQuestion(idx)}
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
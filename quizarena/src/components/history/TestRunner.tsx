"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Clock, CheckCircle2 } from "lucide-react";
import type { HistoryTest } from "@/types/history";
import { ResultSummary } from "./ResultSummary";

const DEFAULT_DURATION_MINUTES = 20;

interface TestRunnerProps {
  test: HistoryTest;
  durationMinutes?: number;
}

interface QuestionMapProps {
  questionIds: string[];
  currentIndex: number;
  answers: Record<string, number>;
  onSelectQuestion: (idx: number) => void;
}

function QuestionMap({
  questionIds,
  currentIndex,
  answers,
  onSelectQuestion,
}: QuestionMapProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-3 flex flex-wrap gap-2">
      {questionIds.map((id, idx) => {
        const isCurrent = idx === currentIndex;
        const isAnswered = answers[id] !== undefined;

        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelectQuestion(idx)}
            className={`h-9 w-9 rounded-lg text-xs font-semibold transition-colors ${
              isCurrent
                ? "bg-amber-600 text-white"
                : isAnswered
                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/40"
                : "bg-secondary text-muted-foreground hover:bg-secondary/80"
            }`}
          >
            {idx + 1}
          </button>
        );
      })}
    </div>
  );
}

export function TestRunner({
  test,
  durationMinutes = DEFAULT_DURATION_MINUTES,
}: TestRunnerProps) {
  const totalSeconds = durationMinutes * 60;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(totalSeconds);
  const [finished, setFinished] = useState(false);

  const question = test.questions[currentIndex];
  const progress = Math.round(((currentIndex + 1) / test.questions.length) * 100);

  useEffect(() => {
    if (finished) return;
    if (timeLeft <= 0) {
      setFinished(true);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [finished, timeLeft]);

  const handleRetry = () => {
    setCurrentIndex(0);
    setAnswers({});
    setTimeLeft(totalSeconds);
    setFinished(false);
  };

  if (finished) {
    return (
      <ResultSummary
        test={test}
        answers={answers}
        elapsedSeconds={totalSeconds - timeLeft}
        onRetry={handleRetry}
      />
    );
  }

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const selected = answers[question.id];
  const letters = ["A", "B", "C", "D"];

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header & Timer */}
      <div className="rounded-2xl border border-border bg-card p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-muted-foreground">{test.topic}</p>
          <h2 className="text-sm sm:text-base font-semibold text-foreground">{test.title}</h2>
        </div>
        <div
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold tabular-nums ${
            timeLeft < 60
              ? "bg-rose-500/15 text-rose-500"
              : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
          }`}
        >
          <Clock className="h-4 w-4" />
          {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Savol {currentIndex + 1} / {test.questions.length}
          </span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full bg-amber-600 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Map */}
      <QuestionMap
        questionIds={test.questions.map((q) => q.id)}
        currentIndex={currentIndex}
        answers={answers}
        onSelectQuestion={(idx) => setCurrentIndex(idx)}
      />

      {/* Question Card */}
      <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
        <h3 className="text-lg font-semibold text-foreground leading-relaxed">{question.question}</h3>

        <div className="space-y-3">
          {question.options.map((option, idx) => {
            const isSelected = selected === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: idx }))}
                className={`w-full text-left flex items-center gap-3 p-4 rounded-xl border transition-all ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10 text-foreground"
                    : "border-border bg-background hover:border-amber-500/40 hover:bg-secondary/50 text-foreground"
                }`}
              >
                <span
                  className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                    isSelected
                      ? "bg-amber-600 text-white"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {letters[idx]}
                </span>
                <span className="text-sm font-medium">{option}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          disabled={currentIndex === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card hover:bg-secondary text-sm font-medium disabled:opacity-40 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Oldingi
        </button>

        {currentIndex < test.questions.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => prev + 1)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-medium transition-colors"
          >
            Keyingi
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setFinished(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors"
          >
            <CheckCircle2 className="h-4 w-4" />
            Yakunlash
          </button>
        )}
      </div>
    </div>
  );
}
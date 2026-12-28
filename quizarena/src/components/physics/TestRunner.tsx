"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Timer,
} from "lucide-react";
import type { PhysicsTest } from "@/types/physics";
import { ResultSummary } from "./ResultSummary";

type TimerChoice = 15 | 20 | 25 | 30;
type Phase = "setup" | "running" | "finished";

const TIMER_CHOICES: TimerChoice[] = [15, 20, 25, 30];

interface TestRunnerProps {
  test: PhysicsTest;
  durationMinutes?: number;
  secondsPerQuestion?: TimerChoice;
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
                ? "bg-blue-600 text-white"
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
  secondsPerQuestion = 20,
}: TestRunnerProps) {
  const [phase, setPhase] = useState<Phase>("setup");
  const [timerChoice, setTimerChoice] = useState<TimerChoice>(secondsPerQuestion);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState<number>(secondsPerQuestion);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const totalTestSeconds = test.questions.length * timerChoice;
  const question = test.questions[currentIndex];
  const progress = Math.round(((currentIndex + 1) / test.questions.length) * 100);
  const timerPercent = Math.round((timeLeft / timerChoice) * 100);

  const startTest = () => {
    setCurrentIndex(0);
    setAnswers({});
    setTimeLeft(timerChoice);
    setElapsedSeconds(0);
    setPhase("running");
  };

  const goToQuestion = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= test.questions.length) return;
      setCurrentIndex(idx);
      setTimeLeft(timerChoice);
    },
    [test.questions.length, timerChoice]
  );

  // Per-question countdown timer (math-test-runner style)
  useEffect(() => {
    if (phase !== "running") return;

    if (timeLeft <= 0) {
      if (currentIndex + 1 < test.questions.length) {
        setCurrentIndex((prev) => prev + 1);
        setTimeLeft(timerChoice);
      } else {
        setPhase("finished");
      }
      return;
    }

    const id = window.setTimeout(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
      setElapsedSeconds((prev) => Math.min(totalTestSeconds, prev + 1));
    }, 1000);

    return () => window.clearTimeout(id);
  }, [phase, timeLeft, currentIndex, test.questions.length, timerChoice, totalTestSeconds]);

  const handleRetry = () => {
    setCurrentIndex(0);
    setAnswers({});
    setTimeLeft(timerChoice);
    setElapsedSeconds(0);
    setPhase("setup");
  };

  // ---------- SETUP PHASE (Timer selector from math-test-runner) ----------
  if (phase === "setup") {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="rounded-2xl border border-blue-500/25 bg-card overflow-hidden shadow-sm">
          <div className="h-2 bg-blue-600" />
          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold text-foreground">
                  Fizika
                </span>
                <span className="inline-flex items-center rounded-full bg-blue-500/15 px-2.5 py-0.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
                  {test.title}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-foreground">
                {test.title} — Taymer va boshlash
              </h2>
              <p className="text-sm text-muted-foreground">{test.topic}</p>
              <p className="text-sm text-muted-foreground">
                Ushbu testda <strong>{test.questions.length} ta savol</strong> mavjud. Har bir
                savol uchun alohida vaqt chegarasini tanlang:
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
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
                      ? "border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400 shadow-sm scale-[1.02]"
                      : "border-border bg-background hover:border-blue-500/40 text-foreground"
                  }`}
                >
                  <Timer className="h-5 w-5 mx-auto mb-1" />
                  <div className="text-xl font-extrabold">{sec}s</div>
                  <div className="text-[11px] text-muted-foreground">har savolga</div>
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-secondary/50 p-4 text-xs text-muted-foreground space-y-1">
              <p>• Taymer 0 ga yetganda, savol javobsiz deb belgilanadi va keyingi savolga o&apos;tiladi.</p>
              <p>• Savollar xaritasi orqali istalgan savolga o&apos;tishingiz mumkin.</p>
              <p>• Test tugagach, barcha xatolar izohi bilan ko&apos;rsatiladi.</p>
            </div>

            <button
              type="button"
              onClick={startTest}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white py-3.5 px-6 text-base font-semibold transition-colors"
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
  if (phase === "finished") {
    return (
      <ResultSummary
        test={test}
        answers={answers}
        elapsedSeconds={elapsedSeconds}
        onRetry={handleRetry}
      />
    );
  }

  // ---------- RUNNING PHASE ----------
  const selected = answers[question.id];
  const letters = ["A", "B", "C", "D"];
  const isUrgent = timeLeft <= 5;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header & Per-Question Timer Pill */}
      <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-muted-foreground">{test.topic}</p>
            <h2 className="text-sm sm:text-base font-semibold text-foreground">{test.title}</h2>
          </div>

          <div
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-bold border tabular-nums transition-colors ${
              isUrgent
                ? "border-rose-500/50 bg-rose-500/10 text-rose-600 dark:text-rose-400 animate-pulse"
                : "border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400"
            }`}
          >
            <Clock className="h-4 w-4" />
            {timeLeft}s
          </div>
        </div>

        {/* Countdown Bar */}
        <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-linear ${
              isUrgent ? "bg-rose-500" : "bg-blue-500"
            }`}
            style={{ width: `${timerPercent}%` }}
          />
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Savol {currentIndex + 1} / {test.questions.length} (har biriga {timerChoice} soniya)
          </span>
          <span>{progress}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Map */}
      <QuestionMap
        questionIds={test.questions.map((q) => q.id)}
        currentIndex={currentIndex}
        answers={answers}
        onSelectQuestion={goToQuestion}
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
                    ? "border-blue-500 bg-blue-500/10 text-foreground"
                    : "border-border bg-background hover:border-blue-500/40 hover:bg-secondary/50 text-foreground"
                }`}
              >
                <span
                  className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                    isSelected
                      ? "bg-blue-600 text-white"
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
          onClick={() => goToQuestion(currentIndex - 1)}
          disabled={currentIndex === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card hover:bg-secondary text-sm font-medium disabled:opacity-40 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Oldingi
        </button>

        {currentIndex < test.questions.length - 1 ? (
          <button
            type="button"
            onClick={() => goToQuestion(currentIndex + 1)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
          >
            Keyingi
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setPhase("finished")}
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
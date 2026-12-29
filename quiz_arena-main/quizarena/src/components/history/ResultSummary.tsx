
"use client";

import Link from "next/link";
import { CheckCircle2, XCircle, RotateCcw, ArrowLeft, Trophy } from "lucide-react";
import type { HistoryTest } from "@/types/history";

interface ResultSummaryProps {
  test: HistoryTest;
  answers: Record<string, number>;
  elapsedSeconds: number;
  onRetry: () => void;
}

export function ResultSummary({ test, answers, elapsedSeconds, onRetry }: ResultSummaryProps) {
  const total = test.questions.length;
  const correct = test.questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;

  // Grade ID ichidagi "g" prefiksini olib tashlash
  const grade = (test.questions[0]?.id.split("-")[1] ?? "7").replace(/^g/, "");

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 text-center space-y-4">
        <div className="h-14 w-14 mx-auto rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
          <Trophy className="h-7 w-7" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground">Test yakunlandi!</h2>
          <p className="text-sm text-muted-foreground mt-1">{test.title}</p>
        </div>

        <div className="grid grid-cols-3 gap-3 max-w-md mx-auto pt-2">
          <div className="rounded-xl bg-secondary/60 p-3">
            <div className="text-2xl font-bold text-amber-500">{percent}%</div>
            <div className="text-xs text-muted-foreground">Natija</div>
          </div>
          <div className="rounded-xl bg-secondary/60 p-3">
            <div className="text-2xl font-bold text-foreground">
              {correct}/{total}
            </div>
            <div className="text-xs text-muted-foreground">To&apos;g&apos;ri</div>
          </div>
          <div className="rounded-xl bg-secondary/60 p-3">
            <div className="text-2xl font-bold text-foreground tabular-nums">
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </div>
            <div className="text-xs text-muted-foreground">Vaqt</div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-medium transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            Qayta ishlash
          </button>

          <Link
            href={`/subjects/history/${grade}`}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-background hover:bg-secondary text-sm font-medium transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Testlar ro&apos;yxatiga qaytish
          </Link>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">Savollar tahlili</h3>
        {test.questions.map((q, idx) => {
          const picked = answers[q.id];
          const isCorrect = picked === q.correctIndex;

          return (
            <div key={q.id} className="rounded-2xl border border-border bg-card p-5 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-foreground">
                  {idx + 1}. {q.question}
                </p>
                {isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                ) : (
                  <XCircle className="h-5 w-5 text-rose-500 shrink-0" />
                )}
              </div>

              <p className="text-xs text-muted-foreground">
                Sizning javobingiz:{" "}
                <span className={isCorrect ? "text-emerald-500 font-medium" : "text-rose-500 font-medium"}>
                  {picked !== undefined ? q.options[picked] : "Belgilangan emas"}
                </span>
              </p>

              {!isCorrect && (
                <p className="text-xs text-emerald-600 dark:text-emerald-400">
                  To&apos;g&apos;ri javob: <span className="font-medium">{q.options[q.correctIndex]}</span>
                </p>
              )}

              {q.explanation && (
                <p className="text-xs text-muted-foreground bg-secondary/50 rounded-lg p-2.5">
                  {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

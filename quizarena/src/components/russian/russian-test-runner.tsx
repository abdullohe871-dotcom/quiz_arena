"use client";

import { useState } from "react";
import { ArrowLeft, CheckCircle2, RotateCcw, Trophy, XCircle, ChevronRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { RussianTestSet } from "@/lib/curriculum/data/russian-tests-400";

export function RussianTestRunner({ tests }: { tests: RussianTestSet[] }) {
  const [selectedTestId, setSelectedTestId] = useState<string | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const activeTest = tests.find((t) => t.id === selectedTestId) ?? null;

  const startTest = (id: string) => {
    setSelectedTestId(id);
    setCurrentIdx(0);
    setAnswers({});
    setFinished(false);
  };

  const resetTest = () => {
    setCurrentIdx(0);
    setAnswers({});
    setFinished(false);
  };

  const backToList = () => {
    setSelectedTestId(null);
    setCurrentIdx(0);
    setAnswers({});
    setFinished(false);
  };

  if (!activeTest) {
    return (
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tests.map((test) => (
          <button
            key={test.id}
            type="button"
            onClick={() => startTest(test.id)}
            className="text-left group"
          >
            <Card className="h-full border-primary/20 hover:border-primary/60 hover:shadow-qf transition-all overflow-hidden">
              <div className="h-1.5 bg-qf-primary" />
              <CardHeader className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="pro">#{test.number}</Badge>
                  <Badge variant="secondary">{test.level}</Badge>
                </div>
                <CardTitle className="text-base group-hover:text-primary transition-colors">
                  {test.title}
                </CardTitle>
                <CardDescription>
                  {test.topic} • {test.questions.length} ta mashq
                </CardDescription>
              </CardHeader>
            </Card>
          </button>
        ))}
      </div>
    );
  }

  const total = activeTest.questions.length;
  const correctCount = activeTest.questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const answeredCount = Object.keys(answers).length;
  const currentQ = activeTest.questions[currentIdx];
  const picked = currentQ ? answers[currentQ.id] : undefined;
  const isAnswered = picked !== undefined;
  const isCorrect = currentQ ? picked === currentQ.correctIndex : false;

  if (finished) {
    const pct = Math.round((correctCount / total) * 100);
    return (
      <Card className="max-w-2xl mx-auto border-primary/30">
        <CardHeader className="text-center space-y-3">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
            <Trophy className="h-7 w-7" />
          </div>
          <CardTitle className="text-2xl">{activeTest.title} — Yakunlandi!</CardTitle>
          <CardDescription>
            Natija: <strong>{correctCount} / {total}</strong> ({pct}%)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetTest}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <RotateCcw className="h-4 w-4" />
              Qaytadan topshirish
            </button>
            <button
              type="button"
              onClick={backToList}
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              <ArrowLeft className="h-4 w-4" />
              Barcha testlarga qaytish
            </button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={backToList}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          20 ta test ro&apos;yxatiga qaytish
        </button>
        <div className="flex items-center gap-2">
          <Badge variant="outline">
            Savol {currentIdx + 1} / {total}
          </Badge>
          <Badge variant="pro">To&apos;g&apos;ri: {correctCount}</Badge>
        </div>
      </div>

      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full bg-primary transition-all"
          style={{ width: `${Math.round(((currentIdx + 1) / total) * 100)}%` }}
        />
      </div>

      <Card>
        <CardHeader className="space-y-2">
          <CardDescription>{activeTest.title}</CardDescription>
          <CardTitle className="text-lg">{currentQ.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-2.5">
            {currentQ.options.map((opt, oi) => {
              const isThisPicked = picked === oi;
              const isThisCorrect = oi === currentQ.correctIndex;
              let cls = "border-border hover:border-primary/50 hover:bg-muted/50";
              if (isAnswered) {
                if (isThisCorrect) {
                  cls = "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300";
                } else if (isThisPicked) {
                  cls = "border-red-500 bg-red-500/10 text-red-700 dark:text-red-300";
                } else {
                  cls = "border-border/60 opacity-60";
                }
              }
              return (
                <button
                  key={oi}
                  type="button"
                  disabled={isAnswered}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [currentQ.id]: oi }))
                  }
                  className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${cls}`}
                >
                  <span>
                    <strong>{String.fromCharCode(65 + oi)})</strong> {opt}
                  </span>
                  {isAnswered && isThisCorrect && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  )}
                  {isAnswered && isThisPicked && !isThisCorrect && (
                    <XCircle className="h-4 w-4 shrink-0 text-red-500" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div
              className={`rounded-xl p-3 text-sm ${
                isCorrect
                  ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "bg-red-500/10 text-red-700 dark:text-red-300"
              }`}
            >
              <strong>{isCorrect ? "To'g'ri!" : "Noto'g'ri."}</strong>{" "}
              {currentQ.explanation}
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="rounded-lg border border-border px-3 py-2 text-xs font-medium disabled:opacity-40 hover:bg-muted"
            >
              Oldingi
            </button>

            <span className="text-xs text-muted-foreground">
              Javob berilgan: {answeredCount}/{total}
            </span>

            {currentIdx < total - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(total - 1, i + 1))}
                className="inline-flex items-center gap-1 rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground hover:opacity-90"
              >
                Keyingi
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setFinished(true)}
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-medium text-white hover:opacity-90"
              >
                Yakunlash
              </button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
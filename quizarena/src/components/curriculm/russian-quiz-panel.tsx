"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { CurriculumQuestion } from "@/lib/curriculum/types";

interface TaggedQuestion extends CurriculumQuestion {
  sourceLabel: string;
  section: "grammar" | "reading";
}

export function RussianQuizPanel({
  questions,
}: {
  questions: TaggedQuestion[];
}) {
  const [filter, setFilter] = useState<"all" | "grammar" | "reading">("all");
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const visibleQuestions = useMemo(
    () =>
      filter === "all"
        ? questions
        : questions.filter((q) => q.section === filter),
    [filter, questions]
  );

  const answeredCount = visibleQuestions.filter(
    (q) => answers[q.id] !== undefined
  ).length;
  const correctCount = visibleQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  const grammarCount = questions.filter((q) => q.section === "grammar").length;
  const readingCount = questions.filter((q) => q.section === "reading").length;

  const handleSelect = (questionId: string, optionIndex: number) => {
    if (answers[questionId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <section id="ru-tests" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold">
            Rus tili testlari ({visibleQuestions.length} ta savol)
          </h2>
          <p className="text-xs text-muted-foreground">
            Javob berildi: {answeredCount} / {visibleQuestions.length} • To&apos;g&apos;ri:{" "}
            <strong className="text-emerald-600 dark:text-emerald-400">
              {correctCount}
            </strong>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              filter === "all"
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border hover:bg-muted"
            }`}
          >
            Barchasi ({questions.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("grammar")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              filter === "grammar"
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border hover:bg-muted"
            }`}
          >
            Grammatika ({grammarCount})
          </button>
          <button
            type="button"
            onClick={() => setFilter("reading")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              filter === "reading"
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border hover:bg-muted"
            }`}
          >
            O&apos;qib tushunish ({readingCount})
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-border hover:bg-muted transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Qaytadan
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {visibleQuestions.map((q, idx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <Card key={q.id}>
              <CardContent className="p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="font-medium text-sm">
                    {idx + 1}. {q.question}
                  </p>
                  <Badge variant="outline" className="text-[11px] shrink-0">
                    {q.sourceLabel}
                  </Badge>
                </div>

                <div className="grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oi) => {
                    const isThisPicked = picked === oi;
                    const isThisCorrect = oi === q.correctIndex;

                    let stateClass = "border-border hover:border-primary/50 hover:bg-muted/50";
                    if (isAnswered) {
                      if (isThisCorrect) {
                        stateClass =
                          "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300";
                      } else if (isThisPicked && !isThisCorrect) {
                        stateClass =
                          "border-red-500 bg-red-500/10 text-red-700 dark:text-red-300";
                      } else {
                        stateClass = "border-border/60 opacity-60";
                      }
                    }

                    return (
                      <button
                        key={oi}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handleSelect(q.id, oi)}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors ${stateClass}`}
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
                  <p
                    className={`text-xs rounded-lg p-2.5 ${
                      isCorrect
                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : "bg-red-500/10 text-red-700 dark:text-red-300"
                    }`}
                  >
                    <strong>{isCorrect ? "To'g'ri!" : "Noto'g'ri."}</strong>{" "}
                    {q.explanation}
                  </p>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
"use client";

import { useEffect, useState, useCallback } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, RotateCcw, Trophy, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ArenaQuestion, ArenaSubject } from "@/lib/arena/questions";

const QUESTION_TIME = 15; // 15 soniya
const LETTERS = ["A", "B", "C", "D"] as const;

interface ArenaQuizRunnerProps {
  subject: ArenaSubject;
  questions: ArenaQuestion[];
  onExit: () => void;
  onPlayAgain: () => void;
}

interface AnswerRecord {
  questionId: string;
  subject: ArenaQuestion["subject"];
  selectedIndex: number | null;
  correctIndex: number;
  isCorrect: boolean;
  speedBonus: number;
}

export function ArenaQuizRunner({
  subject,
  questions,
  onExit,
  onPlayAgain,
}: ArenaQuizRunnerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [finished, setFinished] = useState(false);

  const currentQuestion = questions[currentIndex];

  const lockAnswer = useCallback(
    (choice: number | null, remaining: number) => {
      if (isLocked || !currentQuestion) return;
      const isCorrect = choice !== null && choice === currentQuestion.correctIndex;
      const speedBonus = isCorrect ? Math.round((remaining / QUESTION_TIME) * 50) : 0;

      setSelectedIndex(choice);
      setIsLocked(true);
      setRecords((prev) => [
        ...prev,
        {
          questionId: currentQuestion.id,
          subject: currentQuestion.subject,
          selectedIndex: choice,
          correctIndex: currentQuestion.correctIndex,
          isCorrect,
          speedBonus,
        },
      ]);
    },
    [isLocked, currentQuestion]
  );

  // 15 soniyalik taymer
  useEffect(() => {
    if (finished || isLocked) return;
    if (timeLeft <= 0) {
      lockAnswer(null, 0);
      return;
    }
    const timer = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, isLocked, finished, lockAnswer]);

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedIndex(null);
      setIsLocked(false);
      setTimeLeft(QUESTION_TIME);
    }
  };

  if (finished) {
    const correctCount = records.filter((r) => r.isCorrect).length;
    const totalBonus = records.reduce((sum, r) => sum + r.speedBonus, 0);
    const totalPoints = correctCount * 100 + totalBonus;
    const accuracy = Math.round((correctCount / Math.max(1, questions.length)) * 100);

    // Fanlar kesimida natija
    const bySubject = records.reduce<Record<string, { correct: number; total: number }>>(
      (acc, r) => {
        if (!acc[r.subject]) acc[r.subject] = { correct: 0, total: 0 };
        acc[r.subject].total += 1;
        if (r.isCorrect) acc[r.subject].correct += 1;
        return acc;
      },
      {}
    );

    return (
      <Card className="border-border shadow-qf-card">
        <CardHeader className="text-center space-y-2 pb-4">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-primary/15 text-primary flex items-center justify-center">
            <Trophy className="h-7 w-7" />
          </div>
          <CardTitle className="text-2xl font-extrabold">Arena match yakunlandi!</CardTitle>
          <p className="text-sm text-muted-foreground">
            {subject} • {questions.length} ta aralash savol
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl border border-border bg-secondary/40 p-3">
              <div className="text-2xl font-extrabold tabular-nums">{totalPoints}</div>
              <div className="text-[11px] text-muted-foreground">Umumiy ball</div>
            </div>
            <div className="rounded-xl border border-border bg-secondary/40 p-3">
              <div className="text-2xl font-extrabold tabular-nums">
                {correctCount}/{questions.length}
              </div>
              <div className="text-[11px] text-muted-foreground">To&apos;g&apos;ri javob ({accuracy}%)</div>
            </div>
            <div className="rounded-xl border border-border bg-secondary/40 p-3">
              <div className="text-2xl font-extrabold tabular-nums">+{totalBonus}</div>
              <div className="text-[11px] text-muted-foreground">Tezlik bonusi</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Fanlar kesimida natija
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
              {Object.entries(bySubject).map(([subj, stat]) => (
                <div
                  key={subj}
                  className="flex items-center justify-between rounded-xl border border-border px-3.5 py-2.5 text-sm"
                >
                  <span className="font-semibold">{subj}</span>
                  <Badge variant="outline" className="tabular-nums">
                    {stat.correct} / {stat.total}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button className="flex-1" onClick={onPlayAgain}>
              <RotateCcw className="h-4 w-4" />
              Yana o&apos;ynash
            </Button>
            <Button variant="outline" className="flex-1" onClick={onExit}>
              <ArrowLeft className="h-4 w-4" />
              Arena&apos;ga qaytish
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!currentQuestion) return null;

  const progressPct = ((currentIndex + 1) / questions.length) * 100;
  const timerPct = (timeLeft / QUESTION_TIME) * 100;
  const isDanger = timeLeft <= 5 && !isLocked;

  return (
    <Card className="border-border shadow-qf-card overflow-hidden">
      <div className="h-1.5 w-full bg-secondary">
        <div
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <CardHeader className="space-y-3 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onExit} className="px-2">
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <Badge variant="secondary">{currentQuestion.subject}</Badge>
            <Badge variant="outline" className="text-[11px] max-w-[200px] truncate">
              {currentQuestion.topic}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-muted-foreground tabular-nums">
              {currentIndex + 1} / {questions.length}
            </span>
            <div
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold tabular-nums transition-colors",
                isDanger
                  ? "border-rose-500/60 bg-rose-500/15 text-rose-500 animate-pulse"
                  : "border-primary/40 bg-primary/10 text-primary"
              )}
            >
              <Clock className="h-3.5 w-3.5" />
              {timeLeft}s
            </div>
          </div>
        </div>

        <div className="h-1 w-full rounded-full bg-secondary overflow-hidden">
          <div
            className={cn(
              "h-full transition-all duration-1000 linear",
              isDanger ? "bg-rose-500" : "bg-primary"
            )}
            style={{ width: `${timerPct}%` }}
          />
        </div>

        <CardTitle className="text-lg sm:text-xl leading-snug pt-1">
          {currentQuestion.question}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid gap-2.5">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedIndex === idx;
            const isCorrect = idx === currentQuestion.correctIndex;

            let style =
              "border-border bg-card hover:border-primary/60 hover:bg-primary/5";
            if (isLocked) {
              if (isCorrect) {
                style = "border-emerald-500 bg-emerald-500/10 text-foreground";
              } else if (isSelected && !isCorrect) {
                style = "border-rose-500 bg-rose-500/10 text-foreground";
              } else {
                style = "border-border opacity-60";
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isLocked}
                onClick={() => lockAnswer(idx, timeLeft)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all",
                  style
                )}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary/60 text-xs font-bold">
                  {LETTERS[idx]}
                </span>
                <span className="flex-1">{opt}</span>
                {isLocked && isCorrect && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                )}
                {isLocked && isSelected && !isCorrect && (
                  <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {isLocked && (
          <div className="space-y-3 pt-1">
            {currentQuestion.explanation && (
              <div className="rounded-xl border border-border bg-secondary/40 p-3 text-xs text-muted-foreground">
                <strong className="text-foreground">Izoh:</strong>{" "}
                {currentQuestion.explanation}
              </div>
            )}
            <Button size="lg" className="w-full" onClick={handleNext}>
              {currentIndex + 1 >= questions.length ? "Natijani ko'rish" : "Keyingi savol"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
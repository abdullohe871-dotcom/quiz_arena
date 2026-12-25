"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Clock,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RotateCcw,
  Play,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import type { GrammarTestItem, GrammarTopicMeta } from "@/lib/english/grammar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const TIMER_OPTIONS = [15, 20, 25, 30] as const;

type Phase = "setup" | "running" | "results";

export function GrammarTestRunner({
  topic,
  test,
}: {
  topic: GrammarTopicMeta;
  test: GrammarTestItem;
}) {
  const { t } = useI18n();
  const [phase, setPhase] = useState<Phase>("setup");
  const [timerSec, setTimerSec] = useState<number>(20);
  const [timeLeft, setTimeLeft] = useState<number>(20);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const [selected, setSelected] = useState<Record<number, "A" | "B" | "C" | "D">>({});
  const [unansweredSet, setUnansweredSet] = useState<Set<number>>(new Set());
  const [mistakesOnly, setMistakesOnly] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [savedToDb, setSavedToDb] = useState(false);

  const startedAtRef = useRef<number>(0);
  const submittedRef = useRef<boolean>(false);

  const questions = test.questions;
  const currentQ = questions[currentIdx];

  const finishTest = useCallback(
    async (
      finalSelected: Record<number, "A" | "B" | "C" | "D">,
      finalUnanswered: Set<number>
    ) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      const spent = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
      setElapsedSec(spent);
      setPhase("results");

      let correct = 0;
      let incorrect = 0;
      let unanswered = 0;
      const answerRows = questions.map((q) => {
        const pick = finalSelected[q.question_number] ?? null;
        const correctOpt = q.answers.find((a) => a.is_correct)?.option_label;
        const isUnans = !pick || finalUnanswered.has(q.question_number);
        if (isUnans) {
          unanswered++;
          return {
            questionNumber: q.question_number,
            selectedLabel: null,
            isCorrect: false,
            isUnanswered: true,
          };
        }
        const isCorr = pick === correctOpt;
        if (isCorr) correct++;
        else incorrect++;
        return {
          questionNumber: q.question_number,
          selectedLabel: pick,
          isCorrect: isCorr,
          isUnanswered: false,
        };
      });

      const scorePercent = Math.round((correct / questions.length) * 100);
      try {
        const res = await fetch("/api/grammar/attempts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            topicSlug: topic.slug,
            testNumber: test.test_number,
            totalQuestions: questions.length,
            correctCount: correct,
            incorrectCount: incorrect,
            unansweredCount: unanswered,
            scorePercent,
            timerPerQuestionSec: timerSec,
            timeSpentSec: spent,
            answers: answerRows,
          }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.saved) setSavedToDb(true);
        }
      } catch {
        // Non-blocking save
      }
    },
    [questions, topic.slug, test.test_number, timerSec]
  );

  // Per-question countdown timer
  useEffect(() => {
    if (phase !== "running") return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Time hit zero: mark current question unanswered and advance smoothly
          const qNum = questions[currentIdx].question_number;
          setUnansweredSet((old) => {
            const next = new Set(old);
            if (!selected[qNum]) next.add(qNum);
            if (currentIdx + 1 >= questions.length) {
              void finishTest(selected, next);
            }
            return next;
          });
          if (currentIdx + 1 < questions.length) {
            setDirection("next");
            setCurrentIdx((i) => i + 1);
          }
          return timerSec;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, currentIdx, questions, selected, timerSec, finishTest]);

  const startTest = () => {
    submittedRef.current = false;
    setSavedToDb(false);
    setSelected({});
    setUnansweredSet(new Set());
    setCurrentIdx(0);
    setMistakesOnly(false);
    setTimeLeft(timerSec);
    startedAtRef.current = Date.now();
    setPhase("running");
  };

  const selectOption = (label: "A" | "B" | "C" | "D") => {
    const qNum = currentQ.question_number;
    setSelected((prev) => ({ ...prev, [qNum]: label }));
    setUnansweredSet((prev) => {
      if (!prev.has(qNum)) return prev;
      const n = new Set(prev);
      n.delete(qNum);
      return n;
    });
  };

  const goNext = () => {
    if (currentIdx + 1 >= questions.length) return;
    setDirection("next");
    setCurrentIdx((i) => i + 1);
    setTimeLeft(timerSec);
  };

  const goPrev = () => {
    if (currentIdx === 0) return;
    setDirection("prev");
    setCurrentIdx((i) => i - 1);
    setTimeLeft(timerSec);
  };

  const summary = useMemo(() => {
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    for (const q of questions) {
      const pick = selected[q.question_number];
      const corr = q.answers.find((a) => a.is_correct)?.option_label;
      if (!pick) unanswered++;
      else if (pick === corr) correct++;
      else incorrect++;
    }
    return {
      total: questions.length,
      correct,
      incorrect,
      unanswered,
      pct: Math.round((correct / questions.length) * 100),
    };
  }, [questions, selected]);

  // ---------- SETUP PHASE ----------
  if (phase === "setup") {
    return (
      <div className="max-w-2xl mx-auto space-y-6 qf-reveal-in">
        <Link
          href={`/subjects/english/grammar/${topic.slug}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.grammar.backToTests}
        </Link>

        <Card className="overflow-hidden shadow-qf-card">
          <div className="h-2 bg-qf-primary" />
          <CardHeader className="space-y-2 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="pro">{topic.title}</Badge>
              <Badge variant="secondary" className="capitalize">{test.difficulty}</Badge>
            </div>
            <CardTitle className="text-2xl sm:text-3xl font-bold">
              {test.title} — {questions.length} {t.grammar.questionsLabel}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-medium text-foreground flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                {t.grammar.chooseTimer}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TIMER_OPTIONS.map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setTimerSec(sec)}
                    className={cn(
                      "rounded-2xl border p-4 text-center transition-all",
                      timerSec === sec
                        ? "bg-qf-primary text-white border-transparent shadow-qf scale-[1.02]"
                        : "bg-card border-border hover:border-primary/40 text-foreground"
                    )}
                  >
                    <p className="text-2xl font-bold">{sec}s</p>
                    <p className={cn("text-[11px] mt-1", timerSec === sec ? "text-blue-100" : "text-muted-foreground")}>
                      {t.grammar.secondsPerQuestion}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <Button size="lg" className="w-full" onClick={startTest}>
              <Play className="h-4 w-4" />
              {t.grammar.startTest}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ---------- RESULTS PHASE ----------
  if (phase === "results") {
    const visibleQuestions = mistakesOnly
      ? questions.filter((q) => {
          const pick = selected[q.question_number];
          const corr = q.answers.find((a) => a.is_correct)?.option_label;
          return pick !== corr;
        })
      : questions;

    return (
      <div className="max-w-3xl mx-auto space-y-6 qf-reveal-in">
        <div className="rounded-2xl bg-qf-deep text-white p-6 sm:p-8 shadow-qf text-center space-y-4">
          <Badge className="bg-white/15 text-white border-0">{topic.title} • {test.title}</Badge>
          <h1 className="text-3xl font-bold">{t.grammar.resultsTitle}</h1>
          <p className="text-5xl font-extrabold tracking-tight">{summary.pct}%</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="rounded-xl bg-white/10 p-3">
              <p className="text-xs text-blue-200">{t.grammar.questionsLabel}</p>
              <p className="text-xl font-bold">{summary.total}</p>
            </div>
            <div className="rounded-xl bg-emerald-500/20 p-3">
              <p className="text-xs text-emerald-100">{t.grammar.correct}</p>
              <p className="text-xl font-bold">{summary.correct}</p>
            </div>
            <div className="rounded-xl bg-rose-500/20 p-3">
              <p className="text-xs text-rose-100">{t.grammar.incorrect}</p>
              <p className="text-xl font-bold">{summary.incorrect}</p>
            </div>
            <div className="rounded-xl bg-amber-500/20 p-3">
              <p className="text-xs text-amber-100">{t.grammar.unanswered}</p>
              <p className="text-xl font-bold">{summary.unanswered}</p>
            </div>
          </div>
          <p className="text-xs text-blue-200">
            {t.grammar.timeSpent}: {elapsedSec}s {savedToDb ? "• Saved to your profile" : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <Button
              variant={mistakesOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setMistakesOnly((m) => !m)}
            >
              {mistakesOnly ? t.grammar.showAll : t.grammar.reviewMistakes}
            </Button>
            <Button variant="outline" size="sm" onClick={startTest}>
              <RotateCcw className="h-4 w-4" />
              {t.grammar.retakeTest}
            </Button>
          </div>
          <Link href="/subjects/english/grammar">
            <Button size="sm">{t.grammar.backToTopics}</Button>
          </Link>
        </div>

        <div className="space-y-3">
          {visibleQuestions.map((q) => {
            const pick = selected[q.question_number] ?? null;
            const correctOpt = q.answers.find((a) => a.is_correct);
            const isCorrect = pick === correctOpt?.option_label;
            return (
              <Card
                key={q.question_number}
                className={cn(
                  "border-l-4",
                  !pick
                    ? "border-l-amber-500"
                    : isCorrect
                    ? "border-l-emerald-500"
                    : "border-l-rose-500"
                )}
              >
                <CardContent className="p-5 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold text-sm sm:text-base">
                      {q.question_number}. {q.prompt}
                    </p>
                    {!pick ? (
                      <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />
                    ) : isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                    ) : (
                      <XCircle className="h-5 w-5 text-rose-500 shrink-0" />
                    )}
                  </div>
                  <div className="text-xs sm:text-sm space-y-1">
                    <p>
                      <span className="text-muted-foreground">{t.grammar.yourAnswer}: </span>
                      <span className={cn("font-semibold", isCorrect ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>
                        {pick ? `${pick}. ${q.answers.find((a) => a.option_label === pick)?.option_text}` : t.grammar.unanswered}
                      </span>
                    </p>
                    {!isCorrect && correctOpt && (
                      <p>
                        <span className="text-muted-foreground">{t.grammar.correctAnswer}: </span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          {correctOpt.option_label}. {correctOpt.option_text}
                        </span>
                      </p>
                    )}
                    <p className="text-muted-foreground pt-1">
                      <span className="font-medium text-foreground">{t.grammar.explanation}: </span>
                      {q.explanation}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  // ---------- RUNNING PHASE ----------
  const progressPct = Math.round(((currentIdx + 1) / questions.length) * 100);
  const timerPct = Math.round((timeLeft / timerSec) * 100);
  const isUrgent = timeLeft <= 5;
  const pick = selected[currentQ.question_number];

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Top progress & timer bar */}
      <div className="rounded-2xl border border-border bg-card p-4 shadow-qf-card space-y-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <span className="text-primary">{test.title}</span>
            <span className="text-muted-foreground">•</span>
            <span>
              {currentIdx + 1} / {questions.length}
            </span>
          </div>
          <div
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold transition-colors",
              isUrgent
                ? "bg-rose-500/15 text-rose-600 dark:text-rose-400 animate-pulse"
                : "bg-qf-soft text-primary"
            )}
          >
            <Clock className="h-4 w-4" />
            {timeLeft}s
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div className="h-2 rounded-full bg-secondary overflow-hidden">
            <div
              className="h-full bg-qf-primary transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="h-2 rounded-full bg-secondary overflow-hidden">
            <div
              className={cn(
                "h-full transition-all duration-1000 linear",
                isUrgent ? "bg-rose-500" : "bg-primary"
              )}
              style={{ width: `${timerPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Animated Question Card */}
      <Card
        key={currentQ.question_number}
        className={cn(
          "shadow-qf-card",
          direction === "next" ? "qf-slide-next" : "qf-slide-prev"
        )}
      >
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl leading-relaxed">
            {currentQ.question_number}. {currentQ.prompt}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {currentQ.answers.map((opt) => {
            const isSelected = pick === opt.option_label;
            return (
              <button
                key={opt.option_label}
                type="button"
                onClick={() => selectOption(opt.option_label)}
                className={cn(
                  "w-full flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-200",
                  isSelected
                    ? "bg-qf-soft border-primary text-foreground shadow-sm scale-[1.01]"
                    : "bg-card border-border hover:border-primary/40 hover:bg-secondary/40"
                )}
              >
                <span
                  className={cn(
                    "h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-colors",
                    isSelected
                      ? "bg-qf-primary text-white"
                      : "bg-secondary text-primary"
                  )}
                >
                  {opt.option_label}
                </span>
                <span className="text-sm sm:text-base font-medium">{opt.option_text}</span>
              </button>
            );
          })}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-3">
        <Button variant="outline" onClick={goPrev} disabled={currentIdx === 0}>
          <ChevronLeft className="h-4 w-4" />
          {t.grammar.previous}
        </Button>

        {currentIdx + 1 < questions.length ? (
          <Button onClick={goNext}>
            {t.grammar.next}
            <ChevronRight className="h-4 w-4" />
          </Button>
        ) : (
          <Button onClick={() => void finishTest(selected, unansweredSet)}>
            {t.grammar.submitTest}
          </Button>
        )}
      </div>

      {/* Quick question jump dots */}
      <div className="flex flex-wrap justify-center gap-1.5 pt-1">
        {questions.map((q, i) => {
          const answered = Boolean(selected[q.question_number]);
          const isCurr = i === currentIdx;
          return (
            <button
              key={q.question_number}
              type="button"
              onClick={() => {
                setDirection(i >= currentIdx ? "next" : "prev");
                setCurrentIdx(i);
                setTimeLeft(timerSec);
              }}
              className={cn(
                "h-7 w-7 rounded-lg text-xs font-semibold transition-all",
                isCurr
                  ? "bg-qf-primary text-white shadow-qf"
                  : answered
                  ? "bg-qf-soft text-primary"
                  : "bg-card border border-border text-muted-foreground"
              )}
            >
              {q.question_number}
            </button>
          );
        })}
      </div>
    </div>
  );
}

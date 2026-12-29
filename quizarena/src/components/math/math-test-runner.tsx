"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  RotateCcw,
  Timer,
  Trophy,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { MathQuestionItem, MathSubjectMeta, MathTestItem } from "@/lib/math/catalog";

type TimerChoice = 15 | 20 | 25 | 30;
type Phase = "setup" | "running" | "results";

interface UserAnswerState {
  answer: string | null;
  unanswered: boolean;
}

function normalizeAnswer(val: string | null | undefined): string {
  return (val ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/,/g, ".")
    .replace(/−/g, "-");
}

function isAnswerCorrect(q: MathQuestionItem, rawAnswer: string | null): boolean {
  if (rawAnswer === null || rawAnswer.trim() === "") return false;
  if (q.question_type === "multiple_choice" || q.question_type === "true_false") {
    const matched = q.answers.find((a) => a.option_label === rawAnswer || a.option_text === rawAnswer);
    return Boolean(matched?.is_correct);
  }
  if (q.question_type === "matching") {
    try {
      const expected = JSON.parse(q.correct_answer) as Record<string, string>;
      const actual = JSON.parse(rawAnswer) as Record<string, string>;
      const keys = Object.keys(expected);
      return keys.length > 0 && keys.every((k) => normalizeAnswer(actual[k]) === normalizeAnswer(expected[k]));
    } catch {
      return false;
    }
  }
  return normalizeAnswer(rawAnswer) === normalizeAnswer(q.correct_answer);
}

export function MathTestRunner({
  subject,
  test,
  grade,
}: {
  subject: MathSubjectMeta;
  test: MathTestItem;
  grade?: number;
}) {
  const [phase, setPhase] = useState<Phase>("setup");
  const [timerChoice, setTimerChoice] = useState<TimerChoice>(20);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState<number>(20);
  const [answers, setAnswers] = useState<Record<number, UserAnswerState>>({});
  const [totalElapsed, setTotalElapsed] = useState(0);
  const [reviewMistakesOnly, setReviewMistakesOnly] = useState(false);
  const [savedStatus, setSavedStatus] = useState<"idle" | "saved" | "local">("idle");

  const startTimeRef = useRef<number>(0);
  const finishedRef = useRef<boolean>(false);

  const questions = test.questions;
  const currentQ = questions[currentIdx];

  const backHref = grade
    ? `/subjects/mathematics/${subject.slug}/grade/${grade}`
    : `/subjects/mathematics/${subject.slug}`;
  const nextHref =
    test.test_number < 15
      ? grade
        ? `/subjects/mathematics/${subject.slug}/grade/${grade}/test/${test.test_number + 1}`
        : `/subjects/mathematics/${subject.slug}/test/${test.test_number + 1}`
      : null;

  const finishTest = useCallback(
    (finalAnswers: Record<number, UserAnswerState>) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      const elapsed = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
      setTotalElapsed(elapsed);
      setPhase("results");

      let correct = 0;
      let incorrect = 0;
      let unanswered = 0;
      const payloadAnswers = questions.map((q) => {
        const st = finalAnswers[q.question_number];
        const isUn = !st || st.unanswered || st.answer === null || st.answer.trim() === "";
        const ok = !isUn && isAnswerCorrect(q, st?.answer ?? null);
        if (isUn) unanswered++;
        else if (ok) correct++;
        else incorrect++;
        return {
          questionNumber: q.question_number,
          userAnswer: isUn ? null : st.answer,
          isCorrect: ok,
          isUnanswered: isUn,
        };
      });

      const scorePct = Math.round((correct / questions.length) * 10000) / 100;

      // Save locally for instant progress reflection
      try {
        const gKey = grade ? String(grade) : "std";
        const k = `${subject.slug}:${gKey}:${test.test_number}`;
        const local = JSON.parse(localStorage.getItem("qf_math_scores") || "{}") as Record<
          string,
          number
        >;
        if (!(k in local) || scorePct > local[k]) {
          local[k] = scorePct;
          localStorage.setItem("qf_math_scores", JSON.stringify(local));
        }
      } catch {
        // ignore
      }

      fetch("/api/math/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subjectSlug: subject.slug,
          grade: grade ?? null,
          testNumber: test.test_number,
          totalQuestions: questions.length,
          correctCount: correct,
          incorrectCount: incorrect,
          unansweredCount: unanswered,
          scorePercent: scorePct,
          timerPerQuestionSec: timerChoice,
          timeSpentSec: elapsed,
          answers: payloadAnswers,
        }),
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          setSavedStatus(data?.saved ? "saved" : "local");
        })
        .catch(() => setSavedStatus("local"));
    },
    [grade, questions, subject.slug, test.test_number, timerChoice]
  );

  // Per-question countdown timer (stops cleanly when submitted or unmounted)
  useEffect(() => {
    if (phase !== "running") return;
    if (timeLeft <= 0) {
      setAnswers((prev) => {
        const updated: Record<number, UserAnswerState> = { ...prev };
        const qNum = questions[currentIdx].question_number;
        if (!updated[qNum] || !updated[qNum].answer) {
          updated[qNum] = { answer: null, unanswered: true };
        }
        if (currentIdx + 1 >= questions.length) {
          setTimeout(() => finishTest(updated), 0);
        }
        return updated;
      });

      if (currentIdx + 1 < questions.length) {
        setCurrentIdx((i) => i + 1);
        setTimeLeft(timerChoice);
      }
      return;
    }

    const id = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(id);
  }, [phase, timeLeft, currentIdx, questions, timerChoice, finishTest]);

  const startTest = () => {
    finishedRef.current = false;
    startTimeRef.current = Date.now();
    setAnswers({});
    setCurrentIdx(0);
    setTimeLeft(timerChoice);
    setReviewMistakesOnly(false);
    setSavedStatus("idle");
    setPhase("running");
  };

  const setQuestionAnswer = (qNum: number, val: string) => {
    setAnswers((prev) => ({
      ...prev,
      [qNum]: { answer: val, unanswered: val.trim() === "" },
    }));
  };

  const goNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setTimeLeft(timerChoice);
    } else {
      finishTest(answers);
    }
  };

  const goPrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx((i) => i - 1);
      setTimeLeft(timerChoice);
    }
  };

  const results = useMemo(() => {
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;
    const rows = questions.map((q) => {
      const st = answers[q.question_number];
      const isUn = !st || st.unanswered || !st.answer || st.answer.trim() === "";
      const ok = !isUn && isAnswerCorrect(q, st?.answer ?? null);
      if (isUn) unanswered++;
      else if (ok) correct++;
      else incorrect++;
      return { q, userAnswer: isUn ? null : st.answer, ok, isUn };
    });
    const pct = Math.round((correct / questions.length) * 100);
    return { correct, incorrect, unanswered, pct, rows };
  }, [answers, questions]);

  // Helper for matching question right-side options
  const matchingRightOptions = useMemo(() => {
    if (!currentQ?.pairs) return [];
    const rights = currentQ.pairs.map((p) => p.right);
    // Deterministic shuffle per question number
    return [...rights].sort((a, b) => a.localeCompare(b));
  }, [currentQ]);

  const currentMatchState: Record<string, string> = useMemo(() => {
    if (!currentQ || currentQ.question_type !== "matching") return {};
    try {
      return JSON.parse(answers[currentQ.question_number]?.answer || "{}") as Record<string, string>;
    } catch {
      return {};
    }
  }, [answers, currentQ]);

  // ---------- SETUP PHASE ----------
  if (phase === "setup") {
    return (
      <div className="max-w-2xl mx-auto space-y-6 qf-reveal-in">
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {subject.name_uz}
          {grade ? ` — ${grade}-sinf` : ""}
        </Link>

        <Card className="overflow-hidden border-primary/20 shadow-qf-card">
          <div className="h-2" style={{ backgroundColor: subject.accent_color }} />
          <CardHeader className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">{subject.name_uz}</Badge>
              {grade && <Badge variant="secondary">{grade}-sinf</Badge>}
              <Badge variant="pro">{test.title}</Badge>
            </div>
            <CardTitle className="text-2xl">
              {test.title} — Taymer va boshlash
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Ushbu testda <strong>20 ta savol</strong> mavjud. Har bir savol uchun alohida
              vaqt chegarasini tanlang:
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {([15, 20, 25, 30] as TimerChoice[]).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setTimerChoice(sec)}
                  className={`rounded-2xl border p-4 text-center transition-all ${
                    timerChoice === sec
                      ? "border-primary bg-qf-soft text-primary shadow-sm scale-[1.02]"
                      : "border-border hover:border-primary/40"
                  }`}
                >
                  <Timer className="h-5 w-5 mx-auto mb-1" />
                  <div className="text-xl font-extrabold">{sec}s</div>
                  <div className="text-[11px] text-muted-foreground">har savolga</div>
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-muted/40 p-4 text-xs text-muted-foreground space-y-1">
              <p>• Taymer 0 ga yetganda, savol javobsiz deb belgilanadi va keyingi savolga o&apos;tiladi.</p>
              <p>• Savol turlari: ko&apos;p tanlovli, sonli javob, to&apos;g&apos;ri/noto&apos;g&apos;ri, bo&apos;sh joyni to&apos;ldirish va moslashtirish.</p>
              <p>• Test tugagach, barcha xatolar izohi bilan ko&apos;rsatiladi va natija saqlanadi.</p>
            </div>

            <Button onClick={startTest} size="lg" className="w-full gap-2 text-base">
              Testni boshlash
              <ArrowRight className="h-5 w-5" />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ---------- RESULTS PHASE ----------
  if (phase === "results") {
    const displayedRows = reviewMistakesOnly ? results.rows.filter((r) => !r.ok) : results.rows;
    return (
      <div className="max-w-3xl mx-auto space-y-6 qf-reveal-in">
        <Card className="overflow-hidden shadow-qf-card border-primary/20">
          <div className="h-2" style={{ backgroundColor: subject.accent_color }} />
          <CardContent className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                  <Trophy className="h-4 w-4" />
                  Natija — {subject.name_uz} {grade ? `(${grade}-sinf)` : ""} • {test.title}
                </div>
                <h1 className="text-3xl font-extrabold tracking-tight">{results.pct}%</h1>
                <p className="text-xs text-muted-foreground">
                  {savedStatus === "saved"
                    ? "Natija Supabase bazasiga saqlandi."
                    : "Natija brauzeringizda saqlandi."}
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                <div className="rounded-xl border border-border bg-muted/40 px-3 py-2">
                  <div className="text-lg font-bold">{questions.length}</div>
                  <div className="text-[11px] text-muted-foreground">Jami</div>
                </div>
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2">
                  <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                    {results.correct}
                  </div>
                  <div className="text-[11px] text-muted-foreground">To&apos;g&apos;ri</div>
                </div>
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2">
                  <div className="text-lg font-bold text-rose-600 dark:text-rose-400">
                    {results.incorrect}
                  </div>
                  <div className="text-[11px] text-muted-foreground">Xato</div>
                </div>
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2">
                  <div className="text-lg font-bold text-amber-600 dark:text-amber-400">
                    {results.unanswered}
                  </div>
                  <div className="text-[11px] text-muted-foreground">Javobsiz</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-4 w-4" />
              Sarflangan vaqt: <strong className="text-foreground">{totalElapsed} soniya</strong>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant={reviewMistakesOnly ? "default" : "outline"}
                onClick={() => setReviewMistakesOnly((v) => !v)}
              >
                {reviewMistakesOnly ? "Barcha savollar" : "Xatolarni ko'rish"}
              </Button>
              <Button variant="outline" onClick={startTest} className="gap-1.5">
                <RotateCcw className="h-4 w-4" />
                Qayta topshirish
              </Button>
              {nextHref && (
                <Link href={nextHref}>
                  <Button className="gap-1.5">
                    Keyingi test
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              )}
              <Link href={backHref} className="ml-auto">
                <Button variant="ghost">Fanga qaytish</Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          {displayedRows.map(({ q, userAnswer, ok, isUn }) => (
            <Card
              key={q.question_number}
              className={`border ${
                ok
                  ? "border-emerald-500/35"
                  : isUn
                  ? "border-amber-500/35"
                  : "border-rose-500/35"
              }`}
            >
              <CardContent className="p-4 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="font-semibold text-sm">
                    {q.question_number}. {q.prompt}
                  </div>
                  {ok ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                  ) : (
                    <XCircle className="h-5 w-5 text-rose-500 shrink-0" />
                  )}
                </div>
                <div className="text-xs flex flex-wrap gap-x-5 gap-y-1">
                  <span>
                    Sizning javobingiz:{" "}
                    <strong>{isUn ? "Javobsiz" : userAnswer}</strong>
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400">
                    To&apos;g&apos;ri javob:{" "}
                    <strong>
                      {q.question_type === "multiple_choice" || q.question_type === "true_false"
                        ? q.answers.find((a) => a.is_correct)?.option_text ?? q.correct_answer
                        : q.correct_answer}
                    </strong>
                  </span>
                </div>
                <p className="text-xs text-muted-foreground bg-muted/40 rounded-lg px-3 py-2">
                  Izoh: {q.explanation}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // ---------- RUNNING PHASE ----------
  const progressPct = Math.round(((currentIdx + 1) / questions.length) * 100);
  const currentAns = answers[currentQ.question_number]?.answer ?? "";

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Badge variant="outline">
            {currentIdx + 1} / {questions.length}
          </Badge>
          <span className="text-muted-foreground text-xs hidden sm:inline">
            {subject.name_uz} {grade ? `(${grade}-sinf)` : ""} • {test.title}
          </span>
        </div>

        <div
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-bold border transition-colors ${
            timeLeft <= 5
              ? "border-rose-500/50 bg-rose-500/10 text-rose-600 dark:text-rose-400 animate-pulse"
              : "border-primary/30 bg-qf-soft text-primary"
          }`}
        >
          <Clock className="h-4 w-4" />
          {timeLeft}s
        </div>
      </div>

      {/* Animated Progress Bar */}
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full transition-all duration-500 ease-out"
          style={{ width: `${progressPct}%`, backgroundColor: subject.accent_color }}
        />
      </div>

      {/* Question Card */}
      <Card
        key={currentQ.question_number}
        className="overflow-hidden border-primary/20 shadow-qf-card transition-all duration-300 qf-reveal-in"
      >
        <div className="h-1.5" style={{ backgroundColor: subject.accent_color }} />
        <CardContent className="p-6 space-y-6">
          <div className="space-y-2">
            <Badge variant="secondary" className="text-[11px] uppercase tracking-wider">
              {currentQ.question_type === "multiple_choice"
                ? "Ko'p tanlovli"
                : currentQ.question_type === "numerical"
                ? "Sonli javob"
                : currentQ.question_type === "true_false"
                ? "To'g'ri / Noto'g'ri"
                : currentQ.question_type === "fill_blank"
                ? "Bo'sh joyni to'ldiring"
                : "Moslashtirish"}
            </Badge>
            <h2 className="text-lg sm:text-xl font-bold leading-snug">{currentQ.prompt}</h2>
          </div>

          {/* Question Input by Type */}
          {(currentQ.question_type === "multiple_choice" ||
            currentQ.question_type === "true_false") && (
            <div className="grid gap-3">
              {currentQ.answers.map((opt) => {
                const selected = currentAns === opt.option_label;
                return (
                  <button
                    key={opt.option_label}
                    type="button"
                    onClick={() => setQuestionAnswer(currentQ.question_number, opt.option_label)}
                    className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-150 ${
                      selected
                        ? "border-primary bg-qf-soft text-foreground ring-2 ring-primary/20 scale-[1.01]"
                        : "border-border hover:border-primary/40 hover:bg-muted/40"
                    }`}
                  >
                    <span
                      className={`h-8 w-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 ${
                        selected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {opt.option_label}
                    </span>
                    <span className="font-medium text-sm sm:text-base">{opt.option_text}</span>
                  </button>
                );
              })}
            </div>
          )}

          {(currentQ.question_type === "numerical" ||
            currentQ.question_type === "fill_blank") && (
            <div className="space-y-2">
              <Input
                value={currentAns}
                onChange={(e) => setQuestionAnswer(currentQ.question_number, e.target.value)}
                placeholder="Javobingizni kiriting..."
                className="text-lg h-12"
                autoFocus
              />
              <p className="text-xs text-muted-foreground">
                Son yoki kasr (masalan: 12 yoki 3/4) ko&apos;rinishida yozishingiz mumkin.
              </p>
            </div>
          )}

          {currentQ.question_type === "matching" && currentQ.pairs && (
            <div className="space-y-3">
              {currentQ.pairs.map((pair) => (
                <div
                  key={pair.left}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-border p-3 bg-muted/20"
                >
                  <span className="font-semibold text-sm">{pair.left}</span>
                  <select
                    value={currentMatchState[pair.left] || ""}
                    onChange={(e) => {
                      const next = { ...currentMatchState, [pair.left]: e.target.value };
                      setQuestionAnswer(currentQ.question_number, JSON.stringify(next));
                    }}
                    className="h-9 rounded-lg border border-input bg-background px-3 text-sm min-w-[140px]"
                  >
                    <option value="">Tanlang...</option>
                    {matchingRightOptions.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between pt-2 border-t border-border/60">
            <Button
              variant="outline"
              onClick={goPrev}
              disabled={currentIdx === 0}
              className="gap-1.5"
            >
              <ArrowLeft className="h-4 w-4" />
              Oldingi
            </Button>

            <Button onClick={goNext} className="gap-1.5">
              {currentIdx + 1 === questions.length ? "Yakunlash" : "Keyingi"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

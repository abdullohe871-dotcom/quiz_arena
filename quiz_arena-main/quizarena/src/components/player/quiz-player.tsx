"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUp, ArrowDown } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import type { QuestionType } from "@/types/quiz";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { getAnimationEffect, getBackgroundTheme } from "@/config/test-themes";

interface PlayableQuestion {
  id: string;
  question_type: QuestionType;
  prompt: string;
  media_url?: string | null;
  points: number;
  options?: { id: string; option_text: string }[];
  left_items?: { id: string; text: string }[];
  right_pool?: string[];
}

export function QuizPlayer({ slug }: { slug: string }) {
  const { t } = useI18n();
  const router = useRouter();
  const [quiz, setQuiz] = useState<{
    title: string;
    description: string;
    background_theme?: string;
    animation_effect?: string;
  } | null>(null);
  const [questions, setQuestions] = useState<PlayableQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [startedAt] = useState(() => Date.now());

  const [selectedMap, setSelectedMap] = useState<Record<string, string[]>>({});
  const [textMap, setTextMap] = useState<Record<string, string>>({});
  const [matchingMap, setMatchingMap] = useState<Record<string, Record<string, string>>>({});
  const [orderingMap, setOrderingMap] = useState<Record<string, string[]>>({});

  useEffect(() => {
    fetch(`/api/play/${slug}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) {
          setError(data.error);
        } else {
          setQuiz(data.quiz);
          setQuestions(data.questions || []);
          const initOrder: Record<string, string[]> = {};
          for (const q of data.questions || []) {
            if (q.question_type === "ordering" && q.options) {
              initOrder[q.id] = q.options.map((o: { id: string }) => o.id);
            }
          }
          setOrderingMap(initOrder);
        }
      })
      .catch(() => setError(t.common.error))
      .finally(() => setLoading(false));
  }, [slug, t.common.error]);

  async function submit() {
    setSubmitting(true);
    setError(null);
    const timeSpent = Math.round((Date.now() - startedAt) / 1000);
    const answers = questions.map((q) => ({
      question_id: q.id,
      selected_option_ids: selectedMap[q.id] || [],
      text_answer: textMap[q.id] || undefined,
      matching_answer: matchingMap[q.id] || undefined,
      ordering_answer: orderingMap[q.id] || undefined,
    }));

    const res = await fetch(`/api/play/${slug}/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ time_spent_seconds: timeSpent, answers }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || t.common.error);
      setSubmitting(false);
      return;
    }
    router.push(`/results/${data.attemptId}`);
  }

  if (loading) return <p className="text-sm text-muted-foreground">{t.common.loading}</p>;
  if (error) return <p className="text-sm text-destructive">{error}</p>;
  if (!quiz || questions.length === 0) return <p className="text-sm text-muted-foreground">{t.explore.noResults}</p>;

  const q = questions[index];
  const progress = Math.round(((index + 1) / questions.length) * 100);

  const theme = getBackgroundTheme(quiz.background_theme);
  const anim = getAnimationEffect(quiz.animation_effect);

  return (
    <div
      className="rounded-2xl p-4 sm:p-8 min-h-[70vh] transition-colors duration-300"
      style={{ background: theme.previewStyle }}
    >
      <div className="max-w-3xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className={`text-xl font-bold ${theme.textClass}`}>{quiz.title}</h1>
        <div className={`flex items-center justify-between text-xs ${theme.mutedClass}`}>
          <span>{t.player.questionOf} {index + 1} / {questions.length}</span>
          <span>{progress}%</span>
        </div>
        <div className={`h-2 rounded-full overflow-hidden ${theme.isDark ? "bg-white/15" : "bg-black/10"}`}>
          <div className={`h-full transition-all ${theme.accentBarClass}`} style={{ width: `${progress}%` }} />
        </div>
      </div>

      <Card key={q.id} className={`${theme.cardClass} ${anim.cssClass}`}>
        <CardContent className="p-6 space-y-5">
          <div className="flex items-center justify-between">
            <Badge variant="outline">{q.question_type}</Badge>
            <Badge variant={q.question_type === "essay" ? "pro" : "secondary"}>
              {q.question_type === "essay" ? t.player.manualBadge : `${q.points} pt`}
            </Badge>
          </div>

          <p className="text-lg font-medium">{q.prompt}</p>

          {q.media_url && q.question_type === "image" && (
            <img src={q.media_url} alt="" className="max-h-72 rounded-xl border border-border object-contain mx-auto" />
          )}
          {q.media_url && q.question_type === "audio" && (
            <audio controls src={q.media_url} className="w-full" />
          )}

          {/* Fill blank & Short answer */}
          {(q.question_type === "fill_blank" || q.question_type === "short_answer") && (
            <Input
              value={textMap[q.id] || ""}
              onChange={(e) => setTextMap((p) => ({ ...p, [q.id]: e.target.value }))}
              placeholder={t.player.typeAnswerPlaceholder}
            />
          )}

          {/* Essay */}
          {q.question_type === "essay" && (
            <textarea
              rows={6}
              value={textMap[q.id] || ""}
              onChange={(e) => setTextMap((p) => ({ ...p, [q.id]: e.target.value }))}
              placeholder={t.player.essayPlaceholder}
              className="flex w-full rounded-xl border border-input bg-background px-3 py-2 text-sm"
            />
          )}

          {/* Matching */}
          {q.question_type === "matching" && q.left_items && (
            <div className="space-y-3">
              {q.left_items.map((left) => (
                <div key={left.id} className="grid sm:grid-cols-2 gap-3 items-center">
                  <div className="rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm font-medium">
                    {left.text}
                  </div>
                  <select
                    value={matchingMap[q.id]?.[left.id] || ""}
                    onChange={(e) =>
                      setMatchingMap((prev) => ({
                        ...prev,
                        [q.id]: { ...(prev[q.id] || {}), [left.id]: e.target.value },
                      }))
                    }
                    className="h-10 rounded-lg border border-input bg-background px-3 text-sm"
                  >
                    <option value="">{t.player.selectMatch}</option>
                    {(q.right_pool || []).map((r, ri) => (
                      <option key={ri} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}

          {/* Ordering */}
          {q.question_type === "ordering" && q.options && (
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">{t.player.orderInstructions}</p>
              {(orderingMap[q.id] || []).map((optId, oi, arr) => {
                const opt = q.options?.find((o) => o.id === optId);
                return (
                  <div key={optId} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2">
                    <Badge variant="outline">{oi + 1}</Badge>
                    <span className="flex-1 text-sm">{opt?.option_text}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      disabled={oi === 0}
                      onClick={() => {
                        const copy = [...arr];
                        [copy[oi - 1], copy[oi]] = [copy[oi], copy[oi - 1]];
                        setOrderingMap((p) => ({ ...p, [q.id]: copy }));
                      }}
                    >
                      <ArrowUp className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      disabled={oi === arr.length - 1}
                      onClick={() => {
                        const copy = [...arr];
                        [copy[oi + 1], copy[oi]] = [copy[oi], copy[oi + 1]];
                        setOrderingMap((p) => ({ ...p, [q.id]: copy }));
                      }}
                    >
                      <ArrowDown className="h-4 w-4" />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Option-based types */}
          {(q.question_type === "single_choice" ||
            q.question_type === "multiple_select" ||
            q.question_type === "true_false" ||
            q.question_type === "image" ||
            q.question_type === "audio") && (
            <div className="grid gap-2.5">
              {(q.options || []).map((opt) => {
                const isSelected = (selectedMap[q.id] || []).includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSelectedMap((prev) => {
                        const cur = prev[q.id] || [];
                        if (q.question_type === "multiple_select") {
                          return {
                            ...prev,
                            [q.id]: cur.includes(opt.id)
                              ? cur.filter((id) => id !== opt.id)
                              : [...cur, opt.id],
                          };
                        }
                        return { ...prev, [q.id]: [opt.id] };
                      });
                    }}
                    className={`rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                      isSelected
                        ? "border-primary bg-primary/10 text-primary font-medium"
                        : "border-border hover:border-primary/40"
                    }`}
                  >
                    {opt.option_text}
                  </button>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <Button variant="outline" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
          {t.player.previous}
        </Button>
        {index < questions.length - 1 ? (
          <Button onClick={() => setIndex((i) => i + 1)}>{t.player.next}</Button>
        ) : (
          <Button disabled={submitting} onClick={submit}>
            {submitting ? t.player.submitting : t.player.submit}
          </Button>
        )}
      </div>
      </div>
    </div>
  );
}

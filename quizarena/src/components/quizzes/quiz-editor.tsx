"use client";

import { useState, type ChangeEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Save,
  Globe,
  CheckSquare,
  CircleDot,
  ToggleLeft,
  TextCursorInput,
  Link2,
  ListOrdered,
  Image as ImageIcon,
  Volume2,
  AlignLeft,
  FileText,
  Copy,
  Lock,
  Palette,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { createClient } from "@/lib/supabase/client";
import { STANDARD_QUESTION_TYPES, type AppLocale } from "@/config/site";
import type { Subject } from "@/types/database";
import type {
  Category,
  QuestionDraft,
  QuestionType,
  Quiz,
  QuizVisibility,
} from "@/types/quiz";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { TestCustomizer } from "./test-customizer";
import {
  DEFAULT_ANIMATION_EFFECT,
  DEFAULT_BACKGROUND_THEME,
  getAnimationEffect,
  getBackgroundTheme,
  type AnimationEffectId,
  type BackgroundThemeId,
} from "@/config/test-themes";

const QUESTION_TYPE_META: { type: QuestionType; icon: typeof CircleDot }[] = [
  { type: "single_choice", icon: CircleDot },
  { type: "multiple_select", icon: CheckSquare },
  { type: "true_false", icon: ToggleLeft },
  { type: "fill_blank", icon: TextCursorInput },
  { type: "matching", icon: Link2 },
  { type: "ordering", icon: ListOrdered },
  { type: "image", icon: ImageIcon },
  { type: "audio", icon: Volume2 },
  { type: "short_answer", icon: AlignLeft },
  { type: "essay", icon: FileText },
];

function makeQuestion(type: QuestionType, sortOrder: number, trueLbl: string, falseLbl: string): QuestionDraft {
  const base = {
    question_type: type,
    prompt: "",
    explanation: "",
    media_url: null,
    accepted_answers: [],
    case_sensitive: false,
    rubric: type === "essay" ? { criteria: "" } : null,
    points: type === "essay" ? 10 : 1,
    time_limit_seconds: type === "essay" ? 300 : 30,
    sort_order: sortOrder,
  };

  if (type === "true_false") {
    return {
      ...base,
      options: [
        { option_text: trueLbl, is_correct: true, sort_order: 0 },
        { option_text: falseLbl, is_correct: false, sort_order: 1 },
      ],
    };
  }
  if (type === "matching") {
    return {
      ...base,
      options: [
        { option_text: "", match_text: "", is_correct: true, sort_order: 0 },
        { option_text: "", match_text: "", is_correct: true, sort_order: 1 },
      ],
    };
  }
  if (type === "ordering") {
    return {
      ...base,
      options: [
        { option_text: "", is_correct: true, sort_order: 0 },
        { option_text: "", is_correct: true, sort_order: 1 },
        { option_text: "", is_correct: true, sort_order: 2 },
      ],
    };
  }
  if (type === "fill_blank" || type === "short_answer" || type === "essay") {
    return { ...base, options: [] };
  }
  return {
    ...base,
    options: [
      { option_text: "", is_correct: true, sort_order: 0 },
      { option_text: "", is_correct: false, sort_order: 1 },
      { option_text: "", is_correct: false, sort_order: 2 },
      { option_text: "", is_correct: false, sort_order: 3 },
    ],
  };
}

export function QuizEditor({
  initialQuiz,
  initialQuestions,
  subjects,
  categories,
  isProOrAdmin = false,
}: {
  initialQuiz: Quiz | null;
  initialQuestions: QuestionDraft[];
  subjects: Subject[];
  categories: Category[];
  isProOrAdmin?: boolean;
}) {
  const { locale, t } = useI18n();
  const router = useRouter();

  const [title, setTitle] = useState(initialQuiz?.title || "");
  const [description, setDescription] = useState(initialQuiz?.description || "");
  const [subjectId, setSubjectId] = useState(initialQuiz?.subject_id || subjects[0]?.id || "");
  const [categoryId, setCategoryId] = useState(initialQuiz?.category_id || "");
  const [language, setLanguage] = useState<AppLocale>(initialQuiz?.language || locale);
  const [difficulty, setDifficulty] = useState(initialQuiz?.difficulty || "beginner");
  const [gradeLevel, setGradeLevel] = useState(initialQuiz?.grade_level || "");
  const [visibility, setVisibility] = useState<QuizVisibility>(initialQuiz?.visibility || "public");
  const [passingScore, setPassingScore] = useState(initialQuiz?.passing_score ?? 60);
  const [backgroundTheme, setBackgroundTheme] = useState<BackgroundThemeId>(
    (initialQuiz?.background_theme as BackgroundThemeId) || DEFAULT_BACKGROUND_THEME
  );
  const [animationEffect, setAnimationEffect] = useState<AnimationEffectId>(
    (initialQuiz?.animation_effect as AnimationEffectId) || DEFAULT_ANIMATION_EFFECT
  );
  const [showCustomizer, setShowCustomizer] = useState(false);
  const [questions, setQuestions] = useState<QuestionDraft[]>(
    initialQuestions.length > 0
      ? initialQuestions
      : [makeQuestion("single_choice", 0, t.quizzes.trueOption, t.quizzes.falseOption)]
  );
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const filteredCategories = categories.filter((c) => c.subject_id === subjectId);
  const localized = (item: { name_uz: string; name_ru: string; name_en: string }) =>
    locale === "ru" ? item.name_ru : locale === "en" ? item.name_en : item.name_uz;

  const typeLabel = (type: QuestionType) => {
    const key = `type_${type}` as keyof typeof t.quizzes;
    return String(t.quizzes[key] || type);
  };

  const allowedStandardSet = new Set<string>(STANDARD_QUESTION_TYPES);
  const isTypeLocked = (type: QuestionType) => !isProOrAdmin && !allowedStandardSet.has(type);
  const [lockMessage, setLockMessage] = useState<string | null>(null);

  function addQuestion(type: QuestionType) {
    if (isTypeLocked(type)) {
      setLockMessage(t.quizzes.proLockedNotice);
      return;
    }
    setLockMessage(null);
    setQuestions((prev) => [
      ...prev,
      makeQuestion(type, prev.length, t.quizzes.trueOption, t.quizzes.falseOption),
    ]);
  }

  function updateQuestion(idx: number, patch: Partial<QuestionDraft>) {
    setQuestions((prev) => prev.map((q, i) => (i === idx ? { ...q, ...patch } : q)));
  }

  function moveQuestion(idx: number, dir: -1 | 1) {
    setQuestions((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const [item] = copy.splice(idx, 1);
      copy.splice(target, 0, item);
      return copy.map((q, i) => ({ ...q, sort_order: i }));
    });
  }

  function toggleCorrect(qIdx: number, optIdx: number) {
    setQuestions((prev) =>
      prev.map((q, i) => {
        if (i !== qIdx) return q;
        const options = q.options.map((opt, j) => {
          if (q.question_type === "multiple_select") {
            return j === optIdx ? { ...opt, is_correct: !opt.is_correct } : opt;
          }
          return { ...opt, is_correct: j === optIdx };
        });
        return { ...q, options };
      })
    );
  }

  async function handleMediaUpload(qIdx: number, e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;
      const ext = file.name.split(".").pop() || "bin";
      const path = `${user.id}/${Date.now()}-${qIdx}.${ext}`;
      const { error: upErr } = await supabase.storage.from("quiz-media").upload(path, file, { upsert: true });
      if (upErr) {
        setError(upErr.message);
        return;
      }
      const { data } = supabase.storage.from("quiz-media").getPublicUrl(path);
      updateQuestion(qIdx, { media_url: data.publicUrl });
    } catch (err) {
      setError(err instanceof Error ? err.message : t.common.error);
    }
  }

  async function save(status: "draft" | "published") {
    setError(null);
    setMessage(null);
    if (!title.trim()) {
      setError(`${t.quizzes.titleLabel} required`);
      return;
    }

    setSaving(true);
    try {
      let quizId = initialQuiz?.id;
      const payload = {
        title: title.trim(),
        description: description.trim(),
        subject_id: subjectId,
        category_id: categoryId || null,
        language,
        difficulty,
        grade_level: gradeLevel.trim() || null,
        visibility,
        passing_score: Number(passingScore) || 60,
        background_theme: backgroundTheme,
        animation_effect: animationEffect,
        status,
      };

      if (!quizId) {
        const res = await fetch("/api/quizzes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || t.common.error);
          setSaving(false);
          return;
        }
        quizId = data.quiz.id;
      } else {
        const res = await fetch(`/api/quizzes/${quizId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          setError(data.error || t.common.error);
          setSaving(false);
          return;
        }
      }

      const validQuestions = questions
        .filter((q) => q.prompt.trim().length > 0)
        .map((q, i) => ({
          question_type: q.question_type,
          prompt: q.prompt.trim(),
          explanation: q.explanation || "",
          media_url: q.media_url || null,
          accepted_answers: (q.accepted_answers ?? []).map((x) => x.trim()).filter(Boolean),
          case_sensitive: Boolean(q.case_sensitive),
          rubric: q.question_type === "essay" ? q.rubric ?? { criteria: "" } : null,
          points: q.points,
          time_limit_seconds: q.time_limit_seconds ?? 30,
          sort_order: i,
          options: q.options
            .filter((o) => o.option_text.trim().length > 0)
            .map((o, j) => ({
              option_text: o.option_text.trim(),
              match_text: o.match_text?.trim() || null,
              is_correct: o.is_correct,
              sort_order: j,
            })),
        }));

      const qRes = await fetch(`/api/quizzes/${quizId}/questions`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questions: validQuestions }),
      });

      if (!qRes.ok) {
        const qData = await qRes.json().catch(() => ({}));
        setError(qData.error || t.common.error);
        setSaving(false);
        return;
      }

      setMessage(t.quizzes.saved);
      if (!initialQuiz?.id) {
        router.push(`/teacher/quizzes/${quizId}/edit`);
      } else {
        router.refresh();
      }
    } catch {
      setError(t.common.error);
    } finally {
      setSaving(false);
    }
  }

  if (showCustomizer) {
    return (
      <TestCustomizer
        initialBackground={backgroundTheme}
        initialAnimation={animationEffect}
        quizTitle={title}
        onApply={(bg, anim) => {
          setBackgroundTheme(bg);
          setAnimationEffect(anim);
          setShowCustomizer(false);
          setMessage(`Customization applied: ${getBackgroundTheme(bg).name} + ${getAnimationEffect(anim).name}`);
        }}
        onBack={() => setShowCustomizer(false)}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {initialQuiz ? t.quizzes.edit : t.quizzes.createQuiz}
          </h1>
          {message && <p className="text-sm text-emerald-600 mt-1">{message}</p>}
          {error && <p className="text-sm text-destructive mt-1">{error}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          {initialQuiz?.share_slug && (
            <Button
              variant="outline"
              onClick={() => {
                navigator.clipboard.writeText(`${window.location.origin}/quiz/${initialQuiz.share_slug}`);
                setMessage(t.quizzes.linkCopied);
              }}
            >
              <Copy className="h-4 w-4" />
              {t.quizzes.shareLink}
            </Button>
          )}
          <Button variant="outline" onClick={() => setShowCustomizer(true)}>
            <Palette className="h-4 w-4" />
            Customize Your Test
          </Button>
          <Button variant="secondary" disabled={saving} onClick={() => save("draft")}>
            <Save className="h-4 w-4" />
            {saving ? t.quizzes.saving : t.quizzes.saveDraft}
          </Button>
          <Button disabled={saving} onClick={() => save("published")}>
            <Globe className="h-4 w-4" />
            {t.quizzes.saveAndPublish}
          </Button>
        </div>
      </div>

      {/* Quiz settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t.quizzes.settingsTitle}</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2 md:col-span-2">
            <Label>{t.quizzes.titleLabel}</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label>{t.quizzes.descriptionLabel}</Label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="flex w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
            />
          </div>
          <div className="space-y-2">
            <Label>{t.quizzes.subjectLabel}</Label>
            <select
              value={subjectId}
              onChange={(e) => {
                setSubjectId(e.target.value);
                setCategoryId("");
              }}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>{localized(s)}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label>{t.quizzes.categoryLabel}</Label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
            >
              <option value="">{t.quizzes.selectCategory}</option>
              {filteredCategories.map((c) => (
                <option key={c.id} value={c.id}>{localized(c)}</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label>{t.quizzes.languageLabel}</Label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as AppLocale)}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
            >
              <option value="uz">UZ (O&apos;zbek)</option>
              <option value="ru">RU (Русский)</option>
              <option value="en">EN (English)</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>{t.quizzes.difficultyLabel}</Label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
            >
              <option value="beginner">Beginner / A1–A2</option>
              <option value="intermediate">Intermediate / B1–B2</option>
              <option value="advanced">Advanced / C1–C2</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>{t.quizzes.visibilityLabel}</Label>
            <select
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as QuizVisibility)}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
            >
              <option value="public">{t.quizzes.public}</option>
              <option value="unlisted">{t.quizzes.unlisted}</option>
              <option value="private">{t.quizzes.private}</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>{t.quizzes.passingScoreLabel}</Label>
            <Input
              type="number"
              min={0}
              max={100}
              value={passingScore}
              onChange={(e) => setPassingScore(Number(e.target.value))}
            />
          </div>
        </CardContent>
      </Card>

      {/* 10 Question Types Palette (Standard: 2 unlocked, 8 locked with PRO badge) */}
      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <CardTitle className="text-base">{t.quizzes.qTypesTitle}</CardTitle>
          {!isProOrAdmin && (
            <Badge variant="outline" className="w-fit text-xs">
              {t.quizzes.standardLimitBadge}
            </Badge>
          )}
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {QUESTION_TYPE_META.map(({ type, icon: Icon }) => {
              const locked = isTypeLocked(type);
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => addQuestion(type)}
                  className={
                    locked
                      ? "flex items-center justify-between gap-2 rounded-xl border border-border bg-muted/60 px-3 py-2.5 text-left text-xs font-medium text-muted-foreground opacity-80 hover:border-primary/40 transition-colors"
                      : "flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2.5 text-left text-xs font-medium hover:border-primary hover:bg-primary/5 transition-colors"
                  }
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <Icon className={locked ? "h-4 w-4 text-muted-foreground shrink-0" : "h-4 w-4 text-primary shrink-0"} />
                    <span className="truncate">{typeLabel(type)}</span>
                  </span>
                  {locked && <Lock className="h-3.5 w-3.5 text-primary shrink-0" />}
                </button>
              );
            })}
          </div>
          {lockMessage && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/25 bg-secondary/70 px-4 py-3 text-xs text-foreground">
              <span>{lockMessage}</span>
              <Link
                href="/pricing"
                className="inline-flex h-7 items-center rounded-full bg-qf-primary px-3 text-xs font-semibold text-white shadow-qf"
              >
                {t.quizzes.upgradeToUnlock}
              </Link>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Question Cards */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">
          {t.quizzes.questionsTitle} ({questions.length})
        </h2>

        {questions.map((q, qIdx) => (
          <Card key={qIdx}>
            <CardContent className="p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">#{qIdx + 1}</Badge>
                  <Badge variant={q.question_type === "essay" ? "pro" : "outline"}>
                    {typeLabel(q.question_type)}
                  </Badge>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" onClick={() => moveQuestion(qIdx, -1)} disabled={qIdx === 0}>
                    <ArrowUp className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => moveQuestion(qIdx, 1)}
                    disabled={qIdx === questions.length - 1}
                  >
                    <ArrowDown className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive"
                    onClick={() => setQuestions((prev) => prev.filter((_, i) => i !== qIdx))}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>{t.quizzes.questionPrompt}</Label>
                <Input
                  value={q.prompt}
                  onChange={(e) => updateQuestion(qIdx, { prompt: e.target.value })}
                />
              </div>

              {/* Image or Audio upload */}
              {(q.question_type === "image" || q.question_type === "audio") && (
                <div className="rounded-xl border border-dashed border-border p-4 space-y-3 bg-muted/30">
                  <Label className="text-xs">{t.quizzes.mediaUrlLabel}</Label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Input
                      value={q.media_url || ""}
                      onChange={(e) => updateQuestion(qIdx, { media_url: e.target.value })}
                      placeholder="https://..."
                    />
                    <label className="cursor-pointer shrink-0">
                      <span className="inline-flex h-10 items-center rounded-lg border border-input bg-background px-3 text-sm font-medium hover:bg-muted">
                        {t.quizzes.uploadMedia}
                      </span>
                      <input
                        type="file"
                        accept={q.question_type === "image" ? "image/*" : "audio/*"}
                        className="sr-only"
                        onChange={(e) => handleMediaUpload(qIdx, e)}
                      />
                    </label>
                  </div>
                  {q.media_url && q.question_type === "image" && (
                    <img src={q.media_url} alt="" className="max-h-44 rounded-lg border border-border object-contain" />
                  )}
                  {q.media_url && q.question_type === "audio" && (
                    <audio controls src={q.media_url} className="w-full" />
                  )}
                </div>
              )}

              {/* Fill in the blanks / Short Answer */}
              {(q.question_type === "fill_blank" || q.question_type === "short_answer") && (
                <div className="space-y-2">
                  <Label>{t.quizzes.acceptedAnswersLabel}</Label>
                  <Input
                    value={(q.accepted_answers ?? []).join(", ")}
                    onChange={(e) =>
                      updateQuestion(qIdx, {
                        accepted_answers: e.target.value.split(",").map((s) => s.trim()),
                      })
                    }
                    placeholder="goes, went"
                  />
                  <label className="flex items-center gap-2 text-xs text-muted-foreground">
                    <input
                      type="checkbox"
                      checked={Boolean(q.case_sensitive)}
                      onChange={(e) => updateQuestion(qIdx, { case_sensitive: e.target.checked })}
                    />
                    {t.quizzes.caseSensitiveLabel}
                  </label>
                </div>
              )}

              {/* Matching pairs */}
              {q.question_type === "matching" && (
                <div className="space-y-2">
                  {q.options.map((opt, oi) => (
                    <div key={oi} className="grid sm:grid-cols-2 gap-2">
                      <Input
                        value={opt.option_text}
                        placeholder={t.quizzes.matchLeftPlaceholder}
                        onChange={(e) =>
                          updateQuestion(qIdx, {
                            options: q.options.map((o, j) => (j === oi ? { ...o, option_text: e.target.value } : o)),
                          })
                        }
                      />
                      <Input
                        value={opt.match_text || ""}
                        placeholder={t.quizzes.matchRightPlaceholder}
                        onChange={(e) =>
                          updateQuestion(qIdx, {
                            options: q.options.map((o, j) => (j === oi ? { ...o, match_text: e.target.value } : o)),
                          })
                        }
                      />
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      updateQuestion(qIdx, {
                        options: [...q.options, { option_text: "", match_text: "", is_correct: true, sort_order: q.options.length }],
                      })
                    }
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {t.quizzes.addPair}
                  </Button>
                </div>
              )}

              {/* Ordering items */}
              {q.question_type === "ordering" && (
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">{t.quizzes.orderHint}</p>
                  {q.options.map((opt, oi) => (
                    <div key={oi} className="flex items-center gap-2">
                      <Badge variant="outline">{oi + 1}</Badge>
                      <Input
                        value={opt.option_text}
                        onChange={(e) =>
                          updateQuestion(qIdx, {
                            options: q.options.map((o, j) => (j === oi ? { ...o, option_text: e.target.value } : o)),
                          })
                        }
                      />
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      updateQuestion(qIdx, {
                        options: [...q.options, { option_text: "", is_correct: true, sort_order: q.options.length }],
                      })
                    }
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {t.quizzes.addStep}
                  </Button>
                </div>
              )}

              {/* Essay */}
              {q.question_type === "essay" && (
                <div className="space-y-2 rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/60 dark:bg-blue-950/30 p-4">
                  <p className="text-xs text-blue-800 dark:text-blue-300">{t.quizzes.essayHint}</p>
                  <Label className="text-xs">{t.quizzes.rubricLabel}</Label>
                  <textarea
                    rows={2}
                    value={q.rubric?.criteria || ""}
                    onChange={(e) => updateQuestion(qIdx, { rubric: { criteria: e.target.value } })}
                    className="flex w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
              )}

              {/* Option-based types: single_choice, multiple_select, true_false, image, audio */}
              {(q.question_type === "single_choice" ||
                q.question_type === "multiple_select" ||
                q.question_type === "true_false" ||
                q.question_type === "image" ||
                q.question_type === "audio") && (
                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => (
                    <div key={optIdx} className="flex items-center gap-2">
                      <input
                        type={q.question_type === "multiple_select" ? "checkbox" : "radio"}
                        name={`correct-${qIdx}`}
                        checked={opt.is_correct}
                        onChange={() => toggleCorrect(qIdx, optIdx)}
                        className="h-4 w-4 accent-blue-700 dark:accent-blue-500"
                      />
                      <Input
                        value={opt.option_text}
                        disabled={q.question_type === "true_false"}
                        onChange={(e) =>
                          updateQuestion(qIdx, {
                            options: q.options.map((o, j) =>
                              j === optIdx ? { ...o, option_text: e.target.value } : o
                            ),
                          })
                        }
                      />
                    </div>
                  ))}
                  {q.question_type !== "true_false" && q.options.length < 6 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        updateQuestion(qIdx, {
                          options: [...q.options, { option_text: "", is_correct: false, sort_order: q.options.length }],
                        })
                      }
                    >
                      <Plus className="h-3.5 w-3.5" />
                      {t.quizzes.addOption}
                    </Button>
                  )}
                </div>
              )}

              {/* Explanation, points, time */}
              <div className="grid sm:grid-cols-3 gap-3 pt-2 border-t border-border">
                <div className="space-y-1 sm:col-span-2">
                  <Label className="text-xs">{t.quizzes.explanationLabel}</Label>
                  <Input
                    value={q.explanation}
                    onChange={(e) => updateQuestion(qIdx, { explanation: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label className="text-xs">{t.quizzes.pointsLabel}</Label>
                    <Input
                      type="number"
                      min={0}
                      value={q.points}
                      onChange={(e) => updateQuestion(qIdx, { points: Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">{t.quizzes.timeLimitSec}</Label>
                    <Input
                      type="number"
                      min={5}
                      value={q.time_limit_seconds ?? 30}
                      onChange={(e) => updateQuestion(qIdx, { time_limit_seconds: Number(e.target.value) })}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

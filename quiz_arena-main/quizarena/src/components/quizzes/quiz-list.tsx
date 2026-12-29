"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Copy, Globe, FileEdit } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import type { Quiz, QuizStatus } from "@/types/quiz";
import type { Subject } from "@/types/database";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HoldToConfirm } from "@/components/ui/hold-to-confirm";
import { cn } from "@/lib/utils";

type QuizRow = Quiz & { questions?: { count: number }[] };

export function QuizList({
  initialQuizzes,
  subjects,
}: {
  initialQuizzes: QuizRow[];
  subjects: Subject[];
}) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [quizzes, setQuizzes] = useState(initialQuizzes);
  const [filter, setFilter] = useState<"all" | QuizStatus>("all");
  const [busyId, setBusyId] = useState<string | null>(null);

  const subjectMap = new Map(subjects.map((s) => [s.id, s]));
  const getSubjectName = (id: string) => {
    const s = subjectMap.get(id);
    if (!s) return "";
    return locale === "ru" ? s.name_ru : locale === "en" ? s.name_en : s.name_uz;
  };

  const filtered = filter === "all" ? quizzes : quizzes.filter((q) => q.status === filter);

  async function togglePublish(quiz: QuizRow) {
    setBusyId(quiz.id);
    const nextStatus = quiz.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/quizzes/${quiz.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setQuizzes((prev) => prev.map((q) => (q.id === quiz.id ? { ...q, status: nextStatus } : q)));
    }
    setBusyId(null);
  }

  async function duplicateQuiz(quiz: QuizRow) {
    setBusyId(quiz.id);
    const res = await fetch(`/api/quizzes/${quiz.id}/duplicate`, { method: "POST" });
    if (res.ok) {
      router.refresh();
      const { quiz: copy } = await res.json();
      setQuizzes((prev) => [{ ...copy, questions: quiz.questions }, ...prev]);
    }
    setBusyId(null);
  }

  async function deleteQuiz(quiz: QuizRow) {
    setBusyId(quiz.id);
    const res = await fetch(`/api/quizzes/${quiz.id}`, { method: "DELETE" });
    if (res.ok) {
      setQuizzes((prev) => prev.filter((q) => q.id !== quiz.id));
    }
    setBusyId(null);
  }

  const tabs: { id: "all" | QuizStatus; label: string }[] = [
    { id: "all", label: t.quizzes.all },
    { id: "published", label: t.quizzes.published },
    { id: "draft", label: t.quizzes.draft },
  ];

  return (
    <div className="space-y-6 qf-reveal-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t.quizzes.myQuizzesTitle}</h1>
          <p className="text-sm text-muted-foreground">{t.quizzes.myQuizzesSubtitle}</p>
        </div>
        <Link href="/teacher/quizzes/new">
          <Button>
            <Plus className="h-4 w-4" />
            {t.quizzes.createQuiz}
          </Button>
        </Link>
      </div>

      <div className="inline-flex rounded-xl border border-border bg-secondary/60 p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition-all",
              filter === tab.id ? "bg-card text-primary shadow-sm" : "text-muted-foreground"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center space-y-3">
            <h2 className="text-lg font-semibold">{t.quizzes.emptyTitle}</h2>
            <p className="text-sm text-muted-foreground">{t.quizzes.emptyDesc}</p>
            <Link href="/teacher/quizzes/new">
              <Button className="mt-2">
                <Plus className="h-4 w-4" />
                {t.quizzes.createQuiz}
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {filtered.map((quiz) => {
            const qCount = quiz.questions?.[0]?.count ?? 0;
            const busy = busyId === quiz.id;
            return (
              <Card key={quiz.id} className="hover:border-primary/40 transition-colors">
                <CardContent className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/teacher/quizzes/${quiz.id}/edit`}
                        className="text-base font-semibold hover:text-primary truncate"
                      >
                        {quiz.title}
                      </Link>
                      <Badge variant={quiz.status === "published" ? "default" : "outline"}>
                        {quiz.status === "published" ? t.quizzes.published : t.quizzes.draft}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {quiz.description || getSubjectName(quiz.subject_id)}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span>{getSubjectName(quiz.subject_id)}</span>
                      <span>•</span>
                      <span className="uppercase">{quiz.language}</span>
                      <span>•</span>
                      <span>{quiz.difficulty}</span>
                      <span>•</span>
                      <span>{qCount} {t.quizzes.questionsCount}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Link href={`/teacher/quizzes/${quiz.id}/edit`}>
                      <Button variant="outline" size="sm">
                        <Pencil className="h-3.5 w-3.5" />
                        {t.quizzes.edit}
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={busy}
                      onClick={() => togglePublish(quiz)}
                    >
                      {quiz.status === "published" ? (
                        <FileEdit className="h-3.5 w-3.5" />
                      ) : (
                        <Globe className="h-3.5 w-3.5" />
                      )}
                      {quiz.status === "published" ? t.quizzes.unpublish : t.quizzes.publish}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={busy}
                      onClick={() => duplicateQuiz(quiz)}
                      title={t.quizzes.duplicate}
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </Button>
                    <HoldToConfirm
                      disabled={busy}
                      label={t.quizzes.delete}
                      onConfirm={() => deleteQuiz(quiz)}
                    />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}

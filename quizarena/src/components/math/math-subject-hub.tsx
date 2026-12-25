"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, GraduationCap, PlayCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { MathSubjectMeta } from "@/lib/math/catalog";

interface AttemptSummary {
  key: string; // `${subjectSlug}:${grade || 'std'}:${testNumber}`
  scorePercent: number;
}

const DIFF_LABELS: Record<"easy" | "medium" | "hard", string> = {
  easy: "Oson",
  medium: "O'rtacha",
  hard: "Qiyin",
};

const DIFF_STYLES: Record<"easy" | "medium" | "hard", string> = {
  easy: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
  medium: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25",
  hard: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/25",
};

export function MathSubjectHub({
  subject,
  grade,
}: {
  subject: MathSubjectMeta;
  grade?: number;
}) {
  const [scores, setScores] = useState<Record<string, number>>({});

  useEffect(() => {
    const merged: Record<string, number> = {};
    try {
      const local = JSON.parse(localStorage.getItem("qf_math_scores") || "{}") as Record<
        string,
        number
      >;
      Object.assign(merged, local);
      setScores({ ...merged });
    } catch {
      // ignore
    }

    fetch(`/api/math/attempts?subjectSlug=${encodeURIComponent(subject.slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !Array.isArray(data.attempts)) return;
        for (const row of data.attempts) {
          const tn = row?.math_tests?.test_number;
          if (!tn) continue;
          const g = row.grade ? String(row.grade) : "std";
          const k = `${subject.slug}:${g}:${tn}`;
          const pct = Number(row.score_percent ?? 0);
          if (!(k in merged) || pct > merged[k]) merged[k] = pct;
        }
        setScores({ ...merged });
      })
      .catch(() => {});
  }, [subject.slug]);

  const showClassPicker = subject.type === "class_based" && !grade;

  const getCompletedCount = (g?: number) => {
    const gKey = g ? String(g) : "std";
    let count = 0;
    for (let t = 1; t <= 15; t++) {
      if (`${subject.slug}:${gKey}:${t}` in scores) count++;
    }
    return count;
  };

  return (
    <div className="space-y-6 qf-reveal-in">
      <div className="space-y-3">
        <Link
          href={grade ? `/subjects/mathematics/${subject.slug}` : "/subjects/mathematics"}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {grade ? `${subject.name_uz} — sinflar` : "Matematika"}
        </Link>

        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-qf-card">
          <div className="h-2" style={{ backgroundColor: subject.accent_color }} />
          <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">
                  {subject.name_uz}
                  {grade ? ` — ${grade}-sinf` : ""}
                </h1>
                <Badge variant="outline">
                  {showClassPicker
                    ? "1–9 sinflar • 135 ta test"
                    : "15 ta test • 300 ta savol"}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground max-w-2xl">
                {subject.description_uz}
              </p>
            </div>
            {!showClassPicker && (
              <div className="rounded-xl border border-border bg-muted/40 px-4 py-2.5 min-w-[200px]">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                  <span>Bajarilgan testlar</span>
                  <span className="font-semibold text-foreground">
                    {getCompletedCount(grade)} / 15
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full transition-all duration-500"
                    style={{
                      width: `${Math.round((getCompletedCount(grade) / 15) * 100)}%`,
                      backgroundColor: subject.accent_color,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Class Selection Screen for the 4 class-based subjects */}
      {showClassPicker ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((g) => {
            const done = getCompletedCount(g);
            const pct = Math.round((done / 15) * 100);
            return (
              <Link
                key={g}
                href={`/subjects/mathematics/${subject.slug}/grade/${g}`}
                className="group"
              >
                <Card className="h-full border-border hover:border-primary/50 hover:shadow-qf transition-all overflow-hidden">
                  <div
                    className="h-1.5"
                    style={{ backgroundColor: subject.accent_color }}
                  />
                  <CardHeader className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="h-11 w-11 rounded-2xl bg-qf-soft flex items-center justify-center text-primary">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <Badge variant="secondary">15 ta test</Badge>
                    </div>
                    <CardTitle className="flex items-center justify-between text-xl">
                      <span>{g}-sinf</span>
                      <ArrowRight className="h-5 w-5 text-primary transition-transform group-hover:translate-x-1" />
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-2">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Bajarilgan: {done} / 15</span>
                      <span className="font-semibold text-foreground">{pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full transition-all duration-500"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: subject.accent_color,
                        }}
                      />
                    </div>
                    <p className="text-[11px] text-muted-foreground pt-1">
                      {g <= 4
                        ? "Boshlang'ich sinf darajasi (20 ta savol / test)"
                        : g <= 6
                        ? "O'rta sinf darajasi (20 ta savol / test)"
                        : "Yuqori sinf darajasi (20 ta savol / test)"}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      ) : (
        /* 15 Tests Grid */
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 15 }, (_, i) => i + 1).map((tnum) => {
            const diff: "easy" | "medium" | "hard" =
              tnum <= 5 ? "easy" : tnum <= 10 ? "medium" : "hard";
            const gKey = grade ? String(grade) : "std";
            const key = `${subject.slug}:${gKey}:${tnum}`;
            const best = scores[key];
            const href = grade
              ? `/subjects/mathematics/${subject.slug}/grade/${grade}/test/${tnum}`
              : `/subjects/mathematics/${subject.slug}/test/${tnum}`;
            return (
              <Link key={tnum} href={href} className="group">
                <Card
                  className={`h-full transition-all hover:shadow-qf hover:-translate-y-0.5 ${
                    best !== undefined
                      ? "border-emerald-500/40"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <CardContent className="p-5 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${DIFF_STYLES[diff]}`}
                      >
                        {DIFF_LABELS[diff]}
                      </span>
                      {best !== undefined ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {Math.round(best)}%
                        </span>
                      ) : (
                        <PlayCircle className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold tracking-tight">
                        Test {String(tnum).padStart(2, "0")}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        20 ta savol • 15–30 soniya / savol
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

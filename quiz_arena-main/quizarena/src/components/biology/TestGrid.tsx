"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, PlayCircle } from "lucide-react";
import type { BiologyTest, GradeLevel } from "@/types/biology";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TestGridProps {
  grade: GradeLevel;
  gradeSlug: string;
  tests: BiologyTest[];
  basePath?: string;
}

type SavedScoreMap = Record<string, { percentage: number; correct: number; total: number }>;

export function TestGrid({
  grade,
  gradeSlug,
  tests,
  basePath = "/subjects/biology",
}: TestGridProps) {
  const [savedScores, setSavedScores] = useState<SavedScoreMap>({});
  const [filter, setFilter] = useState<"all" | "ready">("all");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`biology-scores-${grade}`);
      if (raw) {
        setSavedScores(JSON.parse(raw));
      }
    } catch {
      // localStorage mavjud bo'lmasa xatolikni e'tiborsiz qoldiramiz
    }
  }, [grade]);

  const visibleTests =
    filter === "ready" ? tests.filter((t) => t.questions.length > 0) : tests;
  const readyCount = tests.filter((t) => t.questions.length > 0).length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-border bg-card p-1">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              filter === "all"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Barchasi ({tests.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter("ready")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              filter === "ready"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Tayyor ({readyCount})
          </button>
        </div>

        <p className="text-xs text-muted-foreground">
          Har bir testda 20 ta savol • 15s–30s taymer
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleTests.map((test) => {
          const isReady = test.questions.length > 0;
          const saved = savedScores[test.id];

          if (!isReady) {
            return (
              <Card
                key={test.id}
                className="h-full border-dashed border-border bg-card/50 opacity-75 overflow-hidden flex flex-col justify-between"
              >
                <div className="h-1.5 bg-muted" />
                <CardHeader className="space-y-2 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[11px]">
                      Tez kunda
                    </Badge>
                  </div>
                  <CardTitle className="text-lg text-muted-foreground">
                    {test.title}
                  </CardTitle>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {test.topic}
                  </p>
                </CardHeader>
                <CardContent className="pt-0">
                  <Badge variant="outline">Savollar qo&apos;shiladi</Badge>
                </CardContent>
              </Card>
            );
          }

          return (
            <Link
              key={test.id}
              href={`${basePath}/${gradeSlug}/${test.id}`}
              className="group"
            >
              <Card className="h-full border-border hover:border-primary/50 hover:shadow-qf transition-all overflow-hidden flex flex-col justify-between">
                <div className="h-1.5" style={{ backgroundColor: "#10B981" }} />
                <CardHeader className="space-y-2 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary" className="text-[11px]">
                      {test.topic}
                    </Badge>
                    {saved ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    ) : (
                      <PlayCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                  </div>
                  <CardTitle className="flex items-center justify-between text-lg">
                    <span>{test.title}</span>
                    <ArrowRight className="h-4 w-4 text-emerald-600 dark:text-emerald-400 transition-transform group-hover:translate-x-1" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0 flex flex-wrap gap-2">
                  <Badge variant="outline">{test.questions.length} savol</Badge>
                  {saved ? (
                    <Badge variant="outline" className="text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                      {saved.correct}/{saved.total} ({saved.percentage}%)
                    </Badge>
                  ) : (
                    <Badge variant="outline">15s–30s taymer</Badge>
                  )}
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

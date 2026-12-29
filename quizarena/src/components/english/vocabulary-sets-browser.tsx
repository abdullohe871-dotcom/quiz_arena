"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Layers, Search, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import type { VocabularySetMeta } from "@/lib/english/vocabulary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type CefrFilter = "ALL" | "A2" | "B1" | "B2" | "C1";

export function VocabularySetsBrowser({
  sets,
  learnedBySlug,
  totalWords,
}: {
  sets: VocabularySetMeta[];
  learnedBySlug: Record<string, number>;
  totalWords: number;
}) {
  const { locale, t } = useI18n();
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState<CefrFilter>("ALL");

  const totalLearned = useMemo(
    () => Object.values(learnedBySlug).reduce((a, b) => a + b, 0),
    [learnedBySlug]
  );

  const filteredSets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sets.filter((s) => {
      if (levelFilter !== "ALL" && !s.cefr_range.includes(levelFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        s.title_en.toLowerCase().includes(q) ||
        s.title_uz.toLowerCase().includes(q) ||
        (s.title_ru || "").toLowerCase().includes(q) ||
        s.slug.toLowerCase().includes(q) ||
        s.cefr_range.toLowerCase().includes(q)
      );
    });
  }, [sets, search, levelFilter]);

  const levels: { id: CefrFilter; label: string }[] = [
    { id: "ALL", label: t.vocabulary.all },
    { id: "A2", label: "A2" },
    { id: "B1", label: "B1" },
    { id: "B2", label: "B2" },
    { id: "C1", label: "C1" },
  ];

  return (
    <div className="space-y-6 qf-reveal-in">
      <div className="space-y-3">
        <Link
          href="/subjects/english"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.vocabulary.backToEnglish}
        </Link>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-qf-deep text-white p-6 shadow-qf border border-blue-500/20">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-200">
              <Layers className="h-4 w-4" />
              {sets.length} Sets • {totalWords.toLocaleString()} Unique Words • A2–C1
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {t.vocabulary.title}
            </h1>
            <p className="text-sm text-slate-200 max-w-2xl">{t.vocabulary.subtitle}</p>
          </div>
          <div className="rounded-xl bg-white/10 border border-white/15 px-5 py-3 text-center shrink-0">
            <p className="text-xs text-blue-200">{t.vocabulary.learned}</p>
            <p className="text-2xl font-bold tabular-nums">
              {totalLearned.toLocaleString()} / {totalWords.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Search & Level Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-2xl border border-border bg-card p-3.5 shadow-qf-card">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              locale === "ru"
                ? "Поиск темы или категории..."
                : locale === "en"
                ? "Search topic or category..."
                : "Mavzu yoki kategoriya qidirish..."
            }
            className="pl-10 pr-9 rounded-xl"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {levels.map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => setLevelFilter(lvl.id)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-all",
                levelFilter === lvl.id
                  ? "bg-primary text-primary-foreground border-transparent shadow-sm"
                  : "bg-secondary/60 text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
              )}
            >
              {lvl.label}
            </button>
          ))}
        </div>
      </div>

      {filteredSets.length === 0 ? (
        <Card className="border-dashed border-input bg-secondary/35">
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            {t.vocabulary.emptyFilter}
          </CardContent>
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSets.map((s) => {
            const learnedCount = learnedBySlug[s.slug] ?? 0;
            const pct = Math.round((learnedCount / Math.max(1, s.word_count)) * 100);
            const title =
              locale === "ru"
                ? s.title_ru || s.title_en
                : locale === "en"
                ? s.title_en
                : s.title_uz;

            return (
              <Link key={s.slug} href={`/subjects/english/vocabulary/${s.slug}`} className="group">
                <Card className="h-full border-border hover:border-primary/50 hover:-translate-y-0.5 hover:shadow-qf transition-all overflow-hidden">
                  <div className="h-1 bg-qf-primary opacity-80 group-hover:opacity-100 transition-opacity" />
                  <CardHeader className="pb-3 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-primary">
                        {t.vocabulary.setPrefix} {String(s.set_number).padStart(2, "0")}
                      </span>
                      <Badge variant="secondary">{s.cefr_range}</Badge>
                    </div>
                    <CardTitle className="text-base leading-snug group-hover:text-primary transition-colors">
                      {title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0 space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {s.word_count} {t.vocabulary.wordsCount}
                      </span>
                      <span className="font-semibold text-foreground tabular-nums">
                        {learnedCount}/{s.word_count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full bg-qf-primary rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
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

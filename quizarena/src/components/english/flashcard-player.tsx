"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Star,
  AlertCircle,
  Shuffle,
  Volume2,
  RotateCcw,
  Dices,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import type { VocabularySetMeta, VocabularyWordItem } from "@/lib/english/vocabulary";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type FilterMode = "all" | "unlearned" | "learned" | "favorites" | "difficult";
type CefrFilter = "ALL" | "A2" | "B1" | "B2" | "C1";

interface LocalProgressPayload {
  learned: string[];
  difficult: string[];
  favorites: string[];
}

function getStorageKey(slug: string) {
  return `quizarena_vocab_${slug}`;
}

export function FlashcardPlayer({
  setMeta,
  words,
  initialLearned = [],
  initialDifficult = [],
  initialFavorites = [],
}: {
  setMeta: VocabularySetMeta;
  words: VocabularyWordItem[];
  initialLearned?: string[];
  initialDifficult?: string[];
  initialFavorites?: string[];
}) {
  const { locale, t } = useI18n();
  const [order, setOrder] = useState<number[]>(() => words.map((_, i) => i));
  const [isShuffled, setIsShuffled] = useState(false);
  const [filter, setFilter] = useState<FilterMode>("all");
  const [levelFilter, setLevelFilter] = useState<CefrFilter>("ALL");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const [learned, setLearned] = useState<Set<string>>(() => new Set(initialLearned));
  const [difficult, setDifficult] = useState<Set<string>>(() => new Set(initialDifficult));
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set(initialFavorites));

  // Merge localStorage fallback progress on mount so progress persists even offline / pre-seed
  useEffect(() => {
    try {
      const raw = localStorage.getItem(getStorageKey(setMeta.slug));
      if (!raw) return;
      const saved = JSON.parse(raw) as Partial<LocalProgressPayload>;
      if (Array.isArray(saved.learned) && saved.learned.length > 0) {
        setLearned((prev) => new Set([...prev, ...saved.learned!]));
      }
      if (Array.isArray(saved.difficult) && saved.difficult.length > 0) {
        setDifficult((prev) => new Set([...prev, ...saved.difficult!]));
      }
      if (Array.isArray(saved.favorites) && saved.favorites.length > 0) {
        setFavorites((prev) => new Set([...prev, ...saved.favorites!]));
      }
    } catch {
      // ignore storage errors
    }
  }, [setMeta.slug]);

  const saveLocal = useCallback(
    (nextLearned: Set<string>, nextDifficult: Set<string>, nextFavorites: Set<string>) => {
      try {
        const payload: LocalProgressPayload = {
          learned: Array.from(nextLearned),
          difficult: Array.from(nextDifficult),
          favorites: Array.from(nextFavorites),
        };
        localStorage.setItem(getStorageKey(setMeta.slug), JSON.stringify(payload));
      } catch {
        // ignore storage errors
      }
    },
    [setMeta.slug]
  );

  const title =
    locale === "ru"
      ? setMeta.title_ru || setMeta.title_en
      : locale === "en"
      ? setMeta.title_en
      : setMeta.title_uz;

  const availableLevels = useMemo(() => {
    const present = new Set(words.map((w) => w.cefr_level));
    return (["A2", "B1", "B2", "C1"] as const).filter((lvl) => present.has(lvl));
  }, [words]);

  const filteredWords = useMemo(() => {
    const ordered = order.map((idx) => words[idx]).filter(Boolean);
    return ordered.filter((w) => {
      if (levelFilter !== "ALL" && w.cefr_level !== levelFilter) return false;
      if (filter === "learned") return learned.has(w.word);
      if (filter === "unlearned") return !learned.has(w.word);
      if (filter === "favorites") return favorites.has(w.word);
      if (filter === "difficult") return difficult.has(w.word);
      return true;
    });
  }, [order, words, levelFilter, filter, learned, favorites, difficult]);

  const safeIdx = Math.min(currentIdx, Math.max(0, filteredWords.length - 1));
  const activeWord = filteredWords[safeIdx];

  const persistAction = useCallback(
    async (word: string, action: "learned" | "difficult" | "favorite", value: boolean) => {
      try {
        await fetch("/api/vocabulary/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ setSlug: setMeta.slug, word, action, value }),
        });
      } catch {
        // Local storage already persisted state
      }
    },
    [setMeta.slug]
  );

  const toggleLearned = () => {
    if (!activeWord) return;
    const nextVal = !learned.has(activeWord.word);
    const next = new Set(learned);
    if (nextVal) next.add(activeWord.word);
    else next.delete(activeWord.word);
    setLearned(next);
    saveLocal(next, difficult, favorites);
    void persistAction(activeWord.word, "learned", nextVal);
  };

  const toggleFavorite = () => {
    if (!activeWord) return;
    const nextVal = !favorites.has(activeWord.word);
    const next = new Set(favorites);
    if (nextVal) next.add(activeWord.word);
    else next.delete(activeWord.word);
    setFavorites(next);
    saveLocal(learned, difficult, next);
    void persistAction(activeWord.word, "favorite", nextVal);
  };

  const toggleDifficult = () => {
    if (!activeWord) return;
    const nextVal = !difficult.has(activeWord.word);
    const next = new Set(difficult);
    if (nextVal) next.add(activeWord.word);
    else next.delete(activeWord.word);
    setDifficult(next);
    saveLocal(learned, next, favorites);
    void persistAction(activeWord.word, "difficult", nextVal);
  };

  const handleShuffle = () => {
    if (isShuffled) {
      setOrder(words.map((_, i) => i));
      setIsShuffled(false);
    } else {
      const copy = words.map((_, i) => i);
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      setOrder(copy);
      setIsShuffled(true);
    }
    setCurrentIdx(0);
    setFlipped(false);
  };

  const goRandom = () => {
    if (filteredWords.length <= 1) return;
    let next = safeIdx;
    while (next === safeIdx) {
      next = Math.floor(Math.random() * filteredWords.length);
    }
    setFlipped(false);
    setCurrentIdx(next);
  };

  const goNext = useCallback(() => {
    if (filteredWords.length === 0) return;
    setFlipped(false);
    setCurrentIdx((prev) => (prev + 1 < filteredWords.length ? prev + 1 : 0));
  }, [filteredWords.length]);

  const goPrev = useCallback(() => {
    if (filteredWords.length === 0) return;
    setFlipped(false);
    setCurrentIdx((prev) => (prev - 1 >= 0 ? prev - 1 : filteredWords.length - 1));
  }, [filteredWords.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  const speakWord = (text: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  };

  const learnedPct = Math.round((learned.size / Math.max(1, words.length)) * 100);
  const progressPct =
    filteredWords.length > 0 ? Math.round(((safeIdx + 1) / filteredWords.length) * 100) : 0;

  const filters: { id: FilterMode; label: string; count: number }[] = [
    { id: "all", label: t.vocabulary.all, count: words.length },
    { id: "unlearned", label: t.vocabulary.unlearned, count: words.length - learned.size },
    { id: "learned", label: t.vocabulary.learned, count: learned.size },
    { id: "favorites", label: t.vocabulary.favorites, count: favorites.size },
    { id: "difficult", label: t.vocabulary.difficult, count: difficult.size },
  ];

  const randomLabel =
    locale === "ru" ? "Случайная" : locale === "en" ? "Random" : "Tasodifiy";

  return (
    <div className="max-w-3xl mx-auto space-y-6 qf-reveal-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <Link
            href="/subjects/english/vocabulary"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.vocabulary.backToSets}
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              {t.vocabulary.setPrefix} {String(setMeta.set_number).padStart(2, "0")} — {title}
            </h1>
            <Badge variant="pro">{setMeta.cefr_range}</Badge>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={goRandom} disabled={filteredWords.length <= 1}>
            <Dices className="h-4 w-4" />
            {randomLabel}
          </Button>
          <Button variant="outline" size="sm" onClick={handleShuffle}>
            {isShuffled ? <RotateCcw className="h-4 w-4" /> : <Shuffle className="h-4 w-4" />}
            {isShuffled ? t.vocabulary.resetOrder : t.vocabulary.shuffle}
          </Button>
        </div>
      </div>

      {/* Overall learned progress bar */}
      <Card>
        <CardContent className="p-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span>
              {t.vocabulary.learned}: {learned.size} / {words.length}
            </span>
            <span className="text-primary font-bold tabular-nums">{learnedPct}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
            <div
              className="h-full bg-qf-primary rounded-full transition-all duration-500"
              style={{ width: `${learnedPct}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Filter pills + optional CEFR level filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                setFilter(f.id);
                setCurrentIdx(0);
                setFlipped(false);
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium border transition-all capitalize",
                filter === f.id
                  ? "bg-qf-primary text-white border-transparent shadow-qf"
                  : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              )}
            >
              <span>{f.label}</span>
              <span className={cn("opacity-85 tabular-nums", filter === f.id ? "text-white" : "text-primary")}>
                {f.count}
              </span>
            </button>
          ))}
        </div>

        {availableLevels.length > 1 && (
          <div className="flex items-center gap-1.5 shrink-0">
            {(["ALL", ...availableLevels] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setLevelFilter(lvl);
                  setCurrentIdx(0);
                  setFlipped(false);
                }}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-xs font-semibold border transition-colors",
                  levelFilter === lvl
                    ? "bg-primary/15 text-primary border-primary/40"
                    : "bg-card text-muted-foreground border-border hover:text-foreground"
                )}
              >
                {lvl === "ALL" ? t.vocabulary.all : lvl}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Card Area */}
      {!activeWord ? (
        <Card>
          <CardContent className="py-16 text-center text-sm text-muted-foreground">
            {t.vocabulary.emptyFilter}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm font-medium text-muted-foreground px-1">
            <span className="tabular-nums">
              {safeIdx + 1} / {filteredWords.length}
            </span>
            <div className="w-40 sm:w-56 h-1.5 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* 3D Flip Card */}
          <div
            className="qf-perspective"
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            aria-label={flipped ? "Show word front" : "Show word translation and example"}
          >
            <div className={cn("qf-flip-card", flipped && "is-flipped")}>
              {/* Front */}
              <div className="qf-flip-face rounded-2xl border border-border bg-card shadow-qf-card p-6 sm:p-8 flex flex-col justify-between min-h-[360px]">
                <div className="flex items-center justify-between">
                  <Badge variant="pro">{activeWord.cefr_level}</Badge>
                  <button
                    type="button"
                    onClick={(e) => speakWord(activeWord.word, e)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-qf-soft px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-white transition-colors"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    {t.vocabulary.listen}
                  </button>
                </div>

                <div className="text-center my-auto py-8">
                  <p className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground break-words">
                    {activeWord.word}
                  </p>
                </div>

                <p className="text-center text-xs text-muted-foreground">
                  {t.vocabulary.flipHint}
                </p>
              </div>

              {/* Back */}
              <div className="qf-flip-face qf-flip-back rounded-2xl bg-qf-deep text-white shadow-qf p-6 sm:p-8 flex flex-col justify-between min-h-[360px] border border-blue-500/25">
                <div className="flex items-center justify-between">
                  <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
                    {activeWord.cefr_level}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => speakWord(activeWord.example_en, e)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/25 transition-colors"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    {t.vocabulary.listen}
                  </button>
                </div>

                <div className="space-y-3.5 my-auto py-4">
                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-blue-200 uppercase tracking-wider">
                      {activeWord.word}
                    </p>
                    <p className="text-2xl sm:text-4xl font-bold mt-1">
                      {activeWord.translation_uz}
                    </p>
                  </div>

                  <div className="rounded-xl bg-white/10 p-3.5 sm:p-4 space-y-1">
                    <p className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">
                      {t.vocabulary.definition}
                    </p>
                    <p className="text-sm leading-relaxed text-white">{activeWord.definition_en}</p>
                  </div>

                  <div className="rounded-xl bg-white/10 p-3.5 sm:p-4 space-y-1">
                    <p className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">
                      {t.vocabulary.example}
                    </p>
                    <p className="text-sm font-medium text-white">{activeWord.example_en}</p>
                    <p className="text-xs text-blue-200">{activeWord.example_uz}</p>
                  </div>
                </div>

                <p className="text-center text-xs text-blue-200">
                  {t.vocabulary.flipHint}
                </p>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap gap-2">
              <Button
                variant={learned.has(activeWord.word) ? "default" : "outline"}
                size="sm"
                onClick={toggleLearned}
              >
                <CheckCircle2 className="h-4 w-4" />
                {learned.has(activeWord.word) ? t.vocabulary.learnedDone : t.vocabulary.markLearned}
              </Button>
              <Button
                variant={favorites.has(activeWord.word) ? "default" : "outline"}
                size="sm"
                onClick={toggleFavorite}
              >
                <Star className={cn("h-4 w-4", favorites.has(activeWord.word) && "fill-current")} />
                {t.vocabulary.favorite}
              </Button>
              <Button
                variant={difficult.has(activeWord.word) ? "destructive" : "outline"}
                size="sm"
                onClick={toggleDifficult}
              >
                <AlertCircle className="h-4 w-4" />
                {t.vocabulary.markDifficult}
              </Button>
            </div>

            <div className="flex items-center justify-end gap-2">
              <Button variant="outline" size="sm" onClick={goPrev}>
                <ChevronLeft className="h-4 w-4" />
                {t.vocabulary.previous}
              </Button>
              <Button size="sm" onClick={goNext}>
                {t.vocabulary.next}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

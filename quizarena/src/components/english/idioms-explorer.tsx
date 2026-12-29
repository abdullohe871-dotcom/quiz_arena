"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Heart,
  Search,
  Shuffle,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { IdiomItem } from "@/lib/english/idioms";

type CefrLevel = IdiomItem["cefr_level"];
type SortMode = "order" | "az" | "za";
type TabMode = "all" | "favorites" | "learned";

const LEVEL_META: Record<
  CefrLevel,
  {
    code: CefrLevel;
    label: string;
    subtitle: string;
    description: string;
    badgeClass: string;
    gradientBar: string;
    iconBg: string;
    borderHover: string;
  }
> = {
  A2: {
    code: "A2",
    label: "Elementary",
    subtitle: "A2 — Elementary",
    description: "Kundalik suhbatlarda eng ko'p uchraydigan sodda va foydali iboralar.",
    badgeClass: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    gradientBar: "from-emerald-500 to-teal-500",
    iconBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
    borderHover: "hover:border-emerald-500/50",
  },
  B1: {
    code: "B1",
    label: "Intermediate",
    subtitle: "B1 — Intermediate",
    description: "O'qish, ish va kundalik muloqot uchun o'rta darajadagi mashhur iboralar.",
    badgeClass: "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/30",
    gradientBar: "from-sky-500 to-blue-600",
    iconBg: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
    borderHover: "hover:border-sky-500/50",
  },
  B2: {
    code: "B2",
    label: "Upper-Intermediate",
    subtitle: "B2 — Upper-Intermediate",
    description: "Erkin nutq, biznes va maqolalarda ishlatiladigan boy obrazli iboralar.",
    badgeClass: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30",
    gradientBar: "from-amber-500 to-orange-500",
    iconBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
    borderHover: "hover:border-amber-500/50",
  },
  C1: {
    code: "C1",
    label: "Advanced",
    subtitle: "C1 — Advanced",
    description: "Yuqori darajadagi adabiy, akademik va tabiiy inglizcha iboralar.",
    badgeClass: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30",
    gradientBar: "from-blue-600 to-slate-700",
    iconBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    borderHover: "hover:border-blue-500/50",
  },
};

const LEVEL_ORDER: CefrLevel[] = ["A2", "B1", "B2", "C1"];
const PAGE_SIZE = 24;

export function IdiomsExplorer({ idioms }: { idioms: IdiomItem[] }) {
  const [selectedLevel, setSelectedLevel] = useState<CefrLevel | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("order");
  const [tab, setTab] = useState<TabMode>("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [learned, setLearned] = useState<Set<string>>(new Set());
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [activeIdiom, setActiveIdiom] = useState<IdiomItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Hydrate from localStorage immediately, then sync with Supabase API
  useEffect(() => {
    try {
      const l = JSON.parse(localStorage.getItem("qf_idioms_learned") || "[]");
      const f = JSON.parse(localStorage.getItem("qf_idioms_favorites") || "[]");
      if (Array.isArray(l)) setLearned(new Set(l));
      if (Array.isArray(f)) setFavorites(new Set(f));
    } catch {
      // ignore local storage errors
    }

    fetch("/api/idioms/progress")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        if (Array.isArray(data.learned) && data.learned.length > 0) {
          setLearned((prev) => new Set([...prev, ...data.learned]));
        }
        if (Array.isArray(data.favorites) && data.favorites.length > 0) {
          setFavorites((prev) => new Set([...prev, ...data.favorites]));
        }
      })
      .catch(() => {});
  }, []);

  // Lock body scroll & listen for Escape when modal is open
  useEffect(() => {
    if (!activeIdiom) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdiom(null);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIdiom]);

  const persistLocal = (nextLearned: Set<string>, nextFavs: Set<string>) => {
    try {
      localStorage.setItem("qf_idioms_learned", JSON.stringify([...nextLearned]));
      localStorage.setItem("qf_idioms_favorites", JSON.stringify([...nextFavs]));
    } catch {
      // ignore
    }
  };

  const toggleLearned = (slug: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const next = new Set(learned);
    const val = !next.has(slug);
    if (val) next.add(slug);
    else next.delete(slug);
    setLearned(next);
    persistLocal(next, favorites);
    fetch("/api/idioms/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, action: "learned", value: val }),
    }).catch(() => {});
  };

  const toggleFavorite = (slug: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const next = new Set(favorites);
    const val = !next.has(slug);
    if (val) next.add(slug);
    else next.delete(slug);
    setFavorites(next);
    persistLocal(learned, next);
    fetch("/api/idioms/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, action: "favorite", value: val }),
    }).catch(() => {});
  };

  const speak = (text: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  };

  const levelStats = useMemo(() => {
    const map: Record<CefrLevel, { total: number; learnedCount: number; favCount: number }> = {
      A2: { total: 0, learnedCount: 0, favCount: 0 },
      B1: { total: 0, learnedCount: 0, favCount: 0 },
      B2: { total: 0, learnedCount: 0, favCount: 0 },
      C1: { total: 0, learnedCount: 0, favCount: 0 },
    };
    for (const item of idioms) {
      map[item.cefr_level].total++;
      if (learned.has(item.slug)) map[item.cefr_level].learnedCount++;
      if (favorites.has(item.slug)) map[item.cefr_level].favCount++;
    }
    return map;
  }, [idioms, learned, favorites]);

  const levelIdioms = useMemo(() => {
    if (!selectedLevel) return [];
    return idioms.filter((i) => i.cefr_level === selectedLevel);
  }, [idioms, selectedLevel]);

  const filtered = useMemo(() => {
    if (!selectedLevel) return [];
    const q = query.trim().toLowerCase();
    const list = levelIdioms.filter((item) => {
      if (tab === "favorites" && !favorites.has(item.slug)) return false;
      if (tab === "learned" && !learned.has(item.slug)) return false;
      if (!q) return true;
      return (
        item.idiom.toLowerCase().includes(q) ||
        item.meaning_en.toLowerCase().includes(q) ||
        item.meaning_uz.toLowerCase().includes(q) ||
        item.example_en.toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    if (sort === "az") sorted.sort((a, b) => a.idiom.localeCompare(b.idiom));
    else if (sort === "za") sorted.sort((a, b) => b.idiom.localeCompare(a.idiom));
    return sorted;
  }, [selectedLevel, levelIdioms, query, tab, sort, favorites, learned]);

  const displayed = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);

  const openLevel = (lvl: CefrLevel) => {
    setSelectedLevel(lvl);
    setQuery("");
    setTab("all");
    setSort("order");
    setVisibleCount(PAGE_SIZE);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openRandom = () => {
    const pool = selectedLevel ? (filtered.length > 0 ? filtered : levelIdioms) : idioms;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) setActiveIdiom(pick);
  };

  const totalProgressPct =
    idioms.length > 0 ? Math.round((learned.size / idioms.length) * 100) : 0;

  // Viewport-centered modal rendered directly into document.body via portal
  const modalNode =
    mounted && activeIdiom
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="idiom-modal-title"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6 animate-[fadeIn_160ms_ease-out]"
            onClick={() => setActiveIdiom(null)}
          >
            <style>{`
              @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
              @keyframes modalPop { from { opacity: 0; transform: scale(0.95) translateY(8px); } to { opacity: 1; transform: scale(1) translateY(0); } }
            `}</style>
            <div
              className="w-full max-w-xl max-h-[90vh] flex flex-col rounded-2xl border border-border bg-card overflow-hidden shadow-2xl animate-[modalPop_200ms_cubic-bezier(0.16,1,0.3,1)]"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`h-2 shrink-0 bg-gradient-to-r ${LEVEL_META[activeIdiom.cefr_level].gradientBar}`}
              />
              <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
                {/* Modal Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${LEVEL_META[activeIdiom.cefr_level].badgeClass}`}
                      >
                        {LEVEL_META[activeIdiom.cefr_level].subtitle}
                      </span>
                    </div>
                    <h2
                      id="idiom-modal-title"
                      className="text-2xl sm:text-3xl font-extrabold tracking-tight break-words"
                    >
                      &ldquo;{activeIdiom.idiom}&rdquo;
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveIdiom(null)}
                    aria-label="Close modal"
                    className="p-2 rounded-xl border border-border bg-muted/40 hover:bg-muted text-foreground shrink-0 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Content Sections */}
                <div className="space-y-3">
                  <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      Meaning (English)
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed">
                      {activeIdiom.meaning_en}
                    </p>
                  </div>

                  <div className="rounded-xl border border-primary/25 bg-qf-soft/45 p-4 space-y-1">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-primary">
                      O&apos;zbekcha tarjimasi va izohi
                    </div>
                    <p className="text-sm sm:text-base font-semibold leading-relaxed">
                      {activeIdiom.meaning_uz}
                    </p>
                  </div>

                  <div className="rounded-xl border border-border bg-card p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        Example sentence
                      </span>
                      <button
                        type="button"
                        onClick={() => speak(activeIdiom.example_en)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        Tinglash
                      </button>
                    </div>
                    <p className="text-sm sm:text-base italic leading-relaxed">
                      &ldquo;{activeIdiom.example_en}&rdquo;
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground pt-2 border-t border-border/60">
                      {activeIdiom.example_uz}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Button
                    variant="outline"
                    onClick={() => speak(activeIdiom.idiom)}
                    className="gap-2"
                  >
                    <Volume2 className="h-4 w-4" />
                    Talaffuz
                  </Button>
                  <Button
                    variant={favorites.has(activeIdiom.slug) ? "default" : "outline"}
                    onClick={() => toggleFavorite(activeIdiom.slug)}
                    className="gap-2"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        favorites.has(activeIdiom.slug) ? "fill-current" : ""
                      }`}
                    />
                    {favorites.has(activeIdiom.slug) ? "Sevimlilarda" : "Sevimli"}
                  </Button>
                  <Button
                    variant={learned.has(activeIdiom.slug) ? "default" : "outline"}
                    onClick={() => toggleLearned(activeIdiom.slug)}
                    className="gap-2"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {learned.has(activeIdiom.slug)
                      ? "O'rganilgan"
                      : "Mark as Learned"}
                  </Button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  // ---------- VIEW 1: DIFFICULTY LEVEL SELECTION (A2 / B1 / B2 / C1) ----------
  if (!selectedLevel) {
    return (
      <>
        <div className="space-y-6">
          <div className="space-y-3">
            <Link
              href="/subjects/english"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Ingliz tili
            </Link>

            <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-qf-card">
              <div className="h-2 bg-gradient-to-r from-emerald-500 via-blue-600 to-amber-500" />
              <div className="p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                      <Sparkles className="h-5 w-5" />
                    </span>
                    <h1 className="text-2xl font-bold tracking-tight">English Idioms</h1>
                    <Badge variant="outline">{idioms.length} ta ibora</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground max-w-2xl">
                    O&apos;zingizga mos darajani tanlang (A2, B1, B2 yoki C1) va shu darajadagi
                    iboralarni alohida o&apos;rganing.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 min-w-[260px]">
                  <div className="flex-1 rounded-xl border border-border bg-muted/40 px-4 py-2.5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
                      <span>Umumiy jarayon</span>
                      <span className="font-semibold text-foreground">
                        {learned.size} / {idioms.length} ({totalProgressPct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 via-blue-600 to-amber-500 transition-all duration-500"
                        style={{ width: `${totalProgressPct}%` }}
                      />
                    </div>
                  </div>
                  <Button onClick={openRandom} className="gap-2 shrink-0">
                    <Shuffle className="h-4 w-4" />
                    Tasodifiy
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {LEVEL_ORDER.map((lvl) => {
              const meta = LEVEL_META[lvl];
              const stat = levelStats[lvl];
              const pct = stat.total > 0 ? Math.round((stat.learnedCount / stat.total) * 100) : 0;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => openLevel(lvl)}
                  className={`group text-left rounded-2xl border border-border bg-card overflow-hidden shadow-qf-card transition-all duration-200 hover:-translate-y-1 hover:shadow-qf ${meta.borderHover}`}
                >
                  <div className={`h-2 bg-gradient-to-r ${meta.gradientBar}`} />
                  <div className="p-6 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`h-14 w-14 rounded-2xl flex items-center justify-center text-xl font-extrabold ${meta.iconBg}`}
                      >
                        {meta.code}
                      </div>
                      <Badge variant="secondary" className="text-xs font-semibold">
                        {stat.total} ta ibora
                      </Badge>
                    </div>

                    <div className="space-y-1">
                      <h2 className="flex items-center justify-between text-xl font-bold tracking-tight">
                        <span>{meta.subtitle}</span>
                        <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                      </h2>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {meta.description}
                      </p>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>
                          O&apos;rganilgan: <strong className="text-foreground">{stat.learnedCount}</strong> / {stat.total}
                        </span>
                        <span className="font-semibold text-foreground">{pct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div
                          className={`h-full bg-gradient-to-r ${meta.gradientBar} transition-all duration-500`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        {modalNode}
      </>
    );
  }

  // ---------- VIEW 2: SELECTED DIFFICULTY LEVEL IDIOM LIST ----------
  const meta = LEVEL_META[selectedLevel];
  const stat = levelStats[selectedLevel];
  const levelPct = stat.total > 0 ? Math.round((stat.learnedCount / stat.total) * 100) : 0;

  return (
    <>
      <div className="space-y-6">
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setSelectedLevel(null)}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Darajalar (A2 / B1 / B2 / C1)
          </button>

          <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-qf-card">
            <div className={`h-2 bg-gradient-to-r ${meta.gradientBar}`} />
            <div className="p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${meta.badgeClass}`}
                  >
                    {meta.code}
                  </span>
                  <h1 className="text-2xl font-bold tracking-tight">{meta.subtitle}</h1>
                  <Badge variant="outline">{stat.total} ta ibora</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{meta.description}</p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 min-w-[260px]">
                <div className="flex-1 rounded-xl border border-border bg-muted/40 px-4 py-2.5">
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-1.5">
                    <span>{meta.code} jarayoni</span>
                    <span className="font-semibold text-foreground">
                      {stat.learnedCount} / {stat.total} ({levelPct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${meta.gradientBar} transition-all duration-500`}
                      style={{ width: `${levelPct}%` }}
                    />
                  </div>
                </div>
                <Button onClick={openRandom} className="gap-2 shrink-0">
                  <Shuffle className="h-4 w-4" />
                  Tasodifiy
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Search & Filters within Selected Level */}
        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  placeholder={`${meta.code} iboralari ichidan qidiring...`}
                  className="pl-9"
                />
              </div>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortMode)}
                className="h-10 rounded-xl border border-input bg-background px-3 text-sm"
                aria-label="Sort idioms"
              >
                <option value="order">Tartib bo&apos;yicha</option>
                <option value="az">Alifbo (A → Z)</option>
                <option value="za">Alifbo (Z → A)</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: `Barchasi (${stat.total})` },
                  { id: "favorites", label: `Sevimlilar (${stat.favCount})` },
                  { id: "learned", label: `O'rganilgan (${stat.learnedCount})` },
                ] as { id: TabMode; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTab(item.id);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    tab === item.id
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Idiom Cards Grid */}
        {displayed.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-sm text-muted-foreground">
              Bu bo&apos;limda hech qanday ibora topilmadi.
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayed.map((item) => {
                const isFav = favorites.has(item.slug);
                const isDone = learned.has(item.slug);
                return (
                  <div
                    key={item.slug}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveIdiom(item)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveIdiom(item);
                      }
                    }}
                    className={`group flex flex-col justify-between rounded-2xl border bg-card overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-qf ${
                      isDone
                        ? "border-emerald-500/40"
                        : "border-border hover:border-primary/40"
                    }`}
                  >
                    <div className={`h-1.5 bg-gradient-to-r ${meta.gradientBar}`} />
                    <div className="p-5 flex-1 flex flex-col gap-3">
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${meta.badgeClass}`}
                        >
                          {item.cefr_level}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={(e) => speak(item.idiom, e)}
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-muted transition-colors"
                            aria-label="Pronounce idiom"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => toggleFavorite(item.slug, e)}
                            className={`p-1.5 rounded-lg transition-colors ${
                              isFav
                                ? "text-rose-500 bg-rose-500/10"
                                : "text-muted-foreground hover:text-rose-500 hover:bg-muted"
                            }`}
                            aria-label="Toggle favorite"
                          >
                            <Heart className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} />
                          </button>
                          {isDone && (
                            <span
                              className="p-1.5 rounded-lg text-emerald-600 dark:text-emerald-400 bg-emerald-500/10"
                              title="O'rganilgan"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                            </span>
                          )}
                        </div>
                      </div>

                      <h3 className="text-lg font-bold tracking-tight group-hover:text-primary transition-colors">
                        {item.idiom}
                      </h3>

                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {item.meaning_en}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {visibleCount < filtered.length && (
              <div className="flex justify-center pt-2">
                <Button
                  variant="outline"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                >
                  Yana yuklash ({filtered.length - visibleCount} ta qoldi)
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      {modalNode}
    </>
  );
}

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCw, ChevronLeft, ChevronRight, Volume2 } from "lucide-react";
import { ALL_RUSSIAN_VOCAB, type VocabFlashcard } from "@/lib/curriculum/data/russian-vocab-batches";

type LevelFilter = "ALL" | VocabFlashcard["level"];

export default function RussianVocabPage() {
  const [level, setLevel] = useState<LevelFilter>("ALL");
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const cards = useMemo(() => {
    if (level === "ALL") return ALL_RUSSIAN_VOCAB;
    return ALL_RUSSIAN_VOCAB.filter((card) => card.level === level);
  }, [level]);

  const current = cards[index];

  const handleLevelChange = (nextLevel: LevelFilter) => {
    setLevel(nextLevel);
    setIndex(0);
    setIsFlipped(false);
  };

  const handlePrev = () => {
    if (!cards.length) return;
    setIsFlipped(false);
    setIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleNext = () => {
    if (!cards.length) return;
    setIsFlipped(false);
    setIndex((prev) => (prev + 1) % cards.length);
  };

  const handleSpeak = (text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ru-RU";
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-6 qf-reveal-in">
      <div className="space-y-3">
        <Link
          href="/subjects/russian"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Rus tili bo&apos;limiga qaytish
        </Link>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold tracking-tight">Словарный запас</h1>
            <p className="text-sm text-muted-foreground">
              A1–B2 darajadagi eng zarur urg&apos;uli so&apos;zlar va fleshkartalar.
            </p>
          </div>
          <span className="text-sm font-medium text-muted-foreground">
            {cards.length ? `${index + 1} / ${cards.length}` : "0 / 0"}
          </span>
        </div>

        {/* Daraja filtrlari */}
        <div className="flex flex-wrap gap-2">
          {(["ALL", "A1", "A2", "B1", "B2"] as const).map((item) => {
            const active = level === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => handleLevelChange(item)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                }`}
              >
                {item === "ALL" ? "Barchasi" : item}
              </button>
            );
          })}
        </div>
      </div>

      {!current ? (
        <div className="rounded-2xl border p-8 text-center text-sm text-muted-foreground">
          Bu darajada so&apos;z topilmadi.
        </div>
      ) : (
        <div className="mx-auto max-w-2xl space-y-4">
          {/* Flashcard */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setIsFlipped((prev) => !prev)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setIsFlipped((prev) => !prev);
              }
            }}
            className="min-h-[280px] cursor-pointer rounded-2xl border bg-card p-6 shadow-sm transition hover:border-foreground/30 sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between gap-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-muted px-2.5 py-1 font-medium text-foreground">
                  {current.level}
                </span>
                <span>{current.topic}</span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSpeak(current.wordRu);
                }}
                className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-foreground hover:bg-muted"
                aria-label="Talaffuzni eshitish"
              >
                <Volume2 className="h-3.5 w-3.5" />
                Ovoz
              </button>
            </div>

            {!isFlipped ? (
              <div className="flex min-h-[160px] flex-col items-center justify-center space-y-2 text-center">
                <div className="text-4xl font-bold tracking-tight sm:text-5xl">
                  {current.stressRu}
                </div>
                <div className="text-xs text-muted-foreground">
                  Asl yozuv: {current.wordRu}
                </div>
                <div className="pt-2 text-sm text-muted-foreground">
                  Tarjima va misolni ko&apos;rish uchun kartani bosing
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    O&apos;zbekcha
                  </div>
                  <div className="text-2xl font-bold text-foreground">
                    {current.translationUz}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    EN: {current.translationEn}
                  </div>
                </div>

                <div className="border-t pt-4 space-y-1.5">
                  <div className="text-base font-medium text-foreground">
                    {current.exampleRu}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {current.exampleUz}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Boshqaruv tugmalari */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-medium hover:bg-muted"
            >
              <ChevronLeft className="h-4 w-4" />
              Oldingi
            </button>

            <button
              type="button"
              onClick={() => setIsFlipped((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-medium hover:bg-muted"
            >
              <RotateCw className="h-4 w-4" />
              {isFlipped ? "Old tomoni" : "Aylantirish"}
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-medium hover:bg-muted"
            >
              Keyingi
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
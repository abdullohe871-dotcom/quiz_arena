"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { VocabFlashcard } from "@/lib/curriculum/types";

export function RussianVocabClient({ cards }: { cards: VocabFlashcard[] }) {
  const [level, setLevel] = useState<"ALL" | "A1" | "A2" | "B1" | "B2">("ALL");
  const [query, setQuery] = useState("");
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((c) => {
      const okLevel = level === "ALL" || c.level === level;
      const okQuery =
        !q ||
        c.wordRu.toLowerCase().includes(q) ||
        c.translationUz.toLowerCase().includes(q);
      return okLevel && okQuery;
    });
  }, [cards, level, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 justify-between">
        <div className="flex flex-wrap gap-2">
          {(["ALL", "A1", "A2", "B1", "B2"] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevel(lvl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                level === lvl
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border hover:bg-muted"
              }`}
            >
              {lvl === "ALL" ? `Barchasi (${cards.length})` : lvl}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="So'z qidirish..."
          className="rounded-lg border border-border bg-background px-3 py-1.5 text-sm outline-none focus:border-primary"
        />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((item) => {
          const isOpen = !!flipped[item.id];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                setFlipped((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
              }
              className="text-left"
            >
              <Card className="h-full hover:border-primary/50 transition-colors">
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-lg">{item.stressRu}</span>
                    <Badge variant="outline">{item.level}</Badge>
                  </div>
                  {isOpen ? (
                    <>
                      <p className="text-sm font-semibold text-primary">
                        {item.translationUz}
                        {item.translationEn ? ` (${item.translationEn})` : ""}
                      </p>
                      <p className="text-xs text-muted-foreground">{item.exampleRu}</p>
                      <p className="text-xs text-muted-foreground">{item.exampleUz}</p>
                    </>
                  ) : (
                    <p className="text-xs text-muted-foreground">
                      Tarjimani ko&apos;rish uchun bosing
                    </p>
                  )}
                </CardContent>
              </Card>
            </button>
          );
        })}
      </div>
    </div>
  );
}
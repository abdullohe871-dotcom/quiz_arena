import Link from "next/link";
import { ArrowLeft, Layers } from "lucide-react";
import { RUSSIAN_VOCAB_STARTER_80 } from "@/lib/curriculum/data/russian-vocab-batches";
import { RussianVocabClient } from "@/components/russian/russian-vocab-client";

export default function RussianVocabPage() {
  return (
    <div className="space-y-6 qf-reveal-in">
      <div className="space-y-3">
        <Link
          href="/subjects/russian"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Rus tili bo'limiga qaytish
        </Link>
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Словарный запас</h1>
          <p className="text-sm text-muted-foreground">
            A1–B2 darajadagi eng zarur urg'uli so'zlar va fleshkartalar.
          </p>
        </div>
      </div>

      <RussianVocabClient cards={RUSSIAN_VOCAB_STARTER_80} />
    </div>
  );
}
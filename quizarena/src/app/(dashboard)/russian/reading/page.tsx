import Link from "next/link";
import { ArrowLeft, BookOpen, FileText } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RUSSIAN_READING_LIBRARY } from "@/lib/curriculum/data/russian-reading-library";

export default function RussianReadingPage() {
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
          <h1 className="text-2xl font-bold tracking-tight">Понимание текста</h1>
          <p className="text-sm text-muted-foreground">
            A1–C2 darajasidagi matnlar, o'zbekcha tarjimalari va nazorat savollari.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {RUSSIAN_READING_LIBRARY.map((passage) => (
          <details
            key={passage.id}
            className="group rounded-xl border border-border bg-card p-5"
          >
            <summary className="cursor-pointer font-medium flex items-center justify-between gap-2 text-base">
              <span className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-emerald-500" />
                <span>{passage.titleRu}</span>
              </span>
              <Badge variant="secondary">{passage.level}</Badge>
            </summary>

            <div className="mt-4 space-y-4 pt-4 border-t border-border text-sm">
              <div className="grid lg:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Asl matn
                  </p>
                  <p className="whitespace-pre-line leading-relaxed text-muted-foreground/90">
                    {passage.textRu}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    O'zbekcha tarjimasi
                  </p>
                  <p className="whitespace-pre-line leading-relaxed">
                    {passage.translationUz}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-muted/60 p-4 space-y-1.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Yangi so'zlar:
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {passage.vocabulary.map((vocab, i) => (
                    <Badge key={i} variant="outline" className="text-xs font-normal">
                      <strong>{vocab.wordRu}</strong> — {vocab.translationUz}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-4 space-y-3">
                <p className="font-semibold flex items-center gap-2 text-sm text-primary">
                  <BookOpen className="h-4 w-4" />
                  Mavzu bo'yicha test savollari
                </p>
                <div className="space-y-3">
                  {passage.questions.map((q, qIndex) => (
                    <div key={q.id} className="rounded-lg border border-border/70 p-3 space-y-1.5">
                      <p className="font-medium text-xs">
                        {qIndex + 1}. {q.question}
                      </p>
                      <ul className="grid sm:grid-cols-2 gap-1 text-xs text-muted-foreground">
                        {q.options.map((opt, oi) => (
                          <li
                            key={oi}
                            className={oi === q.correctIndex ? "font-semibold text-emerald-600 dark:text-emerald-400" : ""}
                          >
                            {String.fromCharCode(65 + oi)}) {opt}
                          </li>
                        ))}
                      </ul>
                      <p className="text-[11px] text-muted-foreground pt-1">
                        👉 {q.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
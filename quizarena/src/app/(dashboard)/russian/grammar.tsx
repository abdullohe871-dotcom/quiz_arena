import Link from "next/link";
import { ArrowLeft, GraduationCap, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { RUSSIAN_GRAMMAR_LESSONS } from "@/lib/curriculum/data/russian-grammar";

export default function RussianGrammarPage() {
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
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Русская грамматика</h1>
          <p className="text-sm text-muted-foreground">
            So&apos;z turkumlari (A) va 6 ta kelishik (C) tizimi bo&apos;yicha 16 ta mukammal dars.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {RUSSIAN_GRAMMAR_LESSONS.map((lesson) => (
          <details
            key={lesson.id}
            className="group rounded-xl border border-border bg-card p-4 transition-colors hover:border-border/80"
          >
            <summary className="cursor-pointer font-medium flex items-center justify-between gap-2 text-base">
              <span className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-primary shrink-0" />
                <span>
                  {lesson.titleRu}{" "}
                  <span className="text-muted-foreground font-normal text-sm">
                    — {lesson.titleUz}
                  </span>
                </span>
              </span>
              <Badge variant="secondary" className="shrink-0">
                Guruh {lesson.groupCode}
              </Badge>
            </summary>

            <div className="mt-4 space-y-3 text-sm border-t border-border pt-4">
              <p className="font-semibold text-primary">{lesson.explanationUz}</p>
              <p className="text-muted-foreground">{lesson.explanationRu}</p>

              <ul className="list-disc pl-5 space-y-1.5 pt-2">
                {lesson.rules.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>

              <div className="rounded-lg bg-muted/60 p-4 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Misollar:
                </p>
                {lesson.examples.map((ex, i) => (
                  <p key={i} className="text-sm">
                    <strong className="font-semibold">{ex.ru}</strong> — {ex.uz}
                  </p>
                ))}
              </div>

              {lesson.quiz.length > 0 && (
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-3">
                  <p className="font-semibold flex items-center gap-1.5 text-xs uppercase tracking-wider text-primary">
                    <BookOpen className="h-4 w-4" />
                    Sinov savollari
                  </p>

                  {lesson.quiz.map((q, qi) => (
                    <div key={q.id} className="space-y-2">
                      <p className="text-sm font-medium">
                        {qi + 1}. {q.question}
                      </p>

                      <div className="grid sm:grid-cols-2 gap-2 pt-1">
                        {q.options.map((opt, oi) => (
                          <div
                            key={oi}
                            className={`rounded-lg border p-2.5 text-xs ${
                              oi === q.correctIndex
                                ? "border-emerald-500 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 font-medium"
                                : "border-border/60"
                            }`}
                          >
                            <strong className="mr-1.5">
                              {String.fromCharCode(65 + oi)})
                            </strong>
                            {opt}
                          </div>
                        ))}
                      </div>

                      <p className="text-xs text-muted-foreground pt-1">
                        <strong>Izoh:</strong> {q.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
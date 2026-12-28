import Link from "next/link";
import { Clock, ListChecks, ArrowRight } from "lucide-react";
import type { HistoryTest } from "@/types/history";

const DEFAULT_DURATION_MINUTES = 20;

interface TestGridProps {
  tests: HistoryTest[];
}

export function TestGrid({ tests }: TestGridProps) {
  if (tests.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
        Bu sinf uchun hozircha testlar qo&apos;shilmagan.
      </div>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {tests.map((test) => {
        const grade = (test.questions[0]?.id.split("-")[1] ?? "7").replace(/^g/, "");

        return (
          <Link
            key={test.id}
            href={`/subjects/history/${grade}/${test.id}`}
            className="group rounded-2xl border border-border bg-card p-5 hover:border-amber-500/60 hover:shadow-lg transition-all flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <span className="inline-block text-xs font-medium px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
                {test.topic}
              </span>
              <h3 className="text-base font-semibold text-foreground group-hover:text-amber-500 transition-colors">
                {test.title}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2">{test.description}</p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border/70 text-xs text-muted-foreground">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <ListChecks className="h-3.5 w-3.5" />
                  {test.questions.length} savol
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {DEFAULT_DURATION_MINUTES} daq
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-amber-500 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";
import type { HistoryTest } from "@/types/history";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TestGridProps {
  tests: HistoryTest[];
  grade?: number;
}

export function TestGrid({ tests, grade }: TestGridProps) {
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
        const resolvedGrade =
          grade ?? Number((test.questions[0]?.id.split("-")[1] ?? "7").replace(/^g/, ""));
        return (
          <Link
            key={test.id}
            href={`/subjects/history/${resolvedGrade}/${test.id}`}
            className="group"
          >
            <Card className="h-full border-border hover:border-primary/50 hover:shadow-qf transition-all overflow-hidden flex flex-col justify-between">
              <div className="h-1.5" style={{ backgroundColor: "#D97706" }} />
              <CardHeader className="space-y-2 pb-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary" className="text-[11px]">
                    {test.topic}
                  </Badge>
                  <PlayCircle className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                </div>
                <CardTitle className="flex items-center justify-between text-lg">
                  <span>{test.title}</span>
                  <ArrowRight className="h-4 w-4 text-amber-600 dark:text-amber-400 transition-transform group-hover:translate-x-1" />
                </CardTitle>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {test.description}
                </p>
              </CardHeader>
              <CardContent className="pt-0 flex flex-wrap gap-2">
                <Badge variant="outline">{test.questions.length} savol</Badge>
                <Badge variant="outline">15s–30s taymer</Badge>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}

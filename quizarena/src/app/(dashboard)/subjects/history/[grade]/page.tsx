import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getHistoryGrade, getHistoryTestsByGrade } from "@/data/history";
import { Badge } from "@/components/ui/badge";
import { TestGrid } from "@/components/history/TestGrid";

export default async function HistoryGradePage({
  params,
}: {
  params: Promise<{ grade: string }>;
}) {
  const { grade } = await params;
  const gradeNumber = Number(grade);
  const gradeInfo = getHistoryGrade(gradeNumber);
  if (!gradeInfo) notFound();

  const tests = getHistoryTestsByGrade(gradeNumber);

  return (
    <div className="space-y-6 qf-reveal-in">
      <div className="space-y-3">
        <Link
          href="/subjects/history"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Tarix — sinflar
        </Link>

        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-qf-card">
          <div className="h-2" style={{ backgroundColor: "#D97706" }} />
          <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">
                  Tarix — {gradeInfo.title}
                </h1>
                <Badge variant="outline">{tests.length} ta test</Badge>
              </div>
              <p className="text-sm text-muted-foreground max-w-2xl">
                {gradeInfo.subtitle}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2">
                {gradeInfo.topicsPreview.map((topic) => (
                  <Badge key={topic} variant="secondary" className="font-normal">
                    {topic}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <TestGrid tests={tests} grade={gradeNumber} />
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Dna } from "lucide-react";
import { getAllBiologyGrades, getBiologyStats } from "@/data/biology";
import { Badge } from "@/components/ui/badge";
import { GradeCardGrid } from "@/components/biology/GradeCardGrid";

export const metadata: Metadata = {
  title: "Biologiya | Ta'lim fanlari",
  description:
    "7–11-sinflar uchun biologiya fanidan mavzulashtirilgan testlar to'plami.",
};

export default function BiologyGradesPage() {
  const grades = getAllBiologyGrades();
  const totalSlots = grades.reduce((sum, g) => sum + getBiologyStats(g).totalSlots, 0);
  const readyQuestions = grades.reduce(
    (sum, g) => sum + getBiologyStats(g).totalQuestions,
    0
  );

  return (
    <div className="space-y-8 qf-reveal-in">
      <div className="space-y-3">
        <Link
          href="/subjects"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Ta&apos;lim fanlari
        </Link>

        <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-qf-card">
          <div className="h-2" style={{ backgroundColor: "#10B981" }} />
          <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <Dna className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-bold tracking-tight">Biologiya</h1>
                  <Badge variant="pro">5 ta sinf • {totalSlots} ta test</Badge>
                </div>
                <p className="text-sm text-muted-foreground max-w-2xl">
                  7–11-sinflar uchun darslik dasturiga mos testlar — jami {readyQuestions} ta
                  tayyor savol va har bir savol uchun 15s–30s taymer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Sinflar bo&apos;yicha (7–11-sinflar)</h2>
          <p className="text-xs text-muted-foreground">
            O&apos;z sinfingizni tanlang — har bir testda 20 ta savol va 15s–30s taymer
          </p>
        </div>
        <GradeCardGrid grades={grades} basePath="/subjects/biology" />
      </section>
    </div>
  );
}

import Link from "next/link";
import { ArrowLeft, Landmark } from "lucide-react";
import { getAllHistoryGrades } from "@/data/history";
import { GradeCardGrid } from "@/components/history/GradeCardGrid";

export default function HistoryPage() {
  const grades = getAllHistoryGrades();

  return (
    <div className="space-y-6">
      <Link
        href="/subjects"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Ta&apos;lim fanlariga qaytish
      </Link>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="h-2 bg-amber-600" />
        <div className="p-6 flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-amber-500/15 text-amber-500 flex items-center justify-center shrink-0">
            <Landmark className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Tarix</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              7–11-sinflar uchun O'zbekiston tarixi va Jahon tarixi bo'yicha testlar.
            </p>
          </div>
        </div>
      </div>

      <GradeCardGrid grades={grades} />
    </div>
  );
}
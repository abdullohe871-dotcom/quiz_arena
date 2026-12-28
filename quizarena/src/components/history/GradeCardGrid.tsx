import Link from "next/link";
import { Landmark, ArrowRight } from "lucide-react";
import type { GradeLevel, HistoryGradeMeta } from "@/types/history";

interface GradeCardGridProps {
  grades: HistoryGradeMeta[];
}

const GRADE_COLORS: Record<GradeLevel, { from: string; to: string; accent: string }> = {
  7: { from: "#3b82f6", to: "#0891b2", accent: "#38bdf8" },
  8: { from: "#6366f1", to: "#2563eb", accent: "#818cf8" },
  9: { from: "#0ea5e9", to: "#7c3aed", accent: "#38bdf8" },
  10: { from: "#2563eb", to: "#4f46e5", accent: "#60a5fa" },
  11: { from: "#7c3aed", to: "#2563eb", accent: "#a78bfa" },
};

export function GradeCardGrid({ grades }: GradeCardGridProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {grades.map((grade) => {
        const color = GRADE_COLORS[grade.grade];

        return (
          <Link
            key={grade.grade}
            href={`/subjects/history/${grade.grade}`}
            className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-amber-500/60 hover:shadow-lg transition-all flex flex-col"
          >
            <div
              className="h-1.5"
              style={{
                background: `linear-gradient(to right, ${color.from}, ${color.to})`,
              }}
            />
            <div className="p-5 flex-1 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <div
                  className="h-11 w-11 rounded-xl flex items-center justify-center shrink-0 border"
                  style={{
                    backgroundColor: `${color.accent}1A`,
                    borderColor: `${color.accent}40`,
                    color: color.accent,
                  }}
                >
                  <Landmark className="h-5 w-5" />
                </div>
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary text-muted-foreground">
                  {grade.totalTests} ta test
                </span>
              </div>

              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-foreground group-hover:text-amber-500 transition-colors flex items-center justify-between gap-2">
                  <span>{grade.title}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </h2>
                <p className="text-xs font-medium" style={{ color: color.accent }}>
                  {grade.courseName}
                </p>
                <p className="text-sm text-muted-foreground line-clamp-2">{grade.subtitle}</p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
import Link from "next/link";
import { Atom, ArrowRight } from "lucide-react";
import type { PhysicsCurriculumGrade } from "@/types/physics";

interface GradeCardGridProps {
  grades: PhysicsCurriculumGrade[];
}

export function GradeCardGrid({ grades }: GradeCardGridProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {grades.map((grade) => (
        <Link
          key={grade.grade}
          href={`/talim-fanlari/fizika/${grade.grade}`}
          className="group rounded-2xl border border-border bg-card overflow-hidden hover:border-blue-500/60 hover:shadow-lg transition-all flex flex-col"
        >
          <div className="h-1.5" style={{ backgroundColor: grade.accentColor }} />
          <div className="p-5 flex-1 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div
                className="h-11 w-11 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${grade.accentColor}1A`, color: grade.accentColor }}
              >
                <Atom className="h-5 w-5" />
              </div>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-secondary text-muted-foreground">
                {grade.topics.length} mavzu
              </span>
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-semibold text-foreground group-hover:text-blue-500 transition-colors flex items-center justify-between gap-2">
                <span>{grade.title}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </h2>
              <p className="text-xs font-medium text-blue-500">{grade.subtitle}</p>
              <p className="text-sm text-muted-foreground line-clamp-2">{grade.description}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
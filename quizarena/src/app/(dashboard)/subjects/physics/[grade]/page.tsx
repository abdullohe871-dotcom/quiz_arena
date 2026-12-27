import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPhysicsGrade, getPhysicsTestsByGrade } from "@/data/physics";
import { TestGrid } from "@/components/physics/TestGrid";

export default async function PhysicsGradePage({
  params,
}: {
  params: Promise<{ grade: string }>;
}) {
  const { grade } = await params;
  const gradeNumber = Number(grade);
  const gradeInfo = getPhysicsGrade(gradeNumber);
  if (!gradeInfo) notFound();

  const tests = getPhysicsTestsByGrade(gradeNumber);

  return (
    <div className="space-y-6">
      <Link
        href="/subjects/physics"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Fizika sinflariga qaytish
      </Link>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className={`h-2 bg-gradient-to-r ${gradeInfo.accentGradient}`} />
        <div className="p-6 space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">{gradeInfo.title}</h1>
          <p className="text-sm text-muted-foreground">{gradeInfo.subtitle}</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {gradeInfo.topicsPreview.map((topic) => (
              <span
                key={topic}
                className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </div>

      <TestGrid tests={tests} />
    </div>
  );
}
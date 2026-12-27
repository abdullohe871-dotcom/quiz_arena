import Link from "next/link";
import { ArrowLeft, Atom } from "lucide-react";
import { getAllPhysicsGrades } from "@/data/physics";
import { GradeCardGrid } from "@/components/physics/GradeCardGrid";

export default function PhysicsPage() {
  const grades = getAllPhysicsGrades();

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
        <div className="h-2 bg-blue-600" />
        <div className="p-6 flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-blue-500/15 text-blue-500 flex items-center justify-center shrink-0">
            <Atom className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Fizika</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              7–11-sinflar uchun mexanika, elektr, optika, kvant va yadro fizikasi testlari.
            </p>
          </div>
        </div>
      </div>

      <GradeCardGrid grades={grades} />
    </div>
  );
}
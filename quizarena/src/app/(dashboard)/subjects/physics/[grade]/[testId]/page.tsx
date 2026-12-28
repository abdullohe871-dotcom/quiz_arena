import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPhysicsTestById } from "@/data/physics";
import { TestRunner } from "@/components/physics/TestRunner";

export default async function PhysicsTestPage({
  params,
}: {
  params: Promise<{ grade: string; testId: string }>;
}) {
  const { grade, testId } = await params;
  const gradeNumber = Number(grade);
  const test = getPhysicsTestById(gradeNumber, testId);
  if (!test) notFound();

  return (
    <div className="space-y-5 qf-reveal-in">
      <Link
        href={`/subjects/physics/${gradeNumber}`}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Testlar ro&apos;yxatiga qaytish
      </Link>
      <TestRunner test={test} />
    </div>
  );
}

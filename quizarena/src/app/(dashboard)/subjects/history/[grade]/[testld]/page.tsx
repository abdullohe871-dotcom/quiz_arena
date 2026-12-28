
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { getHistoryTestById } from "@/data/history";
import { TestRunner } from "@/components/history/TestRunner";

interface HistoryTestPageProps {
  params: Promise<{
    grade: string;
    testId: string;
  }>;
}

export default async function HistoryTestPage({
  params,
}: HistoryTestPageProps) {
  const { grade, testId } = await params;

  const gradeNumber = Number(grade);

  // Validate grade
  if (
    !Number.isInteger(gradeNumber) ||
    gradeNumber < 7 ||
    gradeNumber > 11
  ) {
    notFound();
  }

  // Find the selected test
  const test = getHistoryTestById(gradeNumber, testId);

  if (!test) {
    notFound();
  }

  return (
    <div className="space-y-5">
      <Link
        href={`/subjects/history/${gradeNumber}`}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Testlar ro&apos;yxatiga qaytish
      </Link>

      <TestRunner test={test} />
    </div>
  );
}

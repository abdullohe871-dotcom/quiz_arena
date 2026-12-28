import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getHistoryTestById } from "@/data/history";
import { TestRunner } from "@/components/history/TestRunner";

export default async function HistoryTestPage({
  params,
}: {
  params: Promise<{ grade: string; testId: string }>;
}) {
  const { grade, testId } = await params;
  const test = getHistoryTestById(Number(grade), testId);
  if (!test) notFound();

  return (
    <div className="space-y-5">
      <Link
        href={`/subjects/history/${grade}`}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Testlar ro&apos;yxatiga qaytish
      </Link>
      <TestRunner test={test} />
    </div>
  );
}
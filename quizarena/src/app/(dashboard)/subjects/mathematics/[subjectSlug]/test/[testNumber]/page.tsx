import { notFound } from "next/navigation";
import { getMathSubjectBySlug, getMathTests } from "@/lib/math/catalog";
import { MathTestRunner } from "@/components/math/math-test-runner";

export default async function MathStandardTestPage({
  params,
}: {
  params: Promise<{ subjectSlug: string; testNumber: string }>;
}) {
  const { subjectSlug, testNumber } = await params;
  const num = Number(testNumber);
  if (!Number.isInteger(num) || num < 1 || num > 15) notFound();

  const subject = getMathSubjectBySlug(subjectSlug);
  if (!subject || subject.type !== "standard") notFound();

  const tests = getMathTests(subjectSlug);
  const test = tests.find((t) => t.test_number === num);
  if (!test) notFound();

  return <MathTestRunner subject={subject} test={test} />;
}

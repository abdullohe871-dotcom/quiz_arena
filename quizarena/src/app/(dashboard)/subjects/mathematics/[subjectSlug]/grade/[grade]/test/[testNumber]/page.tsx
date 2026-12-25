import { notFound } from "next/navigation";
import { getMathSubjectBySlug, getMathTests } from "@/lib/math/catalog";
import { MathTestRunner } from "@/components/math/math-test-runner";

export default async function MathGradedTestPage({
  params,
}: {
  params: Promise<{ subjectSlug: string; grade: string; testNumber: string }>;
}) {
  const { subjectSlug, grade, testNumber } = await params;
  const g = Number(grade);
  const num = Number(testNumber);
  if (!Number.isInteger(g) || g < 1 || g > 9) notFound();
  if (!Number.isInteger(num) || num < 1 || num > 15) notFound();

  const subject = getMathSubjectBySlug(subjectSlug);
  if (!subject || subject.type !== "class_based") notFound();

  const tests = getMathTests(subjectSlug, g);
  const test = tests.find((t) => t.test_number === num);
  if (!test) notFound();

  return <MathTestRunner subject={subject} test={test} grade={g} />;
}

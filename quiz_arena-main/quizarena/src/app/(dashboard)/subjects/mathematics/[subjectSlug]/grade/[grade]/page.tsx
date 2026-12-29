import { notFound } from "next/navigation";
import { getMathSubjectBySlug } from "@/lib/math/catalog";
import { MathSubjectHub } from "@/components/math/math-subject-hub";

export default async function MathGradePage({
  params,
}: {
  params: Promise<{ subjectSlug: string; grade: string }>;
}) {
  const { subjectSlug, grade } = await params;
  const g = Number(grade);
  if (!Number.isInteger(g) || g < 1 || g > 9) notFound();

  const subject = getMathSubjectBySlug(subjectSlug);
  if (!subject || subject.type !== "class_based") notFound();

  return <MathSubjectHub subject={subject} grade={g} />;
}

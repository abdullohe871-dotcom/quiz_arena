import { notFound } from "next/navigation";
import { getMathSubjectBySlug } from "@/lib/math/catalog";
import { MathSubjectHub } from "@/components/math/math-subject-hub";

export default async function MathSubjectPage({
  params,
}: {
  params: Promise<{ subjectSlug: string }>;
}) {
  const { subjectSlug } = await params;
  const subject = getMathSubjectBySlug(subjectSlug);
  if (!subject) notFound();
  return <MathSubjectHub subject={subject} />;
}

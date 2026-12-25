import { notFound } from "next/navigation";
import { getGrammarTopicWithTests } from "@/lib/english/grammar";
import { GrammarTestRunner } from "@/components/english/grammar-test-runner";

export default async function GrammarTestPage({
  params,
}: {
  params: Promise<{ topicSlug: string; testNumber: string }>;
}) {
  const { topicSlug, testNumber } = await params;
  const num = Number(testNumber);
  if (!Number.isInteger(num) || num < 1 || num > 20) notFound();

  const data = getGrammarTopicWithTests(topicSlug);
  if (!data) notFound();

  const test = data.tests.find((t) => t.test_number === num);
  if (!test) notFound();

  return <GrammarTestRunner topic={data.topic} test={test} />;
}

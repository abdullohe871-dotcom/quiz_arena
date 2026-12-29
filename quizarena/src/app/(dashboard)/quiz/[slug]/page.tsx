import { QuizPlayer } from "@/components/player/quiz-player";

export default async function QuizPlayPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <QuizPlayer slug={slug} />;
}

import { QuizListSkeleton, Skeleton } from "@/components/ui/skeleton";

export default function QuizzesLoading() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-10 w-36 rounded-full" />
      </div>
      <QuizListSkeleton rows={4} />
    </div>
  );
}

import { TestRunnerSkeleton } from "@/components/biology/BiologySkeletons";

export default function BiologyTestLoading() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-6 h-4 w-56 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mb-6 h-12 w-72 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      <TestRunnerSkeleton />
    </main>
  );
}
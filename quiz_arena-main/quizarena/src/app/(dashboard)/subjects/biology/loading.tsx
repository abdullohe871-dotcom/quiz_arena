import { GradesSkeleton } from "@/components/biology/BiologySkeletons";

export default function BiologyGradesLoading() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-6 h-4 w-56 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mb-8 h-48 w-full animate-pulse rounded-3xl bg-slate-200 dark:bg-slate-800" />
      <GradesSkeleton />
    </main>
  );
}
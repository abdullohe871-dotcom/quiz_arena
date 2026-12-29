import { HistoryGridSkeleton } from "@/components/history/HistorySkeletons";

export default function HistoryLoading() {
  return (
    <div className="space-y-6">
      <div className="h-24 rounded-2xl border border-border bg-card animate-pulse" />
      <HistoryGridSkeleton />
    </div>
  );
}
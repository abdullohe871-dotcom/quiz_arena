import { PhysicsGridSkeleton } from "@/components/physics/PhysicsSkeletons";

export default function PhysicsGradeLoading() {
  return (
    <div className="space-y-6">
      <div className="h-24 rounded-2xl border border-border bg-card animate-pulse" />
      <PhysicsGridSkeleton />
    </div>
  );
}
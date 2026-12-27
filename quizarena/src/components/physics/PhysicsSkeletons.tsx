export function PhysicsGridSkeleton() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
      {Array.from({ length: 5 }).map((_, idx) => (
        <div
          key={idx}
          className="h-44 rounded-2xl border border-border bg-card p-5 space-y-3"
        >
          <div className="h-2 w-16 rounded-full bg-muted" />
          <div className="h-6 w-2/3 rounded-lg bg-muted" />
          <div className="h-4 w-full rounded-lg bg-muted" />
          <div className="h-4 w-4/5 rounded-lg bg-muted" />
        </div>
      ))}
    </div>
  );
}

export function PhysicsRunnerSkeleton() {
  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-pulse">
      <div className="h-12 rounded-2xl border border-border bg-card" />
      <div className="h-64 rounded-2xl border border-border bg-card p-6 space-y-4">
        <div className="h-6 w-3/4 rounded-lg bg-muted" />
        <div className="space-y-3 pt-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-12 rounded-xl bg-muted" />
          ))}
        </div>
      </div>
    </div>
  );
}
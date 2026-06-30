/** Animated skeleton placeholder for loading states. */
export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded bg-[var(--color-surface-raised)] ${className}`}
      aria-hidden="true"
    />
  );
}

/** Metric card skeleton — matches MetricCardItem dimensions. */
export function MetricCardSkeleton() {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <Skeleton className="h-3 w-24" />
      <Skeleton className="mt-3 h-8 w-32" />
      <Skeleton className="mt-3 h-5 w-16 rounded-full" />
    </div>
  );
}

/** Grid of metric card skeletons. */
export function MetricGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }, (_, i) => (
        <MetricCardSkeleton key={i} />
      ))}
    </div>
  );
}

/** Table skeleton with configurable row count. */
export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="border-b border-[var(--color-border)] px-5 py-4">
        <Skeleton className="h-5 w-36" />
      </div>
      <div className="divide-y divide-[var(--color-border)]">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="flex items-center gap-4 px-5 py-3">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-28" />
            <Skeleton className="hidden h-4 w-24 sm:block" />
            <Skeleton className="ml-auto h-4 w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Full page loading skeleton — metric grid + table. */
export function PageSkeleton() {
  return (
    <div className="space-y-6">
      <MetricGridSkeleton />
      <TableSkeleton />
    </div>
  );
}

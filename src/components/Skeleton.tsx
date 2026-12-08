// Figma: "Skeleton" blocks inside "KPI skeleton" (2082:579) and "Row skeleton" (2082:664).
// Static, as drawn: no shimmer is designed.

export function Skeleton({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`block shrink-0 bg-[var(--color-bg-muted)] ${className}`} />
}

export function KpiSkeleton() {
  return (
    <div aria-hidden="true" className="card flex min-w-0 flex-1 flex-col gap-[var(--space-300)] p-[var(--space-500)]">
      <Skeleton className="h-[12px] w-[100px] rounded-[var(--radius-100)]" />
      <Skeleton className="h-[28px] w-[160px] rounded-[var(--radius-200)]" />
      <Skeleton className="h-[12px] w-[120px] rounded-[var(--radius-100)]" />
    </div>
  )
}

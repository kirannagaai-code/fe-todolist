import { Skeleton } from '../../components/ui/skeleton'
import { cn } from '../../lib/utils/cn'

export function RouteLoading({ className }: { className?: string }) {
  return (
    <div
      className={cn('flex flex-col gap-4 p-6', className)}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-72" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
      </div>
      <Skeleton className="h-40" />
    </div>
  )
}

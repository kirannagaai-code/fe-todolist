import { CheckCircle2, ClipboardList, Plus } from 'lucide-react'
import { cn } from '../../lib/utils/cn'
import { Button } from './button'

interface EmptyStateProps {
  message?: string
  description?: string
  action?: React.ReactNode
  icon?: React.ReactNode
  className?: string
}

export function EmptyState({
  message = 'No items found',
  description,
  action,
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-4 p-8 text-center',
        className,
      )}
      role="status"
      aria-live="polite"
    >
      <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-muted">
        {icon ?? <ClipboardList className="size-8 text-muted-foreground" aria-hidden="true" />}
      </div>
      <div>
        <h3 className="text-lg font-semibold">{message}</h3>
        {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
      </div>
      {action && (
        <div className="mt-2">{action}</div>
      )}
    </div>
  )
}

export function EmptyTasksState({ onCreate }: { onCreate?: () => void }) {
  return (
    <EmptyState
      message="No tasks yet"
      description="Create your first task to get started"
      icon={<CheckCircle2 className="size-8 text-muted-foreground" aria-hidden="true" />}
      action={
        <Button onClick={onCreate} size="lg">
          <Plus className="size-4 mr-2" aria-hidden="true" />
          Create Task
        </Button>
      }
    />
  )
}

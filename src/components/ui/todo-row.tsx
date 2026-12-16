import { ChevronRight, Clock, Flag, Pin, Tag as TagIcon } from 'lucide-react'
import { format, isToday, isTomorrow } from 'date-fns'
import { type Todo, type TodoPriority, type TodoStatus } from '../../types/domain'
import { Badge } from './badge'
import { Button } from './button'
import { Checkbox } from './checkbox'
import { cn } from '../../lib/utils/cn'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './dropdown-menu'

interface TodoRowProps {
  todo: Todo
  onToggleComplete: (id: string) => void
  onPin?: (id: string) => void
  onUnpin?: (id: string) => void
  onArchive?: (id: string) => void
  onUnarchive?: (id: string) => void
  onDelete?: (id: string) => void
  onEdit?: (id: string) => void
  onView?: (id: string) => void
  isLoading?: boolean
  isSelectable?: boolean
  isSelected?: boolean
  onSelect?: (id: string, selected: boolean) => void
}

function PriorityBadge({ priority }: { priority: TodoPriority }) {
  return (
    <Badge
      variant={
        priority === 'urgent'
          ? 'priorityUrgent'
          : priority === 'high'
            ? 'priorityHigh'
            : priority === 'medium'
              ? 'priorityMedium'
              : 'priorityLow'
      }
    >
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </Badge>
  )
}

function DueDateBadge({ dueDate }: { dueDate?: string }) {
  if (!dueDate) return null
  const date = new Date(dueDate)
  const now = new Date()
  const isOverdueDate = date < now && !isToday(date) && !isTomorrow(date)
  const isTodayDate = isToday(date)
  const isTomorrowDate = isTomorrow(date)

  let variant: 'danger' | 'warning' | 'info' | 'default' = 'default'
  if (isOverdueDate) variant = 'danger'
  else if (isTodayDate) variant = 'warning'
  else if (isTomorrowDate) variant = 'info'

  return (
    <Badge variant={variant} className="gap-1 whitespace-nowrap">
      <Clock className="size-3" aria-hidden="true" />
      <span>
        {isOverdueDate
          ? 'Overdue'
          : isTodayDate
            ? 'Today'
            : isTomorrowDate
              ? 'Tomorrow'
              : format(date, 'MMM d')}
      </span>
    </Badge>
  )
}

function StatusBadge({ status }: { status: TodoStatus }) {
  const variants: Record<TodoStatus, 'success' | 'warning' | 'info' | 'default'> = {
    completed: 'success',
    inProgress: 'info',
    pending: 'default',
    cancelled: 'warning',
  }
  return <Badge variant={variants[status]}>{status}</Badge>
}

export function TodoRow({
  todo,
  onToggleComplete,
  onPin,
  onUnpin,
  onArchive,
  onUnarchive,
  onDelete,
  onEdit,
  onView,
  isLoading = false,
  isSelectable = false,
  isSelected = false,
  onSelect,
}: TodoRowProps) {
  const isCompleted = todo.status === 'completed'

  if (isLoading) {
    return (
      <div className="flex items-center gap-4 px-4 py-3 border-b border-border animate-pulse">
        <div className="w-5 h-5" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-1/4 bg-muted rounded" />
          <div className="h-3 w-1/2 bg-muted rounded" />
        </div>
        <div className="flex items-center gap-2">
          <div className="h-5 w-20 bg-muted rounded" />
          <div className="h-5 w-16 bg-muted rounded" />
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'flex items-center gap-4 px-4 py-3 border-b border-border transition-colors hover:bg-muted/50',
        isCompleted && 'bg-muted/30',
        todo.isPinned && 'bg-primary-soft/50',
        isSelectable && 'cursor-pointer',
      )}
      data-todo-id={todo.id}
    >
      {isSelectable && (
        <Checkbox
          checked={isSelected}
          onCheckedChange={(checked) => onSelect?.(todo.id, checked as boolean)}
          aria-label="Select task"
          className="shrink-0"
        />
      )}
      <div className="flex-1 min-w-0 flex items-center gap-3">
        <h4
          className={cn(
            'text-sm font-medium truncate',
            isCompleted && 'line-through text-muted-foreground',
          )}
        >
          {todo.title}
        </h4>
        {todo.isPinned && <Pin className="size-4 text-primary shrink-0" aria-label="Pinned" />}
      </div>

      <div className="hidden sm:flex items-center gap-2">
        <PriorityBadge priority={todo.priority} />
        <DueDateBadge dueDate={todo.dueDate} />
        <StatusBadge status={todo.status} />
        {todo.category && (
          <Badge variant="outline" className="gap-1">
            <TagIcon className="size-3" aria-hidden="true" />
            {todo.category.name}
          </Badge>
        )}
      </div>

      <div className="flex items-center gap-1">
        <Checkbox
          checked={isCompleted}
          onCheckedChange={() => onToggleComplete(todo.id)}
          disabled={isCompleted}
          aria-label={isCompleted ? 'Mark incomplete' : 'Mark complete'}
          className="shrink-0"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Task actions">
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onView?.(todo.id)}>
              <Flag className="size-4" aria-hidden="true" />
              View details
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onEdit?.(todo.id)}>
              <Flag className="size-4" aria-hidden="true" />
              Edit
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {todo.isPinned ? (
              <DropdownMenuItem onClick={() => onUnpin?.(todo.id)}>Unpin</DropdownMenuItem>
            ) : (
              <DropdownMenuItem onClick={() => onPin?.(todo.id)}>Pin</DropdownMenuItem>
            )}
            {todo.isArchived ? (
              <DropdownMenuItem onClick={() => onUnarchive?.(todo.id)}>Unarchive</DropdownMenuItem>
            ) : (
              <DropdownMenuItem onClick={() => onArchive?.(todo.id)}>Archive</DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive" onClick={() => onDelete?.(todo.id)}>
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

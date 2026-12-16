import { Check, ChevronRight, Clock, Flag, Pin, Tag as TagIcon } from 'lucide-react'
import { format, isToday, isTomorrow } from 'date-fns'
import { type Todo, type TodoPriority, type TodoStatus, type Subtask } from '../../types/domain'
import { Badge } from './badge'
import { Button } from './button'
import { Card, CardContent } from './card'
import { Checkbox } from './checkbox'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './dropdown-menu'
import { Skeleton } from './skeleton'
import { cn } from '../../lib/utils/cn'

interface TodoCardProps {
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
    <Badge variant={variant} className="gap-1">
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

function SubtaskProgress({ subtasks }: { subtasks?: Subtask[] }) {
  if (!subtasks || subtasks.length === 0) return null
  const completed = subtasks.filter((s) => s.isCompleted).length
  const total = subtasks.length
  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground">
      <span className="flex items-center gap-1">
        <Check className="size-3" aria-hidden="true" />
        <span>{completed}/{total}</span>
      </span>
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all"
          style={{ width: `${(completed / total) * 100}%` }}
        />
      </div>
    </div>
  )
}

export function TodoCard({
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
}: TodoCardProps) {
  if (isLoading) {
    return (
      <Card className="flex flex-col">
        <CardContent className="p-4 space-y-3">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-5 w-16" />
          </div>
        </CardContent>
      </Card>
    )
  }

  const isCompleted = todo.status === 'completed'

  return (
    <Card
      className={cn(
        'flex flex-col transition-all',
        todo.isPinned && 'ring-2 ring-primary ring-offset-2',
        isSelectable && 'cursor-pointer',
      )}
      data-todo-id={todo.id}
    >
      <CardContent className="flex flex-col gap-3 p-4">
        <div className="flex items-start gap-3">
          {isSelectable && (
            <Checkbox
              checked={isSelected}
              onCheckedChange={(checked) => onSelect?.(todo.id, checked as boolean)}
              aria-label="Select task"
            />
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2">
              <h3
                className={cn(
                  'text-base font-medium truncate',
                  isCompleted && 'line-through text-muted-foreground',
                )}
              >
                {todo.title}
              </h3>
              {todo.isPinned && <Pin className="size-4 text-primary shrink-0" aria-label="Pinned" />}
            </div>
            {todo.description && (
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                {todo.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <PriorityBadge priority={todo.priority} />
          <DueDateBadge dueDate={todo.dueDate} />
          <StatusBadge status={todo.status} />
          {todo.category && (
            <Badge variant="outline" className="gap-1">
              <TagIcon className="size-3" aria-hidden="true" />
              {todo.category.name}
            </Badge>
          )}
          {todo.tags && todo.tags.length > 0 && (
            <Badge variant="outline" className="gap-1">
              <TagIcon className="size-3" aria-hidden="true" />
              {todo.tags.map((t) => t.name).join(', ')}
            </Badge>
          )}
        </div>

        <SubtaskProgress subtasks={todo.subtasks} />

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-2">
            <Checkbox
              checked={isCompleted}
              onCheckedChange={() => onToggleComplete(todo.id)}
              disabled={isCompleted}
              aria-label={isCompleted ? 'Mark incomplete' : 'Mark complete'}
            />
          </div>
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
      </CardContent>
    </Card>
  )
}

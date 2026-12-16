import { GripVertical } from 'lucide-react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { type Todo, type Subtask } from '../../types/domain'
import { Badge } from './badge'
import { Button } from './button'
import { Card, CardContent } from './card'
import { Checkbox } from './checkbox'
import { cn } from '../../lib/utils/cn'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './dropdown-menu'

interface SortableTodoCardProps {
  todo: Todo
  onToggleComplete: (id: string) => void
  onPin?: (id: string) => void
  onUnpin?: (id: string) => void
  onArchive?: (id: string) => void
  onUnarchive?: (id: string) => void
  onDelete?: (id: string) => void
  onEdit?: (id: string) => void
  onView?: (id: string) => void
  isSelectable?: boolean
  isSelected?: boolean
  onSelect?: (id: string, selected: boolean) => void
  disabled?: boolean
}

function PriorityBadge({ priority }: { priority: Todo['priority'] }) {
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
      <span className="text-[10px]">📅</span>
      <span>
        {isOverdueDate
          ? 'Overdue'
          : isTodayDate
            ? 'Today'
            : isTomorrowDate
              ? 'Tomorrow'
              : formatDate(date)}
      </span>
    </Badge>
  )
}

function StatusBadge({ status }: { status: Todo['status'] }) {
  const variants: Record<Todo['status'], 'success' | 'warning' | 'info' | 'default'> = {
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
        <span aria-hidden="true">✓</span>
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

function isToday(date: Date): boolean {
  const today = new Date()
  return date.toDateString() === today.toDateString()
}

function isTomorrow(date: Date): boolean {
  const tomorrow = new Date()
  tomorrow.setDate(tomorrow.getDate() + 1)
  return date.toDateString() === tomorrow.toDateString()
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function SortableTodoCard({
  todo,
  onToggleComplete,
  onPin,
  onUnpin,
  onArchive,
  onUnarchive,
  onDelete,
  onEdit,
  onView,
  isSelectable = false,
  isSelected = false,
  onSelect,
  disabled = false,
}: SortableTodoCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id, disabled })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const isCompleted = todo.status === 'completed'

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={cn(
        'flex flex-col transition-all',
        todo.isPinned && 'ring-2 ring-primary ring-offset-2',
        isSelectable && 'cursor-pointer',
        isDragging && 'shadow-lg',
      )}
      data-todo-id={todo.id}
    >
      <CardContent className="flex flex-col gap-3 p-4">
        <div className="flex items-start gap-3">
          <button
            {...attributes}
            {...listeners}
            type="button"
            className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted hover:bg-muted/80 text-muted-foreground transition-colors cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Drag to reorder"
            aria-grabbed={isDragging}
          >
            <GripVertical className="size-5" aria-hidden="true" />
          </button>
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
              {todo.isPinned && <span className="text-primary" aria-label="Pinned">📌</span>}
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
              <span className="text-[10px]">🏷️</span>
              {todo.category.name}
            </Badge>
          )}
          {todo.tags && todo.tags.length > 0 && (
            <Badge variant="outline" className="gap-1">
              <span className="text-[10px]">🏷️</span>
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
              disabled={isCompleted || isDragging}
              aria-label={isCompleted ? 'Mark incomplete' : 'Mark complete'}
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" disabled={isDragging} aria-label="Task actions">
                <span aria-hidden="true">⋯</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onView?.(todo.id)}>View details</DropdownMenuItem>
              <DropdownMenuItem onClick={() => onEdit?.(todo.id)}>Edit</DropdownMenuItem>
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
              {!disabled && (
                <>
                  <DropdownMenuItem onClick={() => moveTodo(todo.id, 'up')}>Move up</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => moveTodo(todo.id, 'down')}>Move down</DropdownMenuItem>
                </>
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

function moveTodo(id: string, direction: 'up' | 'down') {
  console.log('Move todo', id, direction)
}

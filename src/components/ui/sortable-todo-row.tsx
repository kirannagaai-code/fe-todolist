import { GripVertical } from 'lucide-react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { type Todo } from '../../types/domain'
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

interface SortableTodoRowProps {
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
    <Badge variant={variant} className="gap-1 whitespace-nowrap">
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

export function SortableTodoRow({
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
}: SortableTodoRowProps) {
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
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        'flex items-center gap-4 px-4 py-3 border-b border-border transition-colors hover:bg-muted/50',
        isCompleted && 'bg-muted/30',
        todo.isPinned && 'bg-primary-soft/50',
        isSelectable && 'cursor-pointer',
        isDragging && 'shadow-lg',
      )}
      data-todo-id={todo.id}
    >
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
        {todo.isPinned && <span className="text-primary" aria-label="Pinned">📌</span>}
      </div>

      <div className="hidden sm:flex items-center gap-2">
        <PriorityBadge priority={todo.priority} />
        <DueDateBadge dueDate={todo.dueDate} />
        <StatusBadge status={todo.status} />
        {todo.category && (
          <Badge variant="outline" className="gap-1">
            <span className="text-[10px]">🏷️</span>
            {todo.category.name}
          </Badge>
        )}
      </div>

      <div className="flex items-center gap-1">
        <Checkbox
          checked={isCompleted}
          onCheckedChange={() => onToggleComplete(todo.id)}
          disabled={isCompleted || isDragging}
          aria-label={isCompleted ? 'Mark incomplete' : 'Mark complete'}
          className="shrink-0"
        />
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
            <DropdownMenuItem className="text-destructive" onClick={() => onDelete?.(todo.id)}>
              Delete
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            {!disabled && (
              <>
                <DropdownMenuItem onClick={() => moveTodo(todo.id, 'up')}>Move up</DropdownMenuItem>
                <DropdownMenuItem onClick={() => moveTodo(todo.id, 'down')}>Move down</DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

function moveTodo(id: string, direction: 'up' | 'down') {
  // This will be implemented when integrated with the context
  console.log('Move todo', id, direction)
}

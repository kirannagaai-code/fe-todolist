import { Check, ChevronLeft, Clock, Flag, Pin, Tag as TagIcon, Calendar } from 'lucide-react'
import { format, isToday, isTomorrow } from 'date-fns'
import { useParams, useNavigate } from 'react-router-dom'
import { type Todo, type TodoPriority, type TodoStatus } from '../../../types/domain'
import { Badge } from '../../../components/ui/badge'
import { Button } from '../../../components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../../../components/ui/card'
import { Checkbox } from '../../../components/ui/checkbox'
import { Separator } from '../../../components/ui/separator'
import { cn } from '../../../lib/utils/cn'

interface TodoDetailPageProps {
  initialData?: Todo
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
      <Calendar className="size-3" aria-hidden="true" />
      <span>
        {isOverdueDate
          ? 'Overdue'
          : isTodayDate
            ? 'Today'
            : isTomorrowDate
              ? 'Tomorrow'
              : format(date, 'MMM d, yyyy')}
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

function InfoRow({ label, children, icon }: { label: string; children: React.ReactNode; icon?: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 py-2">
      {icon && <span className="text-muted-foreground shrink-0">{icon}</span>}
      <div className="flex-1">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</p>
        <p>{children}</p>
      </div>
    </div>
  )
}

export function TodoDetailPage({ initialData }: TodoDetailPageProps) {
  const { todoId } = useParams()
  const navigate = useNavigate()

  const todo: Todo = initialData ?? {
    id: todoId ?? '',
    userId: '',
    title: 'Loading...',
    description: 'Loading task details...',
    status: 'pending' as TodoStatus,
    priority: 'medium' as TodoPriority,
    dueDate: undefined,
    categoryId: undefined,
    category: undefined,
    tags: undefined,
    subtasks: undefined,
    reminder: undefined,
    isPinned: false,
    isArchived: false,
    completedAt: undefined,
    deletedAt: undefined,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  const isCompleted = todo.status === 'completed'

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)} aria-label="Go back">
            <ChevronLeft className="size-5" aria-hidden="true" />
          </Button>
          <div>
            <h1 className={cn('text-2xl font-semibold', isCompleted && 'line-through text-muted-foreground')}>
              {todo.title}
            </h1>
            <p className="text-sm text-muted-foreground">Created {format(new Date(todo.createdAt), 'MMM d, yyyy')}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate(`/todos/${todo.id}/edit`)}>
            Edit
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {todo.description && (
                <div className="prose prose-sm max-w-none">
                  <p className="whitespace-pre-wrap">{todo.description}</p>
                </div>
              )}

              <Separator />

              <div className="grid gap-4 sm:grid-cols-2">
                <InfoRow label="Status" icon={<Flag className="size-4" />}>
                  <StatusBadge status={todo.status} />
                </InfoRow>
                <InfoRow label="Priority" icon={<Flag className="size-4" />}>
                  <PriorityBadge priority={todo.priority} />
                </InfoRow>
                {todo.dueDate && (
                  <InfoRow label="Due Date" icon={<Calendar className="size-4" />}>
                    <DueDateBadge dueDate={todo.dueDate} />
                  </InfoRow>
                )}
                {todo.category && (
                  <InfoRow label="Category" icon={<TagIcon className="size-4" />}>
                    <Badge variant="outline" className="gap-1">
                      <TagIcon className="size-3" aria-hidden="true" />
                      {todo.category.name}
                    </Badge>
                  </InfoRow>
                )}
                {todo.tags && todo.tags.length > 0 && (
                  <InfoRow label="Tags" icon={<TagIcon className="size-4" />}>
                    <div className="flex flex-wrap gap-1">
                      {todo.tags.map((tag) => (
                        <Badge key={tag.id} variant="outline" className="gap-1">
                          <TagIcon className="size-3" aria-hidden="true" />
                          {tag.name}
                        </Badge>
                      ))}
                    </div>
                  </InfoRow>
                )}
                <InfoRow label="Pinned" icon={<Pin className="size-4" />}>
                  {todo.isPinned ? 'Yes' : 'No'}
                </InfoRow>
                <InfoRow label="Archived" icon={<Pin className="size-4" />}>
                  {todo.isArchived ? 'Yes' : 'No'}
                </InfoRow>
              </div>
            </CardContent>
          </Card>

          {todo.subtasks && todo.subtasks.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Subtasks ({todo.subtasks.filter((s) => s.isCompleted).length}/{todo.subtasks.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {todo.subtasks.map((subtask) => (
                    <div key={subtask.id} className="flex items-center gap-2">
                      <Checkbox
                        checked={subtask.isCompleted}
                        onCheckedChange={() => {}}
                        disabled
                        aria-label={subtask.title}
                      />
                      <span className={cn('flex-1 text-sm', subtask.isCompleted && 'line-through text-muted-foreground')}>
                        {subtask.title}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {todo.reminder && (
            <Card>
              <CardHeader>
                <CardTitle>Reminder</CardTitle>
              </CardHeader>
              <CardContent>
                <InfoRow label="Remind at" icon={<Clock className="size-4" />}>
                  <span>{format(new Date(todo.reminder.remindAt), 'MMM d, yyyy HH:mm')}</span>
                </InfoRow>
                <InfoRow label="Status" icon={<Flag className="size-4" />}>
                  {todo.reminder.isSent ? 'Sent' : 'Pending'}
                </InfoRow>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                className="w-full justify-start"
                variant={isCompleted ? 'secondary' : 'default'}
                onClick={() => {}}
                disabled={isCompleted}
              >
                <Check className="size-4 mr-2" aria-hidden="true" />
                {isCompleted ? 'Mark Incomplete' : 'Mark Complete'}
              </Button>
              <Button className="w-full justify-start" variant="outline" onClick={() => {}}>
                <Pin className="size-4 mr-2" aria-hidden="true" />
                {todo.isPinned ? 'Unpin' : 'Pin'}
              </Button>
              <Button className="w-full justify-start" variant="outline" onClick={() => {}}>
                <Flag className="size-4 mr-2" aria-hidden="true" />
                {todo.isArchived ? 'Unarchive' : 'Archive'}
              </Button>
              <Button className="w-full justify-start" variant="destructive" onClick={() => {}}>
                <Flag className="size-4 mr-2" aria-hidden="true" />
                Delete
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3 text-muted-foreground">
                  <Clock className="size-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Created</p>
                    <p>{format(new Date(todo.createdAt), 'MMM d, yyyy HH:mm')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-muted-foreground">
                  <Clock className="size-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-medium">Last updated</p>
                    <p>{format(new Date(todo.updatedAt), 'MMM d, yyyy HH:mm')}</p>
                  </div>
                </div>
                {todo.completedAt && (
                  <div className="flex items-start gap-3 text-muted-foreground">
                    <Check className="size-4 shrink-0 mt-0.5 text-success" aria-hidden="true" />
                    <div>
                      <p className="font-medium">Completed</p>
                      <p>{format(new Date(todo.completedAt), 'MMM d, yyyy HH:mm')}</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

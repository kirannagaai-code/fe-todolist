import { type Todo } from '../../types/domain'
import { SortableTodoCard } from './sortable-todo-card'
import { SortableTodoRow } from './sortable-todo-row'
import { Skeleton } from './skeleton'
import { EmptyState } from './empty-state'
import { Checkbox } from './checkbox'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'

interface TodoListProps {
  todos: Todo[]
  isLoading?: boolean
  isEmpty?: boolean
  emptyMessage?: string
  emptyAction?: React.ReactNode
  onToggleComplete: (id: string) => void
  onPin?: (id: string) => void
  onUnpin?: (id: string) => void
  onArchive?: (id: string) => void
  onUnarchive?: (id: string) => void
  onDelete?: (id: string) => void
  onEdit?: (id: string) => void
  onView?: (id: string) => void
  onReorder?: (todos: Todo[]) => void
  isSelectable?: boolean
  selectedIds?: string[]
  onSelect?: (id: string, selected: boolean) => void
  selectAll?: boolean
  onSelectAll?: () => void
  disableDragDrop?: boolean
}

export function TodoList({
  todos,
  isLoading = false,
  isEmpty = false,
  emptyMessage = 'No tasks found',
  emptyAction,
  onToggleComplete,
  onPin,
  onUnpin,
  onArchive,
  onUnarchive,
  onDelete,
  onEdit,
  onView,
  onReorder,
  isSelectable = false,
  selectedIds = [],
  onSelect,
  selectAll = false,
  onSelectAll,
  disableDragDrop = false,
}: TodoListProps) {
  const handleSelectAll = () => {
    if (selectAll) {
      onSelectAll?.()
    } else {
      todos.forEach((todo) => onSelect?.(todo.id, true))
    }
  }

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = todos.findIndex((item) => item.id === active.id)
    const newIndex = todos.findIndex((item) => item.id === over.id)
    if (oldIndex === -1 || newIndex === -1) return

    const newTodos = Array.from(todos)
    const [removed] = newTodos.splice(oldIndex, 1)
    newTodos.splice(newIndex, 0, removed)
    onReorder?.(newTodos)
  }

  if (isLoading) {
    return (
      <div className="space-y-3" role="status" aria-live="polite">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>
    )
  }

  if (isEmpty || todos.length === 0) {
    return <EmptyState message={emptyMessage} action={emptyAction} />
  }

  const commonProps = {
    todos,
    isSelectable,
    selectedIds,
    onSelect,
    selectAll,
    onSelectAll,
    onToggleComplete,
    onPin,
    onUnpin,
    onArchive,
    onUnarchive,
    onDelete,
    onEdit,
    onView,
  }

  return (
    <div className="space-y-3">
      {isSelectable && (
        <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-muted/50">
          <Checkbox
            checked={selectAll}
            onCheckedChange={() => handleSelectAll()}
            aria-label={selectAll ? 'Deselect all' : 'Select all'}
          />
          <span className="text-sm font-medium">
            {selectAll ? 'Deselect all' : 'Select all'} ({todos.length} tasks)
          </span>
        </div>
      )}

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={todos.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full" role="grid" aria-label="Tasks">
              <thead>
                <tr className="border-b border-border">
                  {isSelectable && (
                    <th className="px-4 py-2 text-left w-12" scope="col">
                      <Checkbox
                        checked={selectAll}
                        onCheckedChange={() => handleSelectAll()}
                        aria-label="Select all"
                      />
                    </th>
                  )}
                  <th className="px-4 py-2 text-left w-12" scope="col">
                    <span className="sr-only">Drag handle</span>
                  </th>
                  <th className="px-4 py-2 text-left font-medium text-muted-foreground" scope="col">Task</th>
                  <th className="px-4 py-2 text-left font-medium text-muted-foreground hidden sm:table-cell" scope="col">Priority</th>
                  <th className="px-4 py-2 text-left font-medium text-muted-foreground hidden md:table-cell" scope="col">Due</th>
                  <th className="px-4 py-2 text-left font-medium text-muted-foreground hidden lg:table-cell" scope="col">Status</th>
                  <th className="px-4 py-2 text-left font-medium text-muted-foreground hidden lg:table-cell" scope="col">Category</th>
                  <th className="px-4 py-2 text-right font-medium text-muted-foreground" scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {todos.map((todo) => (
                  <SortableTodoRow
                    key={todo.id}
                    todo={todo}
                    disabled={disableDragDrop}
                    {...commonProps}
                  />
                ))}
              </tbody>
            </table>
          </div>

          <div className="lg:hidden space-y-3">
            {todos.map((todo) => (
              <SortableTodoCard
                key={todo.id}
                todo={todo}
                disabled={disableDragDrop}
                {...commonProps}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  )
}

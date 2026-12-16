import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import * as React from 'react'
import { Button } from '../../../components/ui/button'
import { TodoList } from '../../../components/ui/todo-list'
import { TodoFilterSheet, type FilterState } from '../../../components/ui/todo-filters'
import { PageHeader } from '../../../components/shared/PlaceholderPage'
import { type Todo } from '../../../types/domain'

const MOCK_TODOS: Todo[] = [
  {
    id: '1',
    userId: '1',
    title: 'Review project proposal',
    description: 'Review the Q4 project proposal and provide feedback',
    status: 'inProgress',
    priority: 'high',
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    categoryId: '1',
    isPinned: true,
    isArchived: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    category: { id: '1', name: 'Work', color: '#6257E8', userId: '1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    tags: [{ id: '1', name: 'urgent', color: '#D64545', userId: '1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }],
    subtasks: [],
  },
  {
    id: '6',
    userId: '1',
    title: 'Schedule team retreat',
    status: 'pending',
    priority: 'medium',
    dueDate: new Date(Date.now() + 3 * 86400000).toISOString(),
    categoryId: '1',
    isPinned: false,
    isArchived: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    category: { id: '1', name: 'Work', color: '#6257E8', userId: '1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    tags: [],
    subtasks: [],
  },
  {
    id: '7',
    userId: '1',
    title: 'Book vacation',
    status: 'pending',
    priority: 'low',
    dueDate: new Date(Date.now() + 5 * 86400000).toISOString(),
    categoryId: '2',
    isPinned: false,
    isArchived: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    category: { id: '2', name: 'Personal', color: '#399B83', userId: '1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
    tags: [],
    subtasks: [],
  },
]

export function UpcomingPage() {
  const navigate = useNavigate()
  const [filters, setFilters] = React.useState<FilterState>({
    status: '',
    priority: '',
    categoryId: '',
    tagIds: [],
    isPinned: false,
    isArchived: false,
    sortBy: '',
    sortOrder: 'asc' as 'asc' | 'desc',
    search: '',
  })
  const [filterOpen, setFilterOpen] = React.useState(false)
  const [selectedIds, setSelectedIds] = React.useState<string[]>([])
  const [selectAll, setSelectAll] = React.useState(false)

  const handleSelect = (id: string, selected: boolean) => {
    setSelectedIds((prev) => (selected ? [...prev, id] : prev.filter((i) => i !== id)))
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedIds([])
      setSelectAll(false)
    } else {
      setSelectedIds(MOCK_TODOS.map((t) => t.id))
      setSelectAll(true)
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="Upcoming"
        description="Tasks due in the next 7 days."
      />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Button onClick={() => navigate('/todos/new')}>
          <Plus className="size-4 mr-2" aria-hidden="true" />
          New Task
        </Button>
        <TodoFilterSheet
          filters={filters}
          onFiltersChange={setFilters}
          options={{
            categories: [
              { id: '1', name: 'Work' },
              { id: '2', name: 'Personal' },
            ],
            tags: [
              { id: '1', name: 'urgent' },
              { id: '2', name: 'report' },
            ],
            statuses: [
              { value: 'pending', label: 'Pending' },
              { value: 'inProgress', label: 'In Progress' },
              { value: 'completed', label: 'Completed' },
              { value: 'cancelled', label: 'Cancelled' },
            ],
            priorities: [
              { value: 'low', label: 'Low' },
              { value: 'medium', label: 'Medium' },
              { value: 'high', label: 'High' },
              { value: 'urgent', label: 'Urgent' },
            ],
            sortFields: [
              { value: 'createdAt', label: 'Created Date' },
              { value: 'updatedAt', label: 'Updated Date' },
              { value: 'dueDate', label: 'Due Date' },
              { value: 'priority', label: 'Priority' },
              { value: 'title', label: 'Title' },
            ],
          }}
          isOpen={filterOpen}
          onOpenChange={setFilterOpen}
        />
      </div>

      <TodoList
        todos={MOCK_TODOS}
        isLoading={false}
        onToggleComplete={() => {}}
        onPin={() => {}}
        onUnpin={() => {}}
        onArchive={() => {}}
        onUnarchive={() => {}}
        onDelete={() => {}}
        onEdit={(id) => navigate(`/todos/${id}/edit`)}
        onView={(id) => navigate(`/todos/${id}`)}
        isSelectable
        selectedIds={selectedIds}
        onSelect={handleSelect}
        selectAll={selectAll}
        onSelectAll={handleSelectAll}
      />
    </div>
  )
}

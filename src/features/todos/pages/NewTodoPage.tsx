import { ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../components/ui/button'
import { TodoForm, type TodoFormData } from '../../../components/ui/todo-form'
import { PageHeader } from '../../../components/shared/PlaceholderPage'

export function NewTodoPage() {
  const navigate = useNavigate()

  const handleSubmit = async (data: TodoFormData) => {
    console.log('Creating todo:', data)
    await new Promise((resolve) => setTimeout(resolve, 500))
    navigate('/todos')
  }

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title="New Task"
        description="Create a new task with all the details."
      />

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)} aria-label="Go back">
          <ArrowLeft className="size-5" aria-hidden="true" />
        </Button>
        <h2 className="text-lg font-semibold">Create Task</h2>
      </div>

      <TodoForm
        onSubmit={handleSubmit}
        submitText="Create Task"
        categories={[
          { id: '1', name: 'Work' },
          { id: '2', name: 'Personal' },
        ]}
        tags={[
          { id: '1', name: 'urgent' },
          { id: '2', name: 'report' },
          { id: '3', name: 'meeting' },
        ]}
      />
    </div>
  )
}

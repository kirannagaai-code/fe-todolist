import { Calendar, Flag } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from './button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card'
import { Checkbox } from './checkbox'
import { Input } from './input'
import { Label } from './label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select'
import { Textarea } from './textarea'

const todoSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title must be 200 characters or less'),
  description: z.string().max(2000, 'Description must be 2000 characters or less').optional(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  dueDate: z.string().optional().nullable(),
  categoryId: z.string().optional().nullable(),
  tagIds: z.array(z.string()).optional(),
  subtasks: z.array(z.object({
    title: z.string().min(1, 'Subtask title is required').max(200, 'Subtask must be 200 characters or less'),
  })).optional(),
  isPinned: z.boolean().optional(),
})

export type TodoFormData = z.infer<typeof todoSchema>

interface TodoFormProps {
  defaultValues?: Partial<TodoFormData>
  onSubmit: (data: TodoFormData) => Promise<void>
  isLoading?: boolean
  submitText?: string
  categories?: { id: string; name: string }[]
  tags?: { id: string; name: string }[]
}

export function TodoForm({
  defaultValues,
  onSubmit,
  isLoading = false,
  submitText = 'Save',
  categories = [],
  tags = [],
}: TodoFormProps) {
  const form = useForm<TodoFormData>({
    resolver: zodResolver(todoSchema),
    defaultValues: {
      title: '',
      description: '',
      priority: 'medium',
      dueDate: null,
      categoryId: null,
      tagIds: [],
      subtasks: [],
      isPinned: false,
      ...defaultValues,
    },
  })

  const handleSubmit = async (data: TodoFormData) => {
    await onSubmit(data)
  }

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Task Details</CardTitle>
          <CardDescription>Enter the details for your task.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title <span className="text-destructive">*</span></Label>
            <Input
              id="title"
              placeholder="What needs to be done?"
              {...form.register('title')}
              aria-invalid={!!form.formState.errors.title}
            />
            {form.formState.errors.title && (
              <p className="text-sm text-destructive" role="alert">
                {form.formState.errors.title.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Add details, notes, or context..."
              rows={4}
              {...form.register('description')}
            />
            {form.formState.errors.description && (
              <p className="text-sm text-destructive" role="alert">
                {form.formState.errors.description.message}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="priority">Priority <span className="text-destructive">*</span></Label>
              <Select
                value={form.watch('priority')}
                onValueChange={(value) => form.setValue('priority', value as TodoFormData['priority'])}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground pointer-events-none" aria-hidden="true" />
                <Input
                  id="dueDate"
                  type="date"
                  placeholder="Select date"
                  className="pl-9"
                  {...form.register('dueDate', { valueAsDate: false })}
                />
              </div>
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="categoryId">Category</Label>
              <Select
                value={form.watch('categoryId') ?? ''}
                onValueChange={(value) => form.setValue('categoryId', value || null)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select category (optional)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">None</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label>Tags</Label>
              <Select
                multiple
                // @ts-expect-error - Radix Select value type doesn't account for multiple prop
                value={form.watch('tagIds') ?? []}
                onValueChange={(value: unknown) => form.setValue('tagIds', value as string[])}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select tags (optional)" />
                </SelectTrigger>
                <SelectContent>
                  {tags.map((tag) => (
                    <SelectItem key={tag.id} value={tag.id}>
                      {tag.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="isPinned">Pin this task</Label>
            <Checkbox
              id="isPinned"
              {...form.register('isPinned')}
              checked={form.watch('isPinned') ?? false}
            />
          </div>

          <div className="space-y-2 border-t pt-4">
            <div className="flex items-center justify-between">
              <Label>Subtasks</Label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  const current = form.getValues('subtasks') ?? []
                  form.setValue('subtasks', [...current, { title: '' }])
                }}
              >
                <Flag className="size-4 mr-1" aria-hidden="true" />
                Add Subtask
              </Button>
            </div>
            <div className="space-y-2">
              {form.watch('subtasks').map((subtask, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Input
                    placeholder={`Subtask ${index + 1}`}
                    value={subtask.title}
                    onChange={(e) => {
                      const current = form.getValues('subtasks') ?? []
                      current[index] = { title: e.target.value }
                      form.setValue('subtasks', current)
                    }}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      const current = form.getValues('subtasks') ?? []
                      current.splice(index, 1)
                      form.setValue('subtasks', current)
                    }}
                    aria-label="Remove subtask"
                  >
                    <Flag className="size-4 text-destructive" aria-hidden="true" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => form.reset(defaultValues)}>
            Reset
          </Button>
          <Button type="submit" disabled={isLoading} loading={isLoading} loadingText={submitText}>
            {submitText}
          </Button>
        </CardFooter>
      </Card>
    </form>
  )
}

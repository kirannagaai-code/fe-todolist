import { apiRequest } from './client'
import type { Todo, Subtask } from '../../types/domain'

export interface TodoListParams {
  page?: number
  limit?: number
  status?: string
  priority?: string
  categoryId?: string
  tagId?: string
  search?: string
  isPinned?: boolean
  isArchived?: boolean
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface TodoListResponse {
  data: Todo[]
  meta: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface CreateTodoRequest {
  title: string
  description?: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
  dueDate?: string
  categoryId?: string
  tagIds?: string[]
  subtasks?: { title: string }[]
  isPinned?: boolean
}

export interface UpdateTodoRequest {
  title?: string
  description?: string
  priority?: 'low' | 'medium' | 'high' | 'urgent'
  dueDate?: string | null
  categoryId?: string | null
  tagIds?: string[]
  isPinned?: boolean
  isArchived?: boolean
}

export async function getTodos(params: TodoListParams = {}): Promise<TodoListResponse> {
  const searchParams = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value))
    }
  })
  const query = searchParams.toString()
  return apiRequest<TodoListResponse>(`/api/v1/todos${query ? `?${query}` : ''}`)
}

export async function getTodo(todoId: string): Promise<Todo> {
  return apiRequest<Todo>(`/api/v1/todos/${todoId}`)
}

export async function createTodo(data: CreateTodoRequest): Promise<Todo> {
  return apiRequest<Todo>('/api/v1/todos', {
    method: 'POST',
    body: data,
  })
}

export async function updateTodo(todoId: string, data: UpdateTodoRequest): Promise<Todo> {
  return apiRequest<Todo>(`/api/v1/todos/${todoId}`, {
    method: 'PATCH',
    body: data,
  })
}

export async function deleteTodo(todoId: string): Promise<void> {
  return apiRequest<void>(`/api/v1/todos/${todoId}`, {
    method: 'DELETE',
  })
}

export async function completeTodo(todoId: string): Promise<Todo> {
  return apiRequest<Todo>(`/api/v1/todos/${todoId}/complete`, {
    method: 'POST',
  })
}

export async function reopenTodo(todoId: string): Promise<Todo> {
  return apiRequest<Todo>(`/api/v1/todos/${todoId}/reopen`, {
    method: 'POST',
  })
}

export async function archiveTodo(todoId: string): Promise<Todo> {
  return apiRequest<Todo>(`/api/v1/todos/${todoId}/archive`, {
    method: 'POST',
  })
}

export async function unarchiveTodo(todoId: string): Promise<Todo> {
  return apiRequest<Todo>(`/api/v1/todos/${todoId}/unarchive`, {
    method: 'POST',
  })
}

export async function pinTodo(todoId: string): Promise<Todo> {
  return apiRequest<Todo>(`/api/v1/todos/${todoId}/pin`, {
    method: 'POST',
  })
}

export async function unpinTodo(todoId: string): Promise<Todo> {
  return apiRequest<Todo>(`/api/v1/todos/${todoId}/unpin`, {
    method: 'POST',
  })
}

export async function restoreTodo(todoId: string): Promise<Todo> {
  return apiRequest<Todo>(`/api/v1/todos/${todoId}/restore`, {
    method: 'POST',
  })
}

export async function permanentDeleteTodo(todoId: string): Promise<void> {
  return apiRequest<void>(`/api/v1/todos/${todoId}/permanent`, {
    method: 'DELETE',
  })
}

export async function getSubtasks(todoId: string): Promise<Subtask[]> {
  return apiRequest<Subtask[]>(`/api/v1/todos/${todoId}/subtasks`)
}

export async function createSubtask(todoId: string, title: string): Promise<Subtask> {
  return apiRequest<Subtask>(`/api/v1/todos/${todoId}/subtasks`, {
    method: 'POST',
    body: { title },
  })
}

export async function updateSubtask(todoId: string, subtaskId: string, data: { title?: string; isCompleted?: boolean }): Promise<Subtask> {
  return apiRequest<Subtask>(`/api/v1/todos/${todoId}/subtasks/${subtaskId}`, {
    method: 'PATCH',
    body: data,
  })
}

export async function deleteSubtask(todoId: string, subtaskId: string): Promise<void> {
  return apiRequest<void>(`/api/v1/todos/${todoId}/subtasks/${subtaskId}`, {
    method: 'DELETE',
  })
}

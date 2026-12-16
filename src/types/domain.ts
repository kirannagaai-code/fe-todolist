export type TodoPriority = 'low' | 'medium' | 'high' | 'urgent'

export type TodoStatus = 'pending' | 'inProgress' | 'completed' | 'cancelled'

export type UserThemePreference = 'light' | 'dark'

export interface Category {
  id: string
  name: string
  color?: string
  description?: string
  userId: string
  createdAt: string
  updatedAt: string
}

export interface Tag {
  id: string
  name: string
  color?: string
  userId: string
  createdAt: string
  updatedAt: string
}

export interface Subtask {
  id: string
  todoId: string
  title: string
  isCompleted: boolean
  createdAt: string
  updatedAt: string
}

export interface Reminder {
  id: string
  todoId: string
  remindAt: string
  isSent: boolean
  createdAt: string
  updatedAt: string
}

export interface Todo {
  id: string
  userId: string
  title: string
  description?: string
  status: TodoStatus
  priority: TodoPriority
  dueDate?: string
  categoryId?: string
  category?: Category
  tags?: Tag[]
  subtasks?: Subtask[]
  reminder?: Reminder
  isPinned: boolean
  isArchived: boolean
  completedAt?: string
  deletedAt?: string
  createdAt: string
  updatedAt: string
}

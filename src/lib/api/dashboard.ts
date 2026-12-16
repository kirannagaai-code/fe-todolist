import { apiRequest } from './client'
import type { Todo } from '../../types/domain'

export interface DashboardSummary {
  pending: number
  inProgress: number
  completed: number
  overdue: number
  today: number
  total: number
}

export async function getDashboardSummary(): Promise<DashboardSummary> {
  return apiRequest<DashboardSummary>('/api/v1/dashboard/summary')
}

export async function getTodayTodos(): Promise<Todo[]> {
  return apiRequest<Todo[]>('/api/v1/dashboard/today')
}

export async function getUpcomingTodos(): Promise<Todo[]> {
  return apiRequest<Todo[]>('/api/v1/dashboard/upcoming')
}

export async function getOverdueTodos(): Promise<Todo[]> {
  return apiRequest<Todo[]>('/api/v1/dashboard/overdue')
}

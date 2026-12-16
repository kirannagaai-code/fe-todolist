import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import * as dashboardApi from './dashboard'
import { apiRequest } from './client'
import { ApiError } from '../../types/api'
import type { Todo } from '../../types/domain'

vi.mock('./client', () => ({
  apiRequest: vi.fn(),
}))

const mockApiRequest = vi.mocked(apiRequest)

function summaryResponse(): dashboardApi.DashboardSummary {
  return {
    pending: 10,
    inProgress: 5,
    completed: 20,
    overdue: 3,
    today: 7,
    total: 38,
  }
}

function todoResponse(overrides: Partial<Todo> = {}): Todo {
  return {
    id: 'todo-1',
    userId: 'user-1',
    title: 'Test todo',
    description: 'Description',
    status: 'pending',
    priority: 'medium',
    dueDate: '2024-12-31T23:59:59Z',
    categoryId: 'cat-1',
    category: undefined,
    tags: undefined,
    subtasks: undefined,
    reminder: undefined,
    isPinned: false,
    isArchived: false,
    completedAt: undefined,
    deletedAt: undefined,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    ...overrides,
  }
}

describe('Dashboard API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  describe('getDashboardSummary', () => {
    it('should fetch dashboard summary', async () => {
      mockApiRequest.mockResolvedValue(summaryResponse())
      const result = await dashboardApi.getDashboardSummary()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/dashboard/summary')
      expect(result).toEqual(summaryResponse())
    })

    it('should return correct summary structure', async () => {
      mockApiRequest.mockResolvedValue(summaryResponse())
      const result = await dashboardApi.getDashboardSummary()

      expect(result).toHaveProperty('pending')
      expect(result).toHaveProperty('inProgress')
      expect(result).toHaveProperty('completed')
      expect(result).toHaveProperty('overdue')
      expect(result).toHaveProperty('today')
      expect(result).toHaveProperty('total')
      expect(typeof result.pending).toBe('number')
    })

    it('should propagate errors', async () => {
      const error = new ApiError('Failed to fetch summary', 500)
      mockApiRequest.mockRejectedValue(error)

      await expect(dashboardApi.getDashboardSummary()).rejects.toThrow(ApiError)
    })
  })

  describe('getTodayTodos', () => {
    it('should fetch today todos', async () => {
      const todos = [todoResponse({ id: 'todo-1' }), todoResponse({ id: 'todo-2' })]
      mockApiRequest.mockResolvedValue(todos)

      const result = await dashboardApi.getTodayTodos()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/dashboard/today')
      expect(result).toHaveLength(2)
    })

    it('should return empty array when no todos', async () => {
      mockApiRequest.mockResolvedValue([])

      const result = await dashboardApi.getTodayTodos()

      expect(result).toEqual([])
    })
  })

  describe('getUpcomingTodos', () => {
    it('should fetch upcoming todos', async () => {
      const todos = [todoResponse({ id: 'todo-1' })]
      mockApiRequest.mockResolvedValue(todos)

      const result = await dashboardApi.getUpcomingTodos()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/dashboard/upcoming')
      expect(result).toHaveLength(1)
    })
  })

  describe('getOverdueTodos', () => {
    it('should fetch overdue todos', async () => {
      const todos = [todoResponse({ id: 'todo-1' })]
      mockApiRequest.mockResolvedValue(todos)

      const result = await dashboardApi.getOverdueTodos()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/dashboard/overdue')
      expect(result).toHaveLength(1)
    })
  })
})

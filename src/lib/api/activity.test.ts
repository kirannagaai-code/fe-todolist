import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import * as activityApi from './activity'
import { apiRequest } from './client'
import { ApiError } from '../../types/api'

vi.mock('./client', () => ({
  apiRequest: vi.fn(),
}))

const mockApiRequest = vi.mocked(apiRequest)

function activityResponse(overrides: Partial<activityApi.Activity> = {}): activityApi.Activity {
  return {
    id: 'act-1',
    userId: 'user-1',
    todoId: 'todo-1',
    action: 'todo_created',
    description: 'Created todo "Review proposal"',
    metadata: { priority: 'high' },
    createdAt: '2024-01-01T00:00:00Z',
    ...overrides,
  }
}

function activityListResponse(overrides: Partial<activityApi.ActivityListResponse> = {}): activityApi.ActivityListResponse {
  return {
    data: [activityResponse()],
    meta: { page: 1, limit: 20, total: 1, totalPages: 1 },
    ...overrides,
  }
}

describe('Activity API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  describe('getActivity', () => {
    it('should fetch activity with no params', async () => {
      mockApiRequest.mockResolvedValue(activityListResponse())
      const result = await activityApi.getActivity()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/activity')
      expect(result.data).toHaveLength(1)
    })

    it('should build query string with params', async () => {
      mockApiRequest.mockResolvedValue(activityListResponse())
      const params: activityApi.ActivityListParams = {
        action: 'todo_completed',
        todoId: 'todo-1',
        page: 2,
        limit: 10,
      }

      await activityApi.getActivity(params)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/activity?action=todo_completed&todoId=todo-1&page=2&limit=10')
    })

    it('should omit undefined values', async () => {
      mockApiRequest.mockResolvedValue(activityListResponse())
      const params: activityApi.ActivityListParams = { action: 'todo_created', todoId: undefined, page: 1 }

      await activityApi.getActivity(params)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/activity?action=todo_created&page=1')
    })
  })

  describe('getUserActivity', () => {
    it('should fetch user activity with no params', async () => {
      mockApiRequest.mockResolvedValue(activityListResponse())
      const result = await activityApi.getUserActivity()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/activity/user')
      expect(result.data).toHaveLength(1)
    })

    it('should build query string without todoId', async () => {
      mockApiRequest.mockResolvedValue(activityListResponse())
      const params = { action: 'todo_updated', page: 1, limit: 5 }

      await activityApi.getUserActivity(params)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/activity/user?action=todo_updated&page=1&limit=5')
    })
  })

  describe('getActivityEntry', () => {
    it('should fetch a single activity entry by id', async () => {
      mockApiRequest.mockResolvedValue(activityResponse({ id: 'act-1' }))
      const result = await activityApi.getActivityEntry('act-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/activity/act-1')
      expect(result.id).toBe('act-1')
    })
  })

  describe('Type exports', () => {
    it('should export Activity type', () => {
      const act: activityApi.Activity = activityResponse()
      expect(act.action).toBe('todo_created')
      expect(act.description).toBe('Created todo "Review proposal"')
    })

    it('should export ActivityListParams type', () => {
      const params: activityApi.ActivityListParams = { action: 'todo_created', page: 1 }
      expect(params.action).toBe('todo_created')
    })

    it('should export ActivityListResponse type', () => {
      const response: activityApi.ActivityListResponse = {
        data: [],
        meta: { page: 1, limit: 20, total: 0, totalPages: 0 },
      }
      expect(response.meta.page).toBe(1)
    })
  })
})

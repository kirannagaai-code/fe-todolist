import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import * as notificationsApi from './notifications'
import { apiRequest } from './client'
import { ApiError, ApiErrorCode } from '../../types/api'

vi.mock('./client', () => ({
  apiRequest: vi.fn(),
}))

const mockApiRequest = vi.mocked(apiRequest)

function notificationResponse(overrides: Partial<notificationsApi.Notification> = {}): notificationsApi.Notification {
  return {
    id: 'notif-1',
    userId: 'user-1',
    type: 'todo_completed',
    title: 'Task completed',
    message: 'Your task "Review proposal" has been completed',
    isRead: false,
    relatedEntityId: 'todo-1',
    relatedEntityType: 'todo',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    ...overrides,
  }
}

function notificationListResponse(overrides: Partial<notificationsApi.NotificationListResponse> = {}): notificationsApi.NotificationListResponse {
  return {
    data: [notificationResponse()],
    meta: { page: 1, limit: 20, total: 1, totalPages: 1 },
    ...overrides,
  }
}

describe('Notifications API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  describe('getNotifications', () => {
    it('should fetch notifications with no params', async () => {
      mockApiRequest.mockResolvedValue(notificationListResponse())
      const result = await notificationsApi.getNotifications()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/notifications')
      expect(result.data).toHaveLength(1)
    })

    it('should build query string with params', async () => {
      mockApiRequest.mockResolvedValue(notificationListResponse())
      const params: notificationsApi.NotificationListParams = {
        page: 2,
        limit: 10,
        isRead: true,
      }

      await notificationsApi.getNotifications(params)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/notifications?page=2&limit=10&isRead=true')
    })

    it('should omit undefined values', async () => {
      mockApiRequest.mockResolvedValue(notificationListResponse())
      const params: notificationsApi.NotificationListParams = { page: 1, limit: 20, isRead: undefined }

      await notificationsApi.getNotifications(params)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/notifications?page=1&limit=20')
    })
  })

  describe('getUnreadCount', () => {
    it('should fetch unread count', async () => {
      mockApiRequest.mockResolvedValue({ count: 5 })

      const result = await notificationsApi.getUnreadCount()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/notifications/unread-count')
      expect(result.count).toBe(5)
    })

    it('should return zero when no unread', async () => {
      mockApiRequest.mockResolvedValue({ count: 0 })

      const result = await notificationsApi.getUnreadCount()

      expect(result.count).toBe(0)
    })
  })

  describe('markNotificationsRead', () => {
    it('should mark notifications as read', async () => {
      mockApiRequest.mockResolvedValue(undefined)
      const ids = ['notif-1', 'notif-2', 'notif-3']

      await notificationsApi.markNotificationsRead(ids)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/notifications/mark-read', {
        method: 'POST',
        body: { notificationIds: ids },
      })
    })

    it('should handle single id', async () => {
      mockApiRequest.mockResolvedValue(undefined)

      await notificationsApi.markNotificationsRead(['notif-1'])

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/notifications/mark-read', {
        method: 'POST',
        body: { notificationIds: ['notif-1'] },
      })
    })
  })

  describe('markAllNotificationsRead', () => {
    it('should mark all notifications as read', async () => {
      mockApiRequest.mockResolvedValue(undefined)

      await notificationsApi.markAllNotificationsRead()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/notifications/mark-all-read', {
        method: 'POST',
      })
    })
  })

  describe('getNotification', () => {
    it('should fetch a single notification by id', async () => {
      mockApiRequest.mockResolvedValue(notificationResponse({ id: 'notif-1' }))
      const result = await notificationsApi.getNotification('notif-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/notifications/notif-1')
      expect(result.id).toBe('notif-1')
    })
  })

  describe('Type exports', () => {
    it('should export Notification type', () => {
      const notif: notificationsApi.Notification = notificationResponse()
      expect(notif.id).toBe('notif-1')
      expect(notif.isRead).toBe(false)
    })

    it('should export NotificationListResponse type', () => {
      const response: notificationsApi.NotificationListResponse = {
        data: [],
        meta: { page: 1, limit: 20, total: 0, totalPages: 0 },
      }
      expect(response.meta.page).toBe(1)
    })

    it('should export NotificationListParams type', () => {
      const params: notificationsApi.NotificationListParams = { page: 1, isRead: true }
      expect(params.page).toBe(1)
    })
  })
})

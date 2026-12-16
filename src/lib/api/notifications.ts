import { apiRequest } from './client'

export interface Notification {
  id: string
  userId: string
  type: string
  title: string
  message: string
  isRead: boolean
  relatedEntityId?: string
  relatedEntityType?: string
  createdAt: string
  updatedAt: string
}

export interface NotificationListResponse {
  data: Notification[]
  meta: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface NotificationListParams {
  page?: number
  limit?: number
  isRead?: boolean
}

export async function getNotifications(params: NotificationListParams = {}): Promise<NotificationListResponse> {
  const searchParams = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value))
    }
  })
  const query = searchParams.toString()
  return apiRequest<NotificationListResponse>(`/api/v1/notifications${query ? `?${query}` : ''}`)
}

export async function getUnreadCount(): Promise<{ count: number }> {
  return apiRequest<{ count: number }>('/api/v1/notifications/unread-count')
}

export async function markNotificationsRead(notificationIds: string[]): Promise<void> {
  return apiRequest<void>('/api/v1/notifications/mark-read', {
    method: 'POST',
    body: { notificationIds },
  })
}

export async function markAllNotificationsRead(): Promise<void> {
  return apiRequest<void>('/api/v1/notifications/mark-all-read', {
    method: 'POST',
  })
}

export async function getNotification(notificationId: string): Promise<Notification> {
  return apiRequest<Notification>(`/api/v1/notifications/${notificationId}`)
}

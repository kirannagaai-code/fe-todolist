import { apiRequest } from './client'

export interface Activity {
  id: string
  userId: string
  todoId?: string
  action: string
  description: string
  metadata?: Record<string, unknown>
  createdAt: string
}

export interface ActivityListParams {
  action?: string
  todoId?: string
  page?: number
  limit?: number
}

export interface ActivityListResponse {
  data: Activity[]
  meta: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export async function getActivity(params: ActivityListParams = {}): Promise<ActivityListResponse> {
  const searchParams = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value))
    }
  })
  const query = searchParams.toString()
  return apiRequest<ActivityListResponse>(`/api/v1/activity${query ? `?${query}` : ''}`)
}

export async function getUserActivity(params: Omit<ActivityListParams, 'todoId'> = {}): Promise<ActivityListResponse> {
  const searchParams = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, String(value))
    }
  })
  const query = searchParams.toString()
  return apiRequest<ActivityListResponse>(`/api/v1/activity/user${query ? `?${query}` : ''}`)
}

export async function getActivityEntry(activityId: string): Promise<Activity> {
  return apiRequest<Activity>(`/api/v1/activity/${activityId}`)
}

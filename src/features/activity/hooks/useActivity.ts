import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '../../../lib/query/queryKeys'
import {
  getActivity,
  getUserActivity,
  getActivityEntry,
  type ActivityListParams,
} from '../../../lib/api/activity'

export function useActivity(params: ActivityListParams = {}) {
  return useQuery({
    queryKey: [...queryKeys.activity.all, params] as const,
    queryFn: () => getActivity(params),
    staleTime: 30_000,
  })
}

export function useActivityForTodo(todoId: string) {
  return useQuery({
    queryKey: [...queryKeys.activity.all, 'todo', todoId] as const,
    queryFn: () => getActivity({ todoId }),
    enabled: !!todoId,
    staleTime: 30_000,
  })
}

export function useUserActivity(params: Omit<ActivityListParams, 'todoId'> = {}) {
  return useQuery({
    queryKey: [...queryKeys.activity.all, params] as const,
    queryFn: () => getUserActivity(params),
    staleTime: 30_000,
  })
}

export function useActivityEntry(activityId: string) {
  return useQuery({
    queryKey: [...queryKeys.activity.all, 'entry', activityId] as const,
    queryFn: () => getActivityEntry(activityId),
    enabled: !!activityId,
    staleTime: 30_000,
  })
}

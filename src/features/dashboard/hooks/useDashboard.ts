import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '../../../lib/query/queryKeys'
import {
  getDashboardSummary,
  getTodayTodos,
  getUpcomingTodos,
  getOverdueTodos,
} from '../../../lib/api/dashboard'

export function useDashboardSummary() {
  return useQuery({
    queryKey: queryKeys.dashboard.summary(),
    queryFn: getDashboardSummary,
    staleTime: 2 * 60 * 1000,
  })
}

export function useTodayTodos() {
  return useQuery({
    queryKey: queryKeys.dashboard.today(),
    queryFn: getTodayTodos,
    staleTime: 2 * 60 * 1000,
  })
}

export function useUpcomingTodos() {
  return useQuery({
    queryKey: queryKeys.dashboard.upcoming(),
    queryFn: getUpcomingTodos,
    staleTime: 2 * 60 * 1000,
  })
}

export function useOverdueTodos() {
  return useQuery({
    queryKey: queryKeys.dashboard.overdue(),
    queryFn: getOverdueTodos,
    staleTime: 2 * 60 * 1000,
  })
}

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '../../../lib/query/queryKeys'
import {
  getReminders,
  getReminder,
  createReminder,
  updateReminder,
  cancelReminder,
  type CreateReminderRequest,
  type UpdateReminderRequest,
} from '../../../lib/api/reminders'
import type { Reminder } from '../../../types/domain'

export function useReminders() {
  return useQuery({
    queryKey: queryKeys.reminders.all,
    queryFn: getReminders,
    staleTime: 2 * 60 * 1000,
  })
}

export function useReminder(reminderId: string) {
  return useQuery({
    queryKey: queryKeys.reminders.all,
    queryFn: () => getReminder(reminderId),
    enabled: !!reminderId,
    staleTime: 2 * 60 * 1000,
  })
}

export function useCreateReminder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateReminderRequest) => createReminder(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.reminders.all })
    },
  })
}

export function useUpdateReminder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ reminderId, data }: { reminderId: string; data: UpdateReminderRequest }) =>
      updateReminder(reminderId, data),
    onMutate: async ({ reminderId, data }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.reminders.all })

      const previousReminders = queryClient.getQueryData<Reminder[]>(queryKeys.reminders.all)

      queryClient.setQueryData<Reminder[]>(queryKeys.reminders.all, (old) =>
        old?.map((reminder) =>
          reminder.id === reminderId ? { ...reminder, ...data, updatedAt: new Date().toISOString() } : reminder
        )
      )

      return { previousReminders }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousReminders) {
        queryClient.setQueryData(queryKeys.reminders.all, context.previousReminders)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.reminders.all })
    },
  })
}

export function useCancelReminder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (reminderId: string) => cancelReminder(reminderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.reminders.all })
    },
  })
}

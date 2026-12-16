import { apiRequest } from './client'
import type { Reminder } from '../../types/domain'

export interface CreateReminderRequest {
  todoId: string
  remindAt: string
}

export interface UpdateReminderRequest {
  remindAt?: string
}

export async function getReminders(): Promise<Reminder[]> {
  return apiRequest<Reminder[]>('/api/v1/reminders')
}

export async function getReminder(reminderId: string): Promise<Reminder> {
  return apiRequest<Reminder>(`/api/v1/reminders/${reminderId}`)
}

export async function createReminder(data: CreateReminderRequest): Promise<Reminder> {
  return apiRequest<Reminder>('/api/v1/reminders', {
    method: 'POST',
    body: data,
  })
}

export async function updateReminder(reminderId: string, data: UpdateReminderRequest): Promise<Reminder> {
  return apiRequest<Reminder>(`/api/v1/reminders/${reminderId}`, {
    method: 'PATCH',
    body: data,
  })
}

export async function cancelReminder(reminderId: string): Promise<void> {
  return apiRequest<void>(`/api/v1/reminders/${reminderId}`, {
    method: 'DELETE',
  })
}

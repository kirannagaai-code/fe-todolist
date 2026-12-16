import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import * as remindersApi from './reminders'
import { apiRequest } from './client'
import { ApiError, ApiErrorCode } from '../../types/api'
import type { Reminder } from '../../types/domain'

vi.mock('./client', () => ({
  apiRequest: vi.fn(),
}))

const mockApiRequest = vi.mocked(apiRequest)

function reminderResponse(overrides: Partial<Reminder> = {}): Reminder {
  return {
    id: 'rem-1',
    todoId: 'todo-1',
    remindAt: '2024-12-31T23:59:59Z',
    isSent: false,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    ...overrides,
  }
}

describe('Reminders API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  describe('getReminders', () => {
    it('should fetch all reminders', async () => {
      const reminders = [reminderResponse({ id: 'rem-1' }), reminderResponse({ id: 'rem-2' })]
      mockApiRequest.mockResolvedValue(reminders)

      const result = await remindersApi.getReminders()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/reminders')
      expect(result).toHaveLength(2)
    })

    it('should return empty array when no reminders', async () => {
      mockApiRequest.mockResolvedValue([])

      const result = await remindersApi.getReminders()

      expect(result).toEqual([])
    })
  })

  describe('getReminder', () => {
    it('should fetch a single reminder by id', async () => {
      mockApiRequest.mockResolvedValue(reminderResponse({ id: 'rem-1' }))
      const result = await remindersApi.getReminder('rem-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/reminders/rem-1')
      expect(result.id).toBe('rem-1')
    })
  })

  describe('createReminder', () => {
    it('should create a reminder', async () => {
      const newReminder = reminderResponse({ id: 'rem-new', remindAt: '2025-01-01T00:00:00Z' })
      mockApiRequest.mockResolvedValue(newReminder)

      const data: remindersApi.CreateReminderRequest = {
        todoId: 'todo-1',
        remindAt: '2025-01-01T00:00:00Z',
      }

      const result = await remindersApi.createReminder(data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/reminders', {
        method: 'POST',
        body: data,
      })
      expect(result.remindAt).toBe('2025-01-01T00:00:00Z')
    })
  })

  describe('updateReminder', () => {
    it('should update a reminder', async () => {
      const updatedReminder = reminderResponse({ remindAt: '2025-02-01T00:00:00Z', isSent: true })
      mockApiRequest.mockResolvedValue(updatedReminder)

      const data: remindersApi.UpdateReminderRequest = { remindAt: '2025-02-01T00:00:00Z' }
      const result = await remindersApi.updateReminder('rem-1', data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/reminders/rem-1', {
        method: 'PATCH',
        body: data,
      })
      expect(result.remindAt).toBe('2025-02-01T00:00:00Z')
    })
  })

  describe('cancelReminder', () => {
    it('should cancel a reminder', async () => {
      mockApiRequest.mockResolvedValue(undefined)

      await remindersApi.cancelReminder('rem-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/reminders/rem-1', {
        method: 'DELETE',
      })
    })

    it('should propagate not found errors', async () => {
      const error = new ApiError('Reminder not found', 404, ApiErrorCode.NotFound)
      mockApiRequest.mockRejectedValue(error)

      await expect(remindersApi.cancelReminder('nonexistent')).rejects.toThrow(ApiError)
    })
  })
})

import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import * as todosApi from './todos'
import { apiRequest } from './client'
import { ApiError, ApiErrorCode } from '../../types/api'
import type { Todo, Subtask } from '../../types/domain'

vi.mock('./client', () => ({
  apiRequest: vi.fn(),
}))

const mockApiRequest = vi.mocked(apiRequest)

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
    category: {
      id: 'cat-1',
      name: 'Work',
      color: '#6257E8',
      userId: 'user-1',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
    },
    tags: [
      {
        id: 'tag-1',
        name: 'urgent',
        color: '#D64545',
        userId: 'user-1',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
      },
    ],
    subtasks: [],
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

function todoListResponse(overrides: Partial<todosApi.TodoListResponse> = {}): todosApi.TodoListResponse {
  return {
    data: [todoResponse()],
    meta: {
      page: 1,
      limit: 20,
      total: 1,
      totalPages: 1,
    },
    ...overrides,
  }
}

function subtaskResponse(overrides: Partial<Subtask> = {}): Subtask {
  return {
    id: 'sub-1',
    todoId: 'todo-1',
    title: 'Subtask 1',
    isCompleted: false,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    ...overrides,
  }
}

describe('Todos API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  describe('getTodos', () => {
    it('should call apiRequest with no params', async () => {
      mockApiRequest.mockResolvedValue(todoListResponse())
      const result = await todosApi.getTodos()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos')
      expect(result).toEqual(todoListResponse())
    })

    it('should build query string with all params', async () => {
      mockApiRequest.mockResolvedValue(todoListResponse())
      const params: todosApi.TodoListParams = {
        page: 2,
        limit: 10,
        status: 'pending',
        priority: 'high',
        categoryId: 'cat-1',
        tagId: 'tag-1',
        search: 'test',
        isPinned: true,
        isArchived: false,
        sortBy: 'dueDate',
        sortOrder: 'desc',
      }

      await todosApi.getTodos(params)

      expect(mockApiRequest).toHaveBeenCalledWith(
        '/api/v1/todos?page=2&limit=10&status=pending&priority=high&categoryId=cat-1&tagId=tag-1&search=test&isPinned=true&isArchived=false&sortBy=dueDate&sortOrder=desc'
      )
    })

    it('should omit undefined, null, and empty string values', async () => {
      mockApiRequest.mockResolvedValue(todoListResponse())
      const params: todosApi.TodoListParams = {
        page: 1,
        limit: 20,
        status: undefined,
        priority: null,
        categoryId: '',
        tagId: undefined,
      }

      await todosApi.getTodos(params)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos?page=1&limit=20')
    })

    it('should propagate apiRequest errors', async () => {
      const error = new ApiError('Failed to fetch todos', 500, ApiErrorCode.Server)
      mockApiRequest.mockRejectedValue(error)

      await expect(todosApi.getTodos()).rejects.toThrow(ApiError)
    })
  })

  describe('getTodo', () => {
    it('should fetch a single todo by id', async () => {
      mockApiRequest.mockResolvedValue(todoResponse({ id: 'todo-1' }))
      const result = await todosApi.getTodo('todo-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1')
      expect(result.id).toBe('todo-1')
    })

    it('should propagate not found errors', async () => {
      const error = new ApiError('Todo not found', 404, ApiErrorCode.NotFound)
      mockApiRequest.mockRejectedValue(error)

      await expect(todosApi.getTodo('nonexistent')).rejects.toThrow(ApiError)
    })
  })

  describe('createTodo', () => {
    it('should create a todo with all fields', async () => {
      const newTodo = todoResponse({ id: 'new-todo' })
      mockApiRequest.mockResolvedValue(newTodo)

      const data: todosApi.CreateTodoRequest = {
        title: 'New todo',
        description: 'Description',
        priority: 'high',
        dueDate: '2024-12-31T23:59:59Z',
        categoryId: 'cat-1',
        tagIds: ['tag-1', 'tag-2'],
        subtasks: [{ title: 'Subtask 1' }],
        isPinned: true,
      }

      const result = await todosApi.createTodo(data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos', {
        method: 'POST',
        body: data,
      })
      expect(result.id).toBe('new-todo')
    })

    it('should create todo with minimal required fields', async () => {
      mockApiRequest.mockResolvedValue(todoResponse())
      const data: todosApi.CreateTodoRequest = {
        title: 'Minimal todo',
        priority: 'medium',
      }

      await todosApi.createTodo(data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos', {
        method: 'POST',
        body: data,
      })
    })
  })

  describe('updateTodo', () => {
    it('should update a todo with PATCH', async () => {
      const updatedTodo = todoResponse({ title: 'Updated title' })
      mockApiRequest.mockResolvedValue(updatedTodo)

      const data: todosApi.UpdateTodoRequest = {
        title: 'Updated title',
        priority: 'high',
      }

      const result = await todosApi.updateTodo('todo-1', data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1', {
        method: 'PATCH',
        body: data,
      })
      expect(result.title).toBe('Updated title')
    })

    it('should allow partial updates with null values', async () => {
      mockApiRequest.mockResolvedValue(todoResponse({ categoryId: undefined }))
      const data: todosApi.UpdateTodoRequest = {
        categoryId: null,
        dueDate: null,
      }

      await todosApi.updateTodo('todo-1', data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1', {
        method: 'PATCH',
        body: data,
      })
    })
  })

  describe('deleteTodo', () => {
    it('should delete a todo', async () => {
      mockApiRequest.mockResolvedValue(undefined)

      await todosApi.deleteTodo('todo-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1', {
        method: 'DELETE',
      })
    })
  })

  describe('completeTodo', () => {
    it('should mark todo as complete', async () => {
      const completedTodo = todoResponse({ status: 'completed', completedAt: '2024-01-01T00:00:00Z' })
      mockApiRequest.mockResolvedValue(completedTodo)

      const result = await todosApi.completeTodo('todo-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1/complete', {
        method: 'POST',
      })
      expect(result.status).toBe('completed')
    })
  })

  describe('reopenTodo', () => {
    it('should reopen a completed todo', async () => {
      const reopenedTodo = todoResponse({ status: 'pending', completedAt: undefined })
      mockApiRequest.mockResolvedValue(reopenedTodo)

      const result = await todosApi.reopenTodo('todo-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1/reopen', {
        method: 'POST',
      })
      expect(result.status).toBe('pending')
    })
  })

  describe('archiveTodo', () => {
    it('should archive a todo', async () => {
      const archivedTodo = todoResponse({ isArchived: true })
      mockApiRequest.mockResolvedValue(archivedTodo)

      const result = await todosApi.archiveTodo('todo-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1/archive', {
        method: 'POST',
      })
      expect(result.isArchived).toBe(true)
    })
  })

  describe('unarchiveTodo', () => {
    it('should unarchive a todo', async () => {
      const unarchivedTodo = todoResponse({ isArchived: false })
      mockApiRequest.mockResolvedValue(unarchivedTodo)

      const result = await todosApi.unarchiveTodo('todo-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1/unarchive', {
        method: 'POST',
      })
      expect(result.isArchived).toBe(false)
    })
  })

  describe('pinTodo', () => {
    it('should pin a todo', async () => {
      const pinnedTodo = todoResponse({ isPinned: true })
      mockApiRequest.mockResolvedValue(pinnedTodo)

      const result = await todosApi.pinTodo('todo-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1/pin', {
        method: 'POST',
      })
      expect(result.isPinned).toBe(true)
    })
  })

  describe('unpinTodo', () => {
    it('should unpin a todo', async () => {
      const unpinnedTodo = todoResponse({ isPinned: false })
      mockApiRequest.mockResolvedValue(unpinnedTodo)

      const result = await todosApi.unpinTodo('todo-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1/unpin', {
        method: 'POST',
      })
      expect(result.isPinned).toBe(false)
    })
  })

  describe('restoreTodo', () => {
    it('should restore a soft-deleted todo', async () => {
      const restoredTodo = todoResponse({ deletedAt: undefined })
      mockApiRequest.mockResolvedValue(restoredTodo)

      const result = await todosApi.restoreTodo('todo-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1/restore', {
        method: 'POST',
      })
      expect(result.deletedAt).toBeUndefined()
    })
  })

  describe('permanentDeleteTodo', () => {
    it('should permanently delete a todo', async () => {
      mockApiRequest.mockResolvedValue(undefined)

      await todosApi.permanentDeleteTodo('todo-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1/permanent', {
        method: 'DELETE',
      })
    })
  })

  describe('Subtasks', () => {
    describe('getSubtasks', () => {
      it('should fetch subtasks for a todo', async () => {
        const subtasks = [subtaskResponse({ id: 'sub-1' }), subtaskResponse({ id: 'sub-2' })]
        mockApiRequest.mockResolvedValue(subtasks)

        const result = await todosApi.getSubtasks('todo-1')

        expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1/subtasks')
        expect(result).toHaveLength(2)
      })
    })

    describe('createSubtask', () => {
      it('should create a subtask', async () => {
        const newSubtask = subtaskResponse({ id: 'sub-new' })
        mockApiRequest.mockResolvedValue(newSubtask)

        const result = await todosApi.createSubtask('todo-1', 'New subtask')

        expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1/subtasks', {
          method: 'POST',
          body: { title: 'New subtask' },
        })
        expect(result.id).toBe('sub-new')
      })
    })

    describe('updateSubtask', () => {
      it('should update a subtask', async () => {
        const updatedSubtask = subtaskResponse({ isCompleted: true })
        mockApiRequest.mockResolvedValue(updatedSubtask)

        const result = await todosApi.updateSubtask('todo-1', 'sub-1', { isCompleted: true })

        expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1/subtasks/sub-1', {
          method: 'PATCH',
          body: { isCompleted: true },
        })
        expect(result.isCompleted).toBe(true)
      })

      it('should allow partial updates', async () => {
        mockApiRequest.mockResolvedValue(subtaskResponse({ title: 'Updated title' }))
        const result = await todosApi.updateSubtask('todo-1', 'sub-1', { title: 'Updated title' })

        expect(result.title).toBe('Updated title')
      })
    })

    describe('deleteSubtask', () => {
      it('should delete a subtask', async () => {
        mockApiRequest.mockResolvedValue(undefined)

        await todosApi.deleteSubtask('todo-1', 'sub-1')

        expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/todos/todo-1/subtasks/sub-1', {
          method: 'DELETE',
        })
      })
    })
  })

  describe('Type exports', () => {
    it('should export TodoListParams type', () => {
      const params: todosApi.TodoListParams = {
        page: 1,
        limit: 10,
        status: 'pending',
      }
      expect(params.page).toBe(1)
    })

    it('should export TodoListResponse type', () => {
      const response: todosApi.TodoListResponse = {
        data: [],
        meta: { page: 1, limit: 20, total: 0, totalPages: 0 },
      }
      expect(response.meta.page).toBe(1)
    })

    it('should export CreateTodoRequest type', () => {
      const data: todosApi.CreateTodoRequest = {
        title: 'Test',
        priority: 'high',
      }
      expect(data.title).toBe('Test')
    })

    it('should export UpdateTodoRequest type', () => {
      const data: todosApi.UpdateTodoRequest = {
        title: 'Updated',
        isArchived: true,
      }
      expect(data.isArchived).toBe(true)
    })
  })
})

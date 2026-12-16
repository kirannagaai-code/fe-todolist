import { describe, expect, it } from 'vitest'
import type {
  Todo,
  TodoPriority,
  TodoStatus,
  Category,
  Tag,
  Subtask,
  Reminder,
  UserThemePreference,
} from './domain'

describe('Domain Types', () => {
  describe('TodoPriority', () => {
    it('should accept valid priority values', () => {
      const priorities: TodoPriority[] = ['low', 'medium', 'high', 'urgent']
      priorities.forEach((p) => {
        expect(['low', 'medium', 'high', 'urgent']).toContain(p)
      })
    })

    it('should have exactly 4 priority levels', () => {
      const priorities: TodoPriority[] = ['low', 'medium', 'high', 'urgent']
      expect(priorities).toHaveLength(4)
    })
  })

  describe('TodoStatus', () => {
    it('should accept valid status values', () => {
      const statuses: TodoStatus[] = ['pending', 'inProgress', 'completed', 'cancelled']
      statuses.forEach((s) => {
        expect(['pending', 'inProgress', 'completed', 'cancelled']).toContain(s)
      })
    })

    it('should have exactly 4 status values', () => {
      const statuses: TodoStatus[] = ['pending', 'inProgress', 'completed', 'cancelled']
      expect(statuses).toHaveLength(4)
    })
  })

  describe('UserThemePreference', () => {
    it('should accept valid theme values', () => {
      const themes: UserThemePreference[] = ['light', 'dark']
      themes.forEach((t) => {
        expect(['light', 'dark']).toContain(t)
      })
    })
  })

  describe('Category', () => {
    it('should create a valid category object', () => {
      const category: Category = {
        id: 'cat-1',
        name: 'Work',
        color: '#6257E8',
        description: 'Work related tasks',
        userId: 'user-1',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
      }

      expect(category.id).toBe('cat-1')
      expect(category.name).toBe('Work')
      expect(category.color).toBe('#6257E8')
      expect(category.description).toBe('Work related tasks')
      expect(category.userId).toBe('user-1')
    })

    it('should allow optional fields to be omitted', () => {
      const category: Category = {
        id: 'cat-2',
        name: 'Personal',
        userId: 'user-1',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
      }

      expect(category.color).toBeUndefined()
      expect(category.description).toBeUndefined()
    })
  })

  describe('Tag', () => {
    it('should create a valid tag object', () => {
      const tag: Tag = {
        id: 'tag-1',
        name: 'urgent',
        color: '#D64545',
        userId: 'user-1',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
      }

      expect(tag.id).toBe('tag-1')
      expect(tag.name).toBe('urgent')
      expect(tag.color).toBe('#D64545')
    })

    it('should allow optional color to be omitted', () => {
      const tag: Tag = {
        id: 'tag-2',
        name: 'meeting',
        userId: 'user-1',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
      }

      expect(tag.color).toBeUndefined()
    })
  })

  describe('Subtask', () => {
    it('should create a valid subtask object', () => {
      const subtask: Subtask = {
        id: 'sub-1',
        todoId: 'todo-1',
        title: 'Complete proposal',
        isCompleted: false,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
      }

      expect(subtask.id).toBe('sub-1')
      expect(subtask.todoId).toBe('todo-1')
      expect(subtask.title).toBe('Complete proposal')
      expect(subtask.isCompleted).toBe(false)
    })

    it('should allow completed subtask', () => {
      const subtask: Subtask = {
        id: 'sub-2',
        todoId: 'todo-1',
        title: 'Review proposal',
        isCompleted: true,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
      }

      expect(subtask.isCompleted).toBe(true)
    })
  })

  describe('Reminder', () => {
    it('should create a valid reminder object', () => {
      const reminder: Reminder = {
        id: 'rem-1',
        todoId: 'todo-1',
        remindAt: '2024-12-31T23:59:59Z',
        isSent: false,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
      }

      expect(reminder.id).toBe('rem-1')
      expect(reminder.todoId).toBe('todo-1')
      expect(reminder.remindAt).toBe('2024-12-31T23:59:59Z')
      expect(reminder.isSent).toBe(false)
    })
  })

  describe('Todo', () => {
    const createMinimalTodo = (overrides: Partial<Todo> = {}): Todo => ({
      id: 'todo-1',
      userId: 'user-1',
      title: 'Test todo',
      status: 'pending',
      priority: 'medium',
      isPinned: false,
      isArchived: false,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-01-01T00:00:00Z',
      ...overrides,
    })

    it('should create a minimal valid todo', () => {
      const todo = createMinimalTodo()

      expect(todo.id).toBe('todo-1')
      expect(todo.title).toBe('Test todo')
      expect(todo.status).toBe('pending')
      expect(todo.priority).toBe('medium')
      expect(todo.isPinned).toBe(false)
      expect(todo.isArchived).toBe(false)
    })

    it('should allow all optional fields', () => {
      const todo: Todo = createMinimalTodo({
        description: 'Detailed description',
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
        subtasks: [
          {
            id: 'sub-1',
            todoId: 'todo-1',
            title: 'Subtask 1',
            isCompleted: false,
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z',
          },
        ],
        reminder: {
          id: 'rem-1',
          todoId: 'todo-1',
          remindAt: '2024-12-31T23:59:59Z',
          isSent: false,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z',
        },
        isPinned: true,
        isArchived: false,
        completedAt: '2024-12-31T23:59:59Z',
        deletedAt: '2024-12-31T23:59:59Z',
      })

      expect(todo.description).toBe('Detailed description')
      expect(todo.dueDate).toBe('2024-12-31T23:59:59Z')
      expect(todo.category?.name).toBe('Work')
      expect(todo.tags?.[0]?.name).toBe('urgent')
      expect(todo.subtasks?.[0]?.title).toBe('Subtask 1')
      expect(todo.reminder?.remindAt).toBe('2024-12-31T23:59:59Z')
      expect(todo.isPinned).toBe(true)
      expect(todo.completedAt).toBe('2024-12-31T23:59:59Z')
      expect(todo.deletedAt).toBe('2024-12-31T23:59:59Z')
    })

    it('should support all status values', () => {
      const statuses: Todo['status'][] = ['pending', 'inProgress', 'completed', 'cancelled']
      statuses.forEach((status) => {
        const todo = createMinimalTodo({ status })
        expect(todo.status).toBe(status)
      })
    })

    it('should support all priority values', () => {
      const priorities: Todo['priority'][] = ['low', 'medium', 'high', 'urgent']
      priorities.forEach((priority) => {
        const todo = createMinimalTodo({ priority })
        expect(todo.priority).toBe(priority)
      })
    })
  })

  describe('Type guards and utilities', () => {
    it('should correctly identify completed todo', () => {
      const todo = createMinimalTodo({ status: 'completed' })
      const isCompleted = todo.status === 'completed'
      expect(isCompleted).toBe(true)
    })

    it('should correctly identify pinned todo', () => {
      const todo = createMinimalTodo({ isPinned: true })
      expect(todo.isPinned).toBe(true)
    })

    it('should correctly identify archived todo', () => {
      const todo = createMinimalTodo({ isArchived: true })
      expect(todo.isArchived).toBe(true)
    })

    it('should correctly identify todo with subtasks', () => {
      const todo = createMinimalTodo({
        subtasks: [
          { id: 'sub-1', todoId: 'todo-1', title: 'Sub 1', isCompleted: false, createdAt: '', updatedAt: '' },
        ],
      })
      expect(todo.subtasks).toBeDefined()
      expect(todo.subtasks!.length).toBe(1)
    })

    it('should calculate subtask progress', () => {
      const todo = createMinimalTodo({
        subtasks: [
          { id: 'sub-1', todoId: 'todo-1', title: 'Sub 1', isCompleted: true, createdAt: '', updatedAt: '' },
          { id: 'sub-2', todoId: 'todo-1', title: 'Sub 2', isCompleted: false, createdAt: '', updatedAt: '' },
          { id: 'sub-3', todoId: 'todo-1', title: 'Sub 3', isCompleted: true, createdAt: '', updatedAt: '' },
        ],
      })

      const completed = todo.subtasks!.filter((s) => s.isCompleted).length
      const total = todo.subtasks!.length
      const progress = (completed / total) * 100

      expect(completed).toBe(2)
      expect(total).toBe(3)
      expect(progress).toBeCloseTo(66.67, 1)
    })

    function createMinimalTodo(overrides: Partial<Todo> = {}): Todo {
      return {
        id: 'todo-1',
        userId: 'user-1',
        title: 'Test todo',
        status: 'pending',
        priority: 'medium',
        isPinned: false,
        isArchived: false,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
        ...overrides,
      }
    }
  })
})
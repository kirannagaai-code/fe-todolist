import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import * as categoriesApi from './categories'
import { apiRequest } from './client'
import { ApiError, ApiErrorCode } from '../../types/api'
import type { Category } from '../../types/domain'

vi.mock('./client', () => ({
  apiRequest: vi.fn(),
}))

const mockApiRequest = vi.mocked(apiRequest)

function categoryResponse(overrides: Partial<Category> = {}): Category {
  return {
    id: 'cat-1',
    name: 'Work',
    color: '#6257E8',
    description: 'Work related tasks',
    userId: 'user-1',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    ...overrides,
  }
}

describe('Categories API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  describe('getCategories', () => {
    it('should fetch all categories', async () => {
      const categories = [categoryResponse({ id: 'cat-1' }), categoryResponse({ id: 'cat-2', name: 'Personal' })]
      mockApiRequest.mockResolvedValue(categories)

      const result = await categoriesApi.getCategories()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/categories')
      expect(result).toHaveLength(2)
    })

    it('should return empty array when no categories', async () => {
      mockApiRequest.mockResolvedValue([])

      const result = await categoriesApi.getCategories()

      expect(result).toEqual([])
    })

    it('should propagate errors', async () => {
      const error = new ApiError('Failed to fetch', 500, ApiErrorCode.Server)
      mockApiRequest.mockRejectedValue(error)

      await expect(categoriesApi.getCategories()).rejects.toThrow(ApiError)
    })
  })

  describe('getCategory', () => {
    it('should fetch a single category by id', async () => {
      mockApiRequest.mockResolvedValue(categoryResponse({ id: 'cat-1' }))
      const result = await categoriesApi.getCategory('cat-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/categories/cat-1')
      expect(result.id).toBe('cat-1')
    })

    it('should propagate not found errors', async () => {
      const error = new ApiError('Category not found', 404, ApiErrorCode.NotFound)
      mockApiRequest.mockRejectedValue(error)

      await expect(categoriesApi.getCategory('nonexistent')).rejects.toThrow(ApiError)
    })
  })

  describe('createCategory', () => {
    it('should create a category with all fields', async () => {
      const newCategory = categoryResponse({ id: 'cat-new', name: 'New Category' })
      mockApiRequest.mockResolvedValue(newCategory)

      const data: categoriesApi.CreateCategoryRequest = {
        name: 'New Category',
        color: '#FF0000',
        description: 'Description',
      }

      const result = await categoriesApi.createCategory(data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/categories', {
        method: 'POST',
        body: data,
      })
      expect(result.name).toBe('New Category')
    })

    it('should create category with minimal fields', async () => {
      mockApiRequest.mockResolvedValue(categoryResponse({ name: 'Minimal' }))
      const data: categoriesApi.CreateCategoryRequest = { name: 'Minimal' }

      await categoriesApi.createCategory(data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/categories', {
        method: 'POST',
        body: data,
      })
    })
  })

  describe('updateCategory', () => {
    it('should update a category with PATCH', async () => {
      const updatedCategory = categoryResponse({ name: 'Updated Name' })
      mockApiRequest.mockResolvedValue(updatedCategory)

      const data: categoriesApi.UpdateCategoryRequest = { name: 'Updated Name' }
      const result = await categoriesApi.updateCategory('cat-1', data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/categories/cat-1', {
        method: 'PATCH',
        body: data,
      })
      expect(result.name).toBe('Updated Name')
    })

    it('should allow partial updates', async () => {
      mockApiRequest.mockResolvedValue(categoryResponse({ color: '#FF0000' }))
      const data: categoriesApi.UpdateCategoryRequest = { color: '#FF0000' }

      const result = await categoriesApi.updateCategory('cat-1', data)

      expect(result.color).toBe('#FF0000')
    })
  })

  describe('deleteCategory', () => {
    it('should delete a category', async () => {
      mockApiRequest.mockResolvedValue(undefined)

      await categoriesApi.deleteCategory('cat-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/categories/cat-1', {
        method: 'DELETE',
      })
    })

    it('should propagate errors when category has todos', async () => {
      const error = new ApiError('Category has associated todos', 409, ApiErrorCode.Conflict)
      mockApiRequest.mockRejectedValue(error)

      await expect(categoriesApi.deleteCategory('cat-1')).rejects.toThrow(ApiError)
    })
  })

  describe('Type exports', () => {
    it('should export CreateCategoryRequest type', () => {
      const data: categoriesApi.CreateCategoryRequest = {
        name: 'Test',
        color: '#FF0000',
        description: 'Desc',
      }
      expect(data.name).toBe('Test')
    })

    it('should export UpdateCategoryRequest type', () => {
      const data: categoriesApi.UpdateCategoryRequest = { name: 'Updated' }
      expect(data.name).toBe('Updated')
    })
  })
})

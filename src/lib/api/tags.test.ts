import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest'
import * as tagsApi from './tags'
import { apiRequest } from './client'
import { ApiError, ApiErrorCode } from '../../types/api'
import type { Tag } from '../../types/domain'

vi.mock('./client', () => ({
  apiRequest: vi.fn(),
}))

const mockApiRequest = vi.mocked(apiRequest)

function tagResponse(overrides: Partial<Tag> = {}): Tag {
  return {
    id: 'tag-1',
    name: 'urgent',
    color: '#D64545',
    userId: 'user-1',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    ...overrides,
  }
}

describe('Tags API', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.resetAllMocks()
  })

  describe('getTags', () => {
    it('should fetch all tags', async () => {
      const tags = [tagResponse({ id: 'tag-1' }), tagResponse({ id: 'tag-2', name: 'meeting' })]
      mockApiRequest.mockResolvedValue(tags)

      const result = await tagsApi.getTags()

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/tags')
      expect(result).toHaveLength(2)
    })

    it('should return empty array when no tags', async () => {
      mockApiRequest.mockResolvedValue([])

      const result = await tagsApi.getTags()

      expect(result).toEqual([])
    })
  })

  describe('getTag', () => {
    it('should fetch a single tag by id', async () => {
      mockApiRequest.mockResolvedValue(tagResponse({ id: 'tag-1' }))
      const result = await tagsApi.getTag('tag-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/tags/tag-1')
      expect(result.id).toBe('tag-1')
    })
  })

  describe('createTag', () => {
    it('should create a tag with all fields', async () => {
      const newTag = tagResponse({ id: 'tag-new', name: 'new-tag' })
      mockApiRequest.mockResolvedValue(newTag)

      const data: tagsApi.CreateTagRequest = {
        name: 'new-tag',
        color: '#FF0000',
      }

      const result = await tagsApi.createTag(data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/tags', {
        method: 'POST',
        body: data,
      })
      expect(result.name).toBe('new-tag')
    })

    it('should create tag with minimal fields', async () => {
      mockApiRequest.mockResolvedValue(tagResponse({ name: 'minimal' }))
      const data: tagsApi.CreateTagRequest = { name: 'minimal' }

      await tagsApi.createTag(data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/tags', {
        method: 'POST',
        body: data,
      })
    })
  })

  describe('updateTag', () => {
    it('should update a tag with PATCH', async () => {
      const updatedTag = tagResponse({ name: 'updated-tag' })
      mockApiRequest.mockResolvedValue(updatedTag)

      const data: tagsApi.UpdateTagRequest = { name: 'updated-tag' }
      const result = await tagsApi.updateTag('tag-1', data)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/tags/tag-1', {
        method: 'PATCH',
        body: data,
      })
      expect(result.name).toBe('updated-tag')
    })

    it('should allow partial updates', async () => {
      mockApiRequest.mockResolvedValue(tagResponse({ color: '#00FF00' }))
      const data: tagsApi.UpdateTagRequest = { color: '#00FF00' }

      const result = await tagsApi.updateTag('tag-1', data)

      expect(result.color).toBe('#00FF00')
    })
  })

  describe('deleteTag', () => {
    it('should delete a tag', async () => {
      mockApiRequest.mockResolvedValue(undefined)

      await tagsApi.deleteTag('tag-1')

      expect(mockApiRequest).toHaveBeenCalledWith('/api/v1/tags/tag-1', {
        method: 'DELETE',
      })
    })
  })
})

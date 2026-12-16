import { apiRequest } from './client'
import type { Tag } from '../../types/domain'

export interface CreateTagRequest {
  name: string
  color?: string
}

export interface UpdateTagRequest {
  name?: string
  color?: string
}

export async function getTags(): Promise<Tag[]> {
  return apiRequest<Tag[]>('/api/v1/tags')
}

export async function getTag(tagId: string): Promise<Tag> {
  return apiRequest<Tag>(`/api/v1/tags/${tagId}`)
}

export async function createTag(data: CreateTagRequest): Promise<Tag> {
  return apiRequest<Tag>('/api/v1/tags', {
    method: 'POST',
    body: data,
  })
}

export async function updateTag(tagId: string, data: UpdateTagRequest): Promise<Tag> {
  return apiRequest<Tag>(`/api/v1/tags/${tagId}`, {
    method: 'PATCH',
    body: data,
  })
}

export async function deleteTag(tagId: string): Promise<void> {
  return apiRequest<void>(`/api/v1/tags/${tagId}`, {
    method: 'DELETE',
  })
}

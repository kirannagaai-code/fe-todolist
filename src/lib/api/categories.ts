import { apiRequest } from './client'
import type { Category } from '../../types/domain'

export interface CreateCategoryRequest {
  name: string
  color?: string
  description?: string
}

export interface UpdateCategoryRequest {
  name?: string
  color?: string
  description?: string
}

export async function getCategories(): Promise<Category[]> {
  return apiRequest<Category[]>('/api/v1/categories')
}

export async function getCategory(categoryId: string): Promise<Category> {
  return apiRequest<Category>(`/api/v1/categories/${categoryId}`)
}

export async function createCategory(data: CreateCategoryRequest): Promise<Category> {
  return apiRequest<Category>('/api/v1/categories', {
    method: 'POST',
    body: data,
  })
}

export async function updateCategory(categoryId: string, data: UpdateCategoryRequest): Promise<Category> {
  return apiRequest<Category>(`/api/v1/categories/${categoryId}`, {
    method: 'PATCH',
    body: data,
  })
}

export async function deleteCategory(categoryId: string): Promise<void> {
  return apiRequest<void>(`/api/v1/categories/${categoryId}`, {
    method: 'DELETE',
  })
}

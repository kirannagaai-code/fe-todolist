import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '../../../lib/query/queryKeys'
import {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
  type CreateCategoryRequest,
  type UpdateCategoryRequest,
} from '../../../lib/api/categories'
import type { Category } from '../../../types/domain'

export function useCategories() {
  return useQuery({
    queryKey: queryKeys.categories.list(),
    queryFn: getCategories,
    staleTime: 5 * 60 * 1000,
  })
}

export function useCategory(categoryId: string) {
  return useQuery({
    queryKey: queryKeys.categories.detail(categoryId),
    queryFn: () => getCategory(categoryId),
    enabled: !!categoryId,
    staleTime: 5 * 60 * 1000,
  })
}

export function useCreateCategory() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateCategoryRequest) => createCategory(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.categories.list() })
    },
  })
}

export function useUpdateCategory() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ categoryId, data }: { categoryId: string; data: UpdateCategoryRequest }) =>
      updateCategory(categoryId, data),
    onMutate: async ({ categoryId, data }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.categories.detail(categoryId) })
      await queryClient.cancelQueries({ queryKey: queryKeys.categories.list() })

      const previousCategory = queryClient.getQueryData<Category>(queryKeys.categories.detail(categoryId))

      queryClient.setQueryData<Category>(queryKeys.categories.detail(categoryId), (old) =>
        old ? { ...old, ...data, updatedAt: new Date().toISOString() } : old
      )

      return { previousCategory, categoryId }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousCategory) {
        queryClient.setQueryData(queryKeys.categories.detail(context.categoryId), context.previousCategory)
      }
    },
    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.categories.detail(variables.categoryId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.categories.list() })
    },
  })
}

export function useDeleteCategory() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (categoryId: string) => deleteCategory(categoryId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.categories.list() })
    },
  })
}

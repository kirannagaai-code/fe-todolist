import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '../../../lib/query/queryKeys'
import {
  getTags,
  getTag,
  createTag,
  updateTag,
  deleteTag,
} from '../../../lib/api/tags'
import type { Tag } from '../../../types/domain'

export function useTags() {
  return useQuery({
    queryKey: queryKeys.tags.list(),
    queryFn: getTags,
    staleTime: 5 * 60 * 1000,
  })
}

export function useTag(tagId: string) {
  return useQuery({
    queryKey: queryKeys.tags.list(),
    queryFn: () => getTag(tagId),
    enabled: !!tagId,
    staleTime: 5 * 60 * 1000,
  })
}

export function useCreateTag() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Parameters<typeof createTag>[0]) => createTag(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tags.list() })
    },
  })
}

export function useUpdateTag() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ tagId, data }: { tagId: string; data: Parameters<typeof updateTag>[1] }) =>
      updateTag(tagId, data),
    onMutate: async ({ tagId, data }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.tags.list() })

      const previousTags = queryClient.getQueryData<Tag[]>(queryKeys.tags.list())

      queryClient.setQueryData<Tag[]>(queryKeys.tags.list(), (old) =>
        old?.map((tag) => (tag.id === tagId ? { ...tag, ...data, updatedAt: new Date().toISOString() } : tag))
      )

      return { previousTags }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousTags) {
        queryClient.setQueryData(queryKeys.tags.list(), context.previousTags)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tags.list() })
    },
  })
}

export function useDeleteTag() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (tagId: string) => deleteTag(tagId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.tags.list() })
    },
  })
}

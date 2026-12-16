import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '../../../lib/query/queryKeys'
import {
  getTodos,
  getTodo,
  createTodo,
  updateTodo,
  deleteTodo,
  completeTodo,
  reopenTodo,
  archiveTodo,
  unarchiveTodo,
  pinTodo,
  unpinTodo,
  restoreTodo,
  permanentDeleteTodo,
  type TodoListParams,
} from '../../../lib/api/todos'
import type { Todo } from '../../../types/domain'

type TodoListResponse = {
  data: Todo[]
  meta: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

type PreviousLists = Array<[readonly unknown[], TodoListResponse]>

export function useTodos(params: TodoListParams = {}) {
  return useQuery({
    queryKey: [...queryKeys.todos.lists(), params] as const,
    queryFn: () => getTodos(params),
    staleTime: 30_000,
  })
}

export function useTodo(todoId: string) {
  return useQuery({
    queryKey: queryKeys.todos.detail(todoId),
    queryFn: () => getTodo(todoId),
    enabled: !!todoId,
    staleTime: 30_000,
  })
}

export function useCreateTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Parameters<typeof createTodo>[0]) => createTodo(data),
    onSuccess: (newTodo) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() })
      queryClient.setQueryData(queryKeys.todos.detail(newTodo.id), newTodo)
    },
  })
}

export function useUpdateTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ todoId, data }: { todoId: string; data: Parameters<typeof updateTodo>[1] }) =>
      updateTodo(todoId, data),
    onMutate: async ({ todoId, data }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.detail(todoId) })
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.lists() })

      const previousTodo = queryClient.getQueryData<Todo>(queryKeys.todos.detail(todoId))
      const previousLists = queryClient.getQueriesData({ queryKey: queryKeys.todos.lists() }) as unknown as PreviousLists

      queryClient.setQueryData<Todo>(queryKeys.todos.detail(todoId), (old) =>
        old ? { ...old, ...data, updatedAt: new Date().toISOString() } : old
      )

      previousLists.forEach(([key]) => {
        queryClient.setQueryData(key, (old: TodoListResponse) => ({
          ...old,
          data: old.data.map((todo: Todo) =>
            todo.id === todoId ? { ...todo, ...data, updatedAt: new Date().toISOString() } : todo
          ),
        }))
      })

      return { previousTodo, previousLists }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousTodo) {
        queryClient.setQueryData(queryKeys.todos.detail(context.previousTodo.id), context.previousTodo)
      }
      if (context?.previousLists) {
        context.previousLists.forEach(([key, list]) => {
          queryClient.setQueryData(key, list)
        })
      }
    },
    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.detail(variables.todoId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() })
    },
  })
}

export function useDeleteTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (todoId: string) => deleteTodo(todoId),
    onSuccess: (_data, todoId) => {
      queryClient.removeQueries({ queryKey: queryKeys.todos.detail(todoId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() })
    },
  })
}

export function useCompleteTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (todoId: string) => completeTodo(todoId),
    onMutate: async (todoId) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.detail(todoId) })
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.lists() })

      const previousTodo = queryClient.getQueryData<Todo>(queryKeys.todos.detail(todoId))
      const previousLists = queryClient.getQueriesData({ queryKey: queryKeys.todos.lists() }) as unknown as PreviousLists

      queryClient.setQueryData<Todo>(queryKeys.todos.detail(todoId), (old) =>
        old
          ? {
              ...old,
              status: 'completed' as const,
              completedAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }
          : old
      )

      previousLists.forEach(([key]) => {
        queryClient.setQueryData(key, (old: TodoListResponse) => ({
          ...old,
          data: old.data.map((todo: Todo) =>
            todo.id === todoId
              ? {
                  ...todo,
                  status: 'completed' as const,
                  completedAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                }
              : todo
          ),
        }))
      })

      return { previousTodo, previousLists }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousTodo) {
        queryClient.setQueryData(queryKeys.todos.detail(context.previousTodo.id), context.previousTodo)
      }
      if (context?.previousLists) {
        context.previousLists.forEach(([key, list]) => {
          queryClient.setQueryData(key, list)
        })
      }
    },
    onSettled: (_data, _error, todoId) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.detail(todoId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() })
    },
  })
}

export function useReopenTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (todoId: string) => reopenTodo(todoId),
    onMutate: async (todoId) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.detail(todoId) })
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.lists() })

      const previousTodo = queryClient.getQueryData<Todo>(queryKeys.todos.detail(todoId))
      const previousLists = queryClient.getQueriesData({ queryKey: queryKeys.todos.lists() }) as unknown as PreviousLists

      queryClient.setQueryData<Todo>(queryKeys.todos.detail(todoId), (old) =>
        old
          ? {
              ...old,
              status: 'pending' as const,
              completedAt: undefined,
              updatedAt: new Date().toISOString(),
            }
          : old
      )

      previousLists.forEach(([key]) => {
        queryClient.setQueryData(key, (old: TodoListResponse) => ({
          ...old,
          data: old.data.map((todo: Todo) =>
            todo.id === todoId
              ? {
                  ...todo,
                  status: 'pending' as const,
                  completedAt: undefined,
                  updatedAt: new Date().toISOString(),
                }
              : todo
          ),
        }))
      })

      return { previousTodo, previousLists }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousTodo) {
        queryClient.setQueryData(queryKeys.todos.detail(context.previousTodo.id), context.previousTodo)
      }
      if (context?.previousLists) {
        context.previousLists.forEach(([key, list]) => {
          queryClient.setQueryData(key, list)
        })
      }
    },
    onSettled: (_data, _error, todoId) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.detail(todoId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() })
    },
  })
}

export function useArchiveTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (todoId: string) => archiveTodo(todoId),
    onMutate: async (todoId) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.detail(todoId) })
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.lists() })

      const previousTodo = queryClient.getQueryData<Todo>(queryKeys.todos.detail(todoId))
      const previousLists = queryClient.getQueriesData({ queryKey: queryKeys.todos.lists() }) as unknown as PreviousLists

      queryClient.setQueryData<Todo>(queryKeys.todos.detail(todoId), (old) =>
        old ? { ...old, isArchived: true, updatedAt: new Date().toISOString() } : old
      )

      previousLists.forEach(([key]) => {
        queryClient.setQueryData(key, (old: TodoListResponse) => ({
          ...old,
          data: old.data.map((todo: Todo) =>
            todo.id === todoId ? { ...todo, isArchived: true, updatedAt: new Date().toISOString() } : todo
          ),
        }))
      })

      return { previousTodo, previousLists }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousTodo) {
        queryClient.setQueryData(queryKeys.todos.detail(context.previousTodo.id), context.previousTodo)
      }
      if (context?.previousLists) {
        context.previousLists.forEach(([key, list]) => {
          queryClient.setQueryData(key, list)
        })
      }
    },
    onSettled: (_data, _error, todoId) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.detail(todoId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() })
    },
  })
}

export function useUnarchiveTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (todoId: string) => unarchiveTodo(todoId),
    onMutate: async (todoId) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.detail(todoId) })
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.lists() })

      const previousTodo = queryClient.getQueryData<Todo>(queryKeys.todos.detail(todoId))
      const previousLists = queryClient.getQueriesData({ queryKey: queryKeys.todos.lists() }) as unknown as PreviousLists

      queryClient.setQueryData<Todo>(queryKeys.todos.detail(todoId), (old) =>
        old ? { ...old, isArchived: false, updatedAt: new Date().toISOString() } : old
      )

      previousLists.forEach(([key]) => {
        queryClient.setQueryData(key, (old: TodoListResponse) => ({
          ...old,
          data: old.data.map((todo: Todo) =>
            todo.id === todoId ? { ...todo, isArchived: false, updatedAt: new Date().toISOString() } : todo
          ),
        }))
      })

      return { previousTodo, previousLists }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousTodo) {
        queryClient.setQueryData(queryKeys.todos.detail(context.previousTodo.id), context.previousTodo)
      }
      if (context?.previousLists) {
        context.previousLists.forEach(([key, list]) => {
          queryClient.setQueryData(key, list)
        })
      }
    },
    onSettled: (_data, _error, todoId) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.detail(todoId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() })
    },
  })
}

export function usePinTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (todoId: string) => pinTodo(todoId),
    onMutate: async (todoId) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.detail(todoId) })
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.lists() })

      const previousTodo = queryClient.getQueryData<Todo>(queryKeys.todos.detail(todoId))
      const previousLists = queryClient.getQueriesData({ queryKey: queryKeys.todos.lists() }) as unknown as PreviousLists

      queryClient.setQueryData<Todo>(queryKeys.todos.detail(todoId), (old) =>
        old ? { ...old, isPinned: true, updatedAt: new Date().toISOString() } : old
      )

      previousLists.forEach(([key]) => {
        queryClient.setQueryData(key, (old: TodoListResponse) => ({
          ...old,
          data: old.data.map((todo: Todo) =>
            todo.id === todoId ? { ...todo, isPinned: true, updatedAt: new Date().toISOString() } : todo
          ),
        }))
      })

      return { previousTodo, previousLists }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousTodo) {
        queryClient.setQueryData(queryKeys.todos.detail(context.previousTodo.id), context.previousTodo)
      }
      if (context?.previousLists) {
        context.previousLists.forEach(([key, list]) => {
          queryClient.setQueryData(key, list)
        })
      }
    },
    onSettled: (_data, _error, todoId) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.detail(todoId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() })
    },
  })
}

export function useUnpinTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (todoId: string) => unpinTodo(todoId),
    onMutate: async (todoId) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.detail(todoId) })
      await queryClient.cancelQueries({ queryKey: queryKeys.todos.lists() })

      const previousTodo = queryClient.getQueryData<Todo>(queryKeys.todos.detail(todoId))
      const previousLists = queryClient.getQueriesData({ queryKey: queryKeys.todos.lists() }) as unknown as PreviousLists

      queryClient.setQueryData<Todo>(queryKeys.todos.detail(todoId), (old) =>
        old ? { ...old, isPinned: false, updatedAt: new Date().toISOString() } : old
      )

      previousLists.forEach(([key]) => {
        queryClient.setQueryData(key, (old: TodoListResponse) => ({
          ...old,
          data: old.data.map((todo: Todo) =>
            todo.id === todoId ? { ...todo, isPinned: false, updatedAt: new Date().toISOString() } : todo
          ),
        }))
      })

      return { previousTodo, previousLists }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousTodo) {
        queryClient.setQueryData(queryKeys.todos.detail(context.previousTodo.id), context.previousTodo)
      }
      if (context?.previousLists) {
        context.previousLists.forEach(([key, list]) => {
          queryClient.setQueryData(key, list)
        })
      }
    },
    onSettled: (_data, _error, todoId) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.detail(todoId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() })
    },
  })
}

export function useRestoreTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (todoId: string) => restoreTodo(todoId),
    onSuccess: (_data, todoId) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.detail(todoId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() })
    },
  })
}

export function usePermanentDeleteTodo() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (todoId: string) => permanentDeleteTodo(todoId),
    onSuccess: (_data, todoId) => {
      queryClient.removeQueries({ queryKey: queryKeys.todos.detail(todoId) })
      queryClient.invalidateQueries({ queryKey: queryKeys.todos.lists() })
    },
  })
}

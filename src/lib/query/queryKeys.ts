export const queryKeys = {
  todos: {
    all: ['todos'] as const,
    lists: () => [...queryKeys.todos.all, 'list'] as const,
    list: (params?: Record<string, unknown>) => [...queryKeys.todos.lists(), params ?? {}] as const,
    detail: (todoId: string) => [...queryKeys.todos.all, 'detail', todoId] as const,
  },
  dashboard: {
    all: ['dashboard'] as const,
    summary: () => [...queryKeys.dashboard.all, 'summary'] as const,
    today: () => [...queryKeys.dashboard.all, 'today'] as const,
    upcoming: () => [...queryKeys.dashboard.all, 'upcoming'] as const,
    overdue: () => [...queryKeys.dashboard.all, 'overdue'] as const,
  },
  categories: {
    all: ['categories'] as const,
    list: () => [...queryKeys.categories.all, 'list'] as const,
    detail: (categoryId: string) => [...queryKeys.categories.all, 'detail', categoryId] as const,
  },
  tags: {
    all: ['tags'] as const,
    list: () => [...queryKeys.tags.all, 'list'] as const,
  },
  reminders: {
    all: ['reminders'] as const,
  },
  notifications: {
    all: ['notifications'] as const,
    list: (params?: Record<string, unknown>) => [...queryKeys.notifications.all, 'list', params ?? {}] as const,
    unreadCount: () => [...queryKeys.notifications.all, 'unreadCount'] as const,
  },
  activity: {
    all: ['activity'] as const,
    forTodo: (todoId: string) => [...queryKeys.activity.all, 'todo', todoId] as const,
  },
  auth: {
    me: ['auth', 'me'] as const,
  },
} as const

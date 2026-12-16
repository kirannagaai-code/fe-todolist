import { createBrowserRouter, Navigate, RouterProvider, type RouteObject } from 'react-router-dom'
import type { ReactElement } from 'react'
import { ErrorBoundary } from '../providers/ErrorBoundary'
import { RouteError } from '../routes/RouteError'
import { NotFoundPage } from '../pages/NotFoundPage'
import { AppLayout } from '../../components/shared/AppLayout'
import { DevShowcasePage } from '../../features/dev/DevShowcasePage'
import { LoginPage } from '../../features/auth/pages/LoginPage'
import { RegisterPage } from '../../features/auth/pages/RegisterPage'
import { DashboardPage } from '../../features/dashboard/pages/DashboardPage'
import { TodosPage } from '../../features/todos/pages/TodosPage'
import { TodayPage } from '../../features/todos/pages/TodayPage'
import { UpcomingPage } from '../../features/todos/pages/UpcomingPage'
import { CompletedPage } from '../../features/todos/pages/CompletedPage'
import { NewTodoPage } from '../../features/todos/pages/NewTodoPage'
import { TodoDetailPage } from '../../features/todos/pages/TodoDetailPage'
import { CategoriesPage } from '../../features/categories/pages/CategoriesPage'
import { SettingsPage } from '../../features/settings/pages/SettingsPage'
import { ProtectedRoute, PublicOnlyRoute } from './ProtectedRoute'

const layoutChildren: RouteObject[] = [
  { index: true, element: <Navigate to="/todos" replace /> },
  { path: 'dashboard', element: <DashboardPage /> },
  { path: 'todos', element: <TodosPage /> },
  { path: 'todos/today', element: <TodayPage /> },
  { path: 'todos/upcoming', element: <UpcomingPage /> },
  { path: 'todos/completed', element: <CompletedPage /> },
  { path: 'todos/new', element: <NewTodoPage /> },
  { path: 'todos/:todoId', element: <TodoDetailPage /> },
  { path: 'categories', element: <CategoriesPage /> },
  { path: 'settings', element: <SettingsPage /> },
  ...(import.meta.env.DEV ? [{ path: 'dev/showcase', element: <DevShowcasePage /> }] : []),
  { path: '*', element: <NotFoundPage /> },
]

const routes: RouteObject[] = [
  {
    path: '/login',
    element: <PublicOnlyRoute />,
    children: [{ index: true, element: <LoginPage /> }],
  },
  {
    path: '/register',
    element: <PublicOnlyRoute />,
    children: [{ index: true, element: <RegisterPage /> }],
  },
  {
    path: '/',
    element: <ProtectedRoute />,
    errorElement: <RouteError />,
    children: [
      { element: <AppLayout />, children: layoutChildren },
    ],
  },
]

const router = createBrowserRouter(routes)

export function AppRouter(): ReactElement {
  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  )
}

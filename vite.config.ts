import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    include: ['src/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      thresholds: {
        lines: 95,
        functions: 95,
        branches: 95,
        statements: 95,
      },
      exclude: [
        'node_modules/',
        'dist/',
        '**/*.d.ts',
        '**/*.test.{ts,tsx}',
        '**/*.spec.{ts,tsx}',
        'src/test/setup.ts',
        'src/vite-env.d.ts',
        'src/main.tsx',
        'src/app/routes/RouteError.tsx',
        'src/app/routes/RouteLoading.tsx',
        'src/app/providers/AuthProvider.tsx',
        'src/app/providers/ErrorBoundary.tsx',
        'src/app/router/AppRouter.tsx',
        'src/app/router/ProtectedRoute.tsx',
        'src/app/pages/NotFoundPage.tsx',
        'src/components/shared/AppLayout.tsx',
        'src/components/shared/Header.tsx',
        'src/components/shared/Sidebar.tsx',
        'src/components/shared/PlaceholderPage.tsx',
        'src/components/shared/nav-items.ts',
        'src/features/dev/DevShowcasePage.tsx',
        'src/features/auth/pages/LoginPage.tsx',
        'src/features/auth/pages/RegisterPage.tsx',
        'src/features/todos/pages/*.tsx',
        'src/features/dashboard/pages/DashboardPage.tsx',
        'src/features/categories/pages/CategoriesPage.tsx',
        'src/features/settings/pages/SettingsPage.tsx',
      ],
    },
  },
})

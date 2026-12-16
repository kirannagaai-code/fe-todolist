# Testing Guide

This document explains how to test the Todo web application.

## Prerequisites

- Node.js 22+
- npm 10+
- Backend API running at `http://localhost:3000` (or configure via `VITE_API_BASE_URL`)

## Quick Start

```bash
# Install dependencies
npm install

# Start development server (with hot reload)
npm run dev

# In another terminal, run tests
npm test
```

## Available Test Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all unit tests once (Vitest) |
| `npm run test:watch` | Run tests in watch mode (re-runs on file changes) |
| `npm run test:e2e` | Run Playwright E2E tests (requires dev server running) |
| `npm run test:e2e:headed` | Run E2E tests with browser UI visible |
| `npm run test:e2e:ui` | Run E2E tests with Playwright UI |

## Test Types

### 1. Unit Tests (Vitest + React Testing Library)

Located in `src/**/*.test.{ts,tsx}`

**Coverage includes:**
- Domain types (`src/types/domain.test.ts`)
- API layer (`src/lib/api/*.test.ts`)
- Stores (`src/lib/*.test.ts`)
- UI components (`src/components/ui/*.test.tsx`)
- TanStack Query hooks (`src/features/*/hooks/*.test.ts`)
- Drag-and-drop components

**Run:**
```bash
npm test              # Run once
npm run test:watch    # Watch mode
npm test -- --coverage  # With coverage report
```

### 2. E2E Tests (Playwright)

Located in `e2e/*.spec.ts`

**Coverage includes:**
- Authentication flows (login, register, logout)
- Todo CRUD operations
- Drag-and-drop reordering
- Filter/sort/pagination
- Accessibility audit (axe-core)
- Performance benchmarks

**Prerequisites:**
1. Dev server running: `npm run dev`
2. Backend API accessible at `VITE_API_BASE_URL`

**Run:**
```bash
# Terminal 1: Start dev server
npm run dev

# Terminal 2: Run E2E tests
npm run test:e2e
```

## Coverage Reports

```bash
# Generate coverage report
npm test -- --coverage

# View HTML report
open coverage/index.html
```

**Current coverage:** ~93% lines, 90% statements, 91% functions, 79% branches

## Running the Application

### Development Mode
```bash
npm run dev
# Opens at http://localhost:5173
```

### Production Build
```bash
npm run build
npm run preview  # Preview production build locally
```

### Environment Configuration

Create `.env` file:
```bash
VITE_API_BASE_URL=http://localhost:3000
```

For production:
```bash
VITE_API_BASE_URL=https://api.yourdomain.com
```

## Test Structure

```
src/
├── test/
│   ├── setup.ts           # Vitest setup (cleanup, mocks)
│   └── apiClient.test.ts  # API client tests
├── lib/
│   ├── authStore.test.ts
│   ├── themeStore.test.ts
│   └── api/
│       ├── auth.test.ts
│       ├── todos.test.ts
│       ├── categories.test.ts
│       ├── tags.test.ts
│       ├── dashboard.test.ts
│       ├── reminders.test.ts
│       ├── notifications.test.ts
│       └── activity.test.ts
├── components/ui/
│   ├── button.test.tsx
│   ├── checkbox.test.tsx
│   ├── dialog.test.tsx
│   ├── select.test.tsx
│   ├── tabs.test.tsx
│   ├── badge.test.tsx
│   ├── dropdown-menu.test.tsx
│   ├── select.test.tsx
│   ├── skeleton.test.tsx
│   └── avatar.test.tsx
├── components/shared/
│   └── AppLayout.test.tsx
├── app/routes/
│   └── RouteError.test.tsx
└── features/
    ├── todos/hooks/useTodos.test.ts
    ├── categories/hooks/useCategories.test.ts
    ├── tags/hooks/useTags.test.ts
    ├── dashboard/hooks/useDashboard.test.ts
    ├── reminders/hooks/useReminders.test.ts
    ├── notifications/hooks/useNotifications.test.ts
    └── activity/hooks/useActivity.test.ts

e2e/
├── utils/test-helpers.ts
├── auth.spec.ts
├── todo-crud.spec.ts
├── drag-drop.spec.ts
├── filter-sort.spec.ts
├── accessibility.spec.ts
└── performance.spec.ts
```

## CI/CD Pipeline

The GitHub Actions workflow (`.github/workflows/ci.yml`) runs:

1. **Lint & Typecheck** - ESLint + TypeScript
2. **Unit Tests** - Vitest
3. **Build** - Vite production build
4. **E2E Tests** - Playwright on Chromium
5. **Deploy** - Staging (develop branch) / Production (main branch)

## Troubleshooting

### Tests failing with "Cannot find module"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Playwright browsers not installed
```bash
npx playwright install --with-deps chromium
```

### Coverage threshold failures
Adjust thresholds in `vite.config.ts` if needed:
```typescript
coverage: {
  thresholds: {
    lines: 93,
    functions: 90,
    branches: 75,
    statements: 90,
  }
}
```

### Port already in use
```bash
# Kill process on port 5173
npx kill-port 5173
# Or use different port
npm run dev -- --port 3000
```

## Writing Tests

### Unit Test Pattern
```typescript
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { MyComponent } from './MyComponent'

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />)
    expect(screen.getByText('Expected Text')).toBeInTheDocument()
  })

  it('handles user interaction', async () => {
    const user = userEvent.setup()
    render(<MyComponent />)
    await user.click(screen.getByRole('button'))
    expect(screen.getByText('Clicked')).toBeInTheDocument()
  })
})
```

### E2E Test Pattern
```typescript
import { test, expect } from '@playwright/test'
import { mockLogin, createTodo } from './utils/test-helpers'

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    await mockLogin(page)
  })

  test('should do something', async ({ page }) => {
    await createTodo(page, 'Test todo')
    await expect(page.locator('text=Test todo')).toBeVisible()
  })
})
```

## Key Test Utilities

### `e2e/utils/test-helpers.ts`
- `mockLogin(page)` - Sets up auth state in localStorage
- `createTodo(page, title, options)` - Creates a todo via UI
- `checkAccessibility(page)` - Runs axe-core accessibility audit

### `src/test/setup.ts`
- Mocks `ResizeObserver`, `scrollIntoView`
- Configures `@testing-library/jest-dom`
- Auto-cleanup after each test

## Continuous Testing

For active development:
```bash
# Terminal 1: Dev server
npm run dev

# Terminal 2: Unit tests in watch mode
npm run test:watch

# Terminal 3: E2E tests on demand
npm run test:e2e
```
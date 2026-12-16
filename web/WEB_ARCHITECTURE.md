# Web Architecture

## Stack decisions
- React + TypeScript + Vite.
- React Router for route handling.
- Tailwind CSS + shadcn/ui + Radix UI for styling/components.
- TanStack Query for API/server state.
- Zustand for limited client state (sidebar, transient UI preferences).
- React Hook Form + Zod for forms.
- dnd-kit for drag-and-drop.
- Recharts for charts.
- Vitest + React Testing Library; Playwright for browser E2E.

## Suggested structure
```text
src/
  app/
    router/
    providers/
  components/
    ui/                 # shadcn/ui generated/customized primitives
    shared/
  features/
    auth/
    dashboard/
    todos/
    categories/
    settings/
  hooks/
  lib/
    api/
    query/
    utils/
  styles/
  types/
  main.tsx
```

## Data flow
Page/component → feature hook → TanStack Query → API client → `/api/v1`.

Use query keys consistently. Invalidate or update relevant queries after mutations. Avoid duplicating fetched todos in Zustand.

## Authentication
Keep access-token handling aligned with the backend contract. Prefer a backend-supported secure HttpOnly refresh cookie for browser sessions. If the backend uses a different flow, document the threat model and avoid storing long-lived secrets in localStorage.

## Responsive shell
- Desktop/laptop: sidebar + top navigation + content region.
- Tablet: collapsible sidebar/navigation rail.
- Mobile browser: compact top bar and mobile navigation pattern.
- Use CSS grid/flex and responsive utilities, not separate duplicated pages.

## Component strategy
Use shadcn/ui as a source-managed component foundation. Add local domain components such as `TodoCard`, `TodoRow`, `PriorityBadge`, `StatusBadge`, `SubtaskList` and `TodoFilters`.

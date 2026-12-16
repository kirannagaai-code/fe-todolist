# Web App Setup

The responsive React web application lives at the **repository root** (this folder).
The `web/`, `mobile/` and `shared/` folders are documentation only, not source code.

## Prerequisites

- Node.js 22+ and npm
- Backend API reachable (default `http://localhost:3000`)

## Quick start

```bash
npm install
npm run dev        # start dev server on http://localhost:5173
```

Copy `.env.example` to `.env` and adjust `VITE_API_BASE_URL` if your API runs elsewhere.
`VITE_` variables are public configuration only — never put secrets in them.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Vite dev server with HMR |
| `npm run build` | Type check (`tsc -b`) + production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | TypeScript strict build-only type check |
| `npm run lint` | ESLint over the whole project |
| `npm run lint:fix` | ESLint with autofix |
| `npm test` | Run all Vitest unit tests once |
| `npm run test:watch` | Vitest in watch mode |
| `npm run format` | Prettier write |
| `npm run format:check` | Prettier check |

## Stack

React 19 + TypeScript (strict) + Vite, React Router v7, TanStack Query v5,
Zustand v5 (client-only UI state), dnd-kit, Tailwind CSS (Phase 02+),
Vitest + React Testing Library.

## Folder structure

```text
src/
  app/            # router, providers, app-level pages (404)
  components/
    ui/           # shadcn/ui primitives (Phase 02)
    shared/       # cross-feature components
  features/       # auth, dashboard, todos, categories, settings
  hooks/
  lib/
    api/          # fetch client, timeout, normalized ApiError
    query/        # QueryClient, query key conventions
    utils/
  styles/         # global CSS; design tokens land in Phase 02
  types/          # api + domain types
  test/           # vitest setup and sample tests
```

## Notes

- The template pinned TypeScript to 7.0 but `typescript-eslint` requires `<6.1.0`,
  so the project uses TypeScript 5.9.
- ESLint (flat config) + Prettier replace the template's default linter.
- Design tokens and component variants: see `WEB_DESIGN.md`.
- Component showcase (dev only): `npm run dev` → `http://localhost:5173/dev/showcase`.

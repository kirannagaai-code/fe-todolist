# Web Phase 06 – API Integration, State and Forms

## Goal
Connect all web features to the Todo backend consistently.

## Tasks
1. Configure TanStack Query provider and query key conventions.
2. Implement typed API functions per feature.
3. Add auth/session lifecycle and protected routes.
4. Handle access-token refresh according to backend contract.
5. Implement query loading, error, retry and empty behaviour.
6. Implement mutation invalidation or carefully scoped optimistic updates.
7. Use Zustand only for client UI state.
8. Use React Hook Form + Zod for registration, login and todo forms.
9. Add pagination, search, filter and sort query integration.
10. Add safe logout and expired-session handling.

## Acceptance criteria
- No duplicated server state in Zustand.
- API errors map to user-friendly messages.
- Mutations handle pending/success/failure states.
- Search/filter state is reflected in URL where appropriate.
- Authentication failure redirects safely without redirect loops.

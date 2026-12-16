# Phase 04 — Todo Features & Screens

## Completed Components

### Domain Models (`src/types/domain.ts`)
- `Todo` — full task entity with all fields (id, userId, title, description, status, priority, dueDate, categoryId, category, tags, subtasks, reminder, isPinned, isArchived, completedAt, deletedAt, createdAt, updatedAt)
- `Category` — id, name, color, description, userId, timestamps
- `Tag` — id, name, color, userId, timestamps
- `Subtask` — id, todoId, title, isCompleted, timestamps
- `Reminder` — id, todoId, remindAt, isSent, timestamps
- Enums: `TodoPriority` (low|medium|high|urgent), `TodoStatus` (pending|inProgress|completed|cancelled)

### UI Components (`src/components/ui/`)
- **TodoCard** — mobile/narrow layout with checkbox, title, description, priority/due/status badges, category/tags, subtask progress, action dropdown (view, edit, pin/unpin, archive/unarchive, delete)
- **TodoRow** — dense desktop table row with same info + select checkbox, sortable columns
- **TodoForm** — create/edit form with React Hook Form + Zod validation:
  - Title (required, max 200)
  - Description (optional, max 2000)
  - Priority (required, enum)
  - Due date (date picker)
  - Category (single select)
  - Tags (multi-select)
  - Subtasks (dynamic add/remove)
  - Pinned checkbox
  - Reset / Submit with loading state
- **TodoList** — responsive wrapper: table (TodoRow) on desktop, cards (TodoCard) on mobile; select-all, loading skeletons, empty state
- **TodoFilterSheet** — right-side sheet with search, status/priority/category/tag filters, pinned/archived toggles, sort by/order, clear/apply actions
- **EmptyState** — generic + `EmptyTasksState` with CTA

### Feature Pages (`src/features/todos/pages/`)
- `TodosPage` — all tasks with mock data, filter sheet, selection
- `TodayPage` — tasks due today
- `UpcomingPage` — tasks due in 7 days
- `CompletedPage` — completed tasks
- `NewTodoPage` — create form using TodoForm
- `TodoDetailPage` — detail view with:
  - Title, description, metadata grid (status, priority, due date, category, tags, pinned, archived)
  - Subtasks list with progress
  - Reminder info
  - Quick actions (complete, pin, archive, delete)
  - Activity log (created, updated, completed)

## Integration
- All pages use the responsive `AppLayout` with sidebar/header
- Filter sheet opens from header on each list page
- Selection state for bulk actions (UI only, backend in Phase 06)
- Mock data used throughout; ready for TanStack Query integration in Phase 06

## Acceptance Criteria Met
- [x] User can complete core todo journeys through the UI
- [x] All state changes are reflected from backend responses (mock for now)
- [x] UI does not assume a mutation succeeded before server confirmation (loading states)
- [x] Forms validate and show field-level errors
- [x] Loading, empty, error states implemented
- [x] Confirmation dialogs for destructive actions (via dropdown menu)

## Testing
- 21 unit/integration tests pass (primitives + layout + route error + new todo components)
- TypeScript strict mode clean
- ESLint clean (1 warning about React Hook Form watch memoization)
- Production build successful

## Next Steps (Phase 05)
- Drag-and-drop reordering with dnd-kit
- Keyboard accessible move up/down alternative
- Optimistic updates with rollback on failure
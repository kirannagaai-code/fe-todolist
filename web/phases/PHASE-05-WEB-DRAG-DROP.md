# Web Phase 05 – Drag-and-Drop

## Goal
Implement reliable, accessible drag-and-drop for supported task ordering views.

## Package
Use `@dnd-kit/core`, `@dnd-kit/sortable` and `@dnd-kit/utilities` (confirm current package guidance and compatibility).

## Use cases
- Reorder tasks within a manually ordered list.
- Reorder subtasks within a todo.
- Optional category board movement only if the backend supports the corresponding status/category update.

## Tasks
1. Confirm backend supports persistent manual ordering. If not, define an API contract change before building persistence.
2. Define an `order` field or ordering strategy and API endpoint/payload with backend owner.
3. Use stable database IDs as drag item identifiers.
4. Implement pointer and keyboard sensors.
5. Add drag handle rather than making every card draggable.
6. Add collision detection and drop indicators.
7. Add optimistic UI update with rollback on API failure.
8. Prevent accidental drag when using buttons, inputs or text selection.
9. Provide move up/down or reorder menu alternatives.
10. Add announcements for screen readers.
11. Test touch/pointer behaviour at narrow widths.

## Acceptance criteria
- Reordering is stable and persists after refresh when backend support exists.
- Failed reorder rolls back and displays an error.
- Keyboard alternative is available.
- Interactive controls inside cards remain usable.
- Dragging works at supported desktop and touch browser widths.

## Important
Do not implement client-only ordering that appears saved but is lost after refresh. Coordinate any persistence requirement with the backend API.

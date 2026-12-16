# Web Component Catalog

## Foundation components
Button, IconButton, Input, Textarea, Select, Checkbox, Switch, Badge, Avatar, Card, Dialog, Drawer/Sheet, DropdownMenu, Tooltip, Tabs, Toast/Sonner, Skeleton, Separator and Pagination.

## Domain components
- `TodoCard`: mobile/narrow layout.
- `TodoRow`: dense desktop list layout.
- `TodoForm`: create/edit form.
- `TodoStatusBadge`
- `TodoPriorityBadge`
- `CategoryChip`
- `TagChip`
- `SubtaskList`
- `TodoFilters`
- `TodoSearch`
- `TodoSortMenu`
- `TodoBulkActions`
- `DashboardSummaryCard`
- `EmptyState`
- `ErrorState`
- `ConfirmDeleteDialog`

## Component requirements
Each component must document:
- Purpose and intended usage.
- Props and TypeScript types.
- Variants and states.
- Responsive behaviour.
- Keyboard and screen-reader behaviour.
- Tests for non-trivial interactions.

## Drag-and-drop
Use dnd-kit sortable primitives for task reordering. Use stable IDs, clear drag handles, keyboard sensor support and visual drop indicators. Provide move-up/move-down actions as a non-drag alternative.

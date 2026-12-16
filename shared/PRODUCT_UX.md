# Shared Product UX and Screen Inventory

## Product goal
A simple, colourful, responsive Todo application for personal task management. Web and mobile share capabilities and terminology while adapting layouts to each platform.

## Primary navigation / information architecture
- Dashboard
- My Tasks / All Todos
- Today
- Upcoming
- Completed
- Categories
- Settings / Profile

On web, use a sidebar on larger screens and a compact navigation pattern on narrow screens. On mobile, use bottom tabs for primary destinations and stack navigation for details/forms.

## Core user journeys
1. Register or sign in.
2. View dashboard summary.
3. Create a todo with title, description, priority, due date, category and optional subtasks.
4. View and update todo details.
5. Complete, reopen, archive, pin, delete and restore a todo.
6. Organize tasks by category and tags.
7. Search, filter, sort and paginate task lists.
8. Reorder tasks using drag-and-drop where the view supports ordering.
9. View upcoming and overdue tasks.
10. Update profile and preferences.

## Screen inventory – shared behaviour
| Screen | Main content | Key states |
|---|---|---|
| Sign in | Email, password | Loading, validation, error |
| Register | Name, email, password | Loading, validation, error |
| Dashboard | Summary cards, today, upcoming | Loading, empty, error |
| Todo list | Search, filters, sort, task rows/cards | Loading, empty, error, populated |
| Todo detail | Description, dates, priority, subtasks, activity | Loading, not found, populated |
| Create/edit todo | Form fields and save/cancel | Dirty, validation, saving |
| Categories | Category list and management | Empty, populated |
| Completed | Completed task list | Empty, populated |
| Settings | Profile, preferences, logout | Loading, saving, error |

## Visual direction
Use a friendly, modern productivity aesthetic:
- Colourful but restrained semantic colour palette.
- Neutral surfaces for most content.
- Colour accents for priority, category and status.
- Clear typography and generous spacing.
- Rounded cards and consistent iconography.
- Avoid using colour alone to convey status; pair it with text/icon.

## Todo card content
- Title
- Optional description preview
- Status
- Priority
- Due date
- Category/labels
- Pin indicator
- Subtask progress where applicable
- Context actions

## Interaction rules
- Confirm destructive permanent deletion.
- Soft delete should provide a clear recovery path.
- Save actions show progress and prevent accidental duplicate submission.
- Preserve form values after recoverable API errors.
- Provide undo or confirmation for reorder operations where practical.
- Dragging must not be the only way to reorder; provide move up/down or an accessible reorder menu.

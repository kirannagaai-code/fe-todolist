# Web Phase 04 – Todo Features and Screens

## Goal
Implement the web UI for the core Todo workflows.

## Screens
- Dashboard
- All todos
- Today
- Upcoming
- Completed
- Todo create/edit
- Todo detail
- Categories
- Settings/profile

## Tasks
1. Implement typed domain models matching backend API contract.
2. Build TodoCard and TodoRow responsive variants.
3. Build create/edit form with title, description, priority, due date, category, tags and subtasks.
4. Add status, priority and due-date displays.
5. Add complete/reopen, pin, archive, delete and restore actions.
6. Add category and tag management screens.
7. Add loading, empty, error and success states.
8. Add confirmation for destructive actions.
9. Ensure form values survive recoverable API failures.

## Acceptance criteria
- User can complete core todo journeys through the UI.
- All state changes are reflected from backend responses.
- UI does not assume a mutation succeeded before server confirmation.
- Forms validate and show field-level errors.

# Bug Report

| Field | Detail |
|---|---|
| **Bug ID** | BUG-001 |
| **Bug Title** | "+" (Add Task) icon is missing on the "In Progress" and "Completed" columns |
| **Reported By** | Prathik S |
| **Date Reported** | 2026-08-19 |
| **Application** | To Do Kanban |
| **URL / Environment** | http://localhost:5173 (local dev server) |
| **Module** | Kanban Board |
| **Severity** | Medium |
| **Priority** | Medium |
| **Status** | Fixed |
| **Date Fixed** | 2026-08-19 |

## Description
On the Kanban board, the "+" (add task) icon is visible only in the header of the
**To Do** column. The **In Progress** and **Completed** columns do not display this
icon, so there is no way to add a task directly into those columns from the board UI.

## Pre-conditions
- The application is running locally and reachable at http://localhost:5173.
- The board has loaded with its three default columns: To Do, In Progress, Completed.

## Steps to Reproduce
1. Go to the application at http://localhost:5173.
2. Observe the header row of each of the three columns: **To Do**, **In Progress**,
   **Completed**.
3. Note that a "+" icon is present in the **To Do** column header, next to the task
   count badge.
4. Look at the **In Progress** and **Completed** column headers — no "+" icon is
   present in either.

## Expected Result
The "+" icon that is present in the **To Do** column header should also be present
in the **In Progress** and **Completed** column headers, allowing a task to be added
directly to any column.

## Actual Result
The "+" icon present in the **To Do** column header is **not present** in the
**In Progress** or **Completed** column headers.

## Evidence / Root Cause (for developer reference)
In `src/components/Board.tsx`, the `onAddTask` handler is passed to the `Column`
component only when `column.id === 'todo'`:

```tsx
// src/components/Board.tsx:44
onAddTask={column.id === 'todo' ? onAddTask : undefined}
```

`Column.tsx` only renders the "+" button when `onAddTask` is truthy
(`src/components/Column.tsx`, `{onAddTask && (...)}`), so the button is
conditionally omitted for the other two columns by design, not by a rendering
defect.

## Suggested Fix
Render the "+" button on all three columns, and pass each column's own `status`
through to the add-task handler so a task created from "In Progress" or
"Completed" is created directly in that column instead of always defaulting to
"To Do".

## Resolution
Fixed by:
- `src/components/Board.tsx` — the "+" handler is now passed to every column
  (`onAddTask={() => onAddTask(column.id)}`), instead of only `todo`.
- `src/hooks/useTasks.ts` — `addTask` now accepts a `status` parameter
  (defaulting to `'todo'`) so a task created from a given column's "+" button
  is created directly with that column's status.
- `src/App.tsx` — tracks which column's "+" was clicked (`newTaskStatus`) and
  passes it through to `addTask` on save.

Verified: all three columns now render an identical "+" button at the same
position (same x/y offset, size, and style), and creating a task from the
"In Progress" or "Completed" "+" button creates the task with that column's
status directly, confirmed via automated browser test (no console errors).

## Attachments
- N/A (add screenshots of the To Do column header vs. In Progress / Completed
  column headers here if available)

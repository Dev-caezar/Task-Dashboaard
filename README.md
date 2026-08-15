# Task Board

A small internal task management dashboard: create, edit, delete, and re-status tasks, with filtering by status. Built for the frontend intern case study.

## Technologies used

- **React 18 + TypeScript** — component structure and type-safe state/props.
- **Vite** — dev server and build tooling.
- **Tailwind CSS** — styling, using a small custom token set (colors/fonts) defined in `tailwind.config.js`.
- **localStorage** — stands in for a backend API (see "Data handling" below). No external runtime dependencies beyond React.

## Setup instructions

```bash
npm install
npm run dev       # starts a local dev server (usually http://localhost:5173)
```

Other scripts:

```bash
npm run build      # type-checks with tsc, then builds a production bundle to dist/
npm run preview    # serves the production build locally
```

Requires Node.js 18+.

## Project structure

```
src/
  types.ts              // Task, TaskStatus, TaskInput, filter types
  data/mockTasks.ts      // seed data used on first run
  hooks/useTasks.ts      // owns task state + CRUD + persistence
  components/
    FilterBar.tsx        // status filter pills
    TaskCard.tsx          // single task, status select, edit/delete
    TaskList.tsx          // grid of TaskCards + empty state
    TaskForm.tsx           // modal used for both create and edit
  App.tsx                 // wires state, filtering, and the modal together
```

## Data handling / API integration

Tasks are persisted to `localStorage` under the key `task-dashboard:tasks`, wrapped in the `useTasks` hook. On first load (no saved data yet), the app seeds itself from `src/data/mockTasks.ts`.

This was a deliberate simplification for a 3-hour scope, but the hook is written so the rest of the app doesn't know or care where the data comes from — `App.tsx` and every component just call `addTask`, `updateTask`, `deleteTask`, `setStatus` and read `tasks`. To swap in a real API:

1. Replace the body of `useTasks` with `fetch`/`axios` calls (`GET /tasks`, `POST /tasks`, `PATCH /tasks/:id`, `DELETE /tasks/:id`).
2. Add loading/error state to the hook's return value.
3. Everything downstream (`App.tsx`, `TaskList`, `TaskCard`, `TaskForm`) needs no changes, since they only depend on the hook's interface, not its implementation.

## State management

State lives in one place: the `useTasks` hook, called once in `App.tsx`. `App` also holds small pieces of local UI state (active filter, which task is being edited, whether the modal is open) via `useState`. Given the app's size, prop drilling one level down to `TaskList`/`TaskCard` was simpler and more transparent than reaching for Context or an external state library — there's no scenario here where state needs to be read from more than two component levels away.

## Assumptions

- Single user, no auth — this is an "internal tool," so there's no login flow or per-user task ownership.
- One flat list of tasks rather than a Kanban board with drag-and-drop; status changes happen via a dropdown on each card. This was a scope trade-off (see below).
- Due dates are stored as plain `YYYY-MM-DD` strings (no timezone handling), which is enough for a due-date-by-day use case.
- Deleting a task is immediate after a native `confirm()` dialog rather than a custom modal, to keep the interaction simple.

## Challenges encountered

- **Scope vs. polish**: the brief allows either a flat filtered list or a drag-and-drop Kanban board. Given the 3-hour budget, a filtered list with a status dropdown covers all the required functionality (view, filter, change status) with far less complexity and edge-case handling (drag reordering, touch support, accessibility for drag interactions) than a full Kanban implementation.
- **Designing something that didn't look like a generic admin template**: leaned into an "index card on a board" visual metaphor (dotted paper background, colored status tab on each card, monospace date/status labels) to give the interface some character without adding real complexity.
- **Keeping the form component dumb**: `TaskForm` is used for both create and edit by passing `initialTask: Task | null`. The trickiest part was making sure its internal state resets correctly when switching from editing one task to creating a new one, without the modal needing to fully unmount — solved with a `useEffect` keyed on `initialTask`.

## What I'd improve with more time

- Swap `localStorage` for a real backend (small Express/JSON-server API or similar), with loading and error states in the UI.
- Drag-and-drop between status columns (Kanban view) as an alternative to the dropdown, probably as a view toggle rather than a replacement.
- Sorting and a text search box alongside the status filter.
- Toast notifications for create/update/delete instead of relying on the modal closing / card disappearing as the only feedback.
- Basic test coverage (Vitest + React Testing Library) for `useTasks` and the form's validation.
- Replace the native `confirm()` on delete with a proper confirmation dialog component, and add undo instead of a hard delete.
- Persist the active filter to the URL (query param) so a filtered view is shareable/bookmarkable.

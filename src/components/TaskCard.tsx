import type { Task, TaskStatus } from '../types'
import { STATUSES } from '../types'

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onStatusChange: (id: string, status: TaskStatus) => void
}

const statusStyles: Record<TaskStatus, { tab: string; badgeBg: string; badgeText: string }> = {
  Todo: { tab: 'bg-todo', badgeBg: 'bg-todo-bg', badgeText: 'text-todo' },
  'In Progress': { tab: 'bg-progress', badgeBg: 'bg-progress-bg', badgeText: 'text-progress' },
  Completed: { tab: 'bg-done', badgeBg: 'bg-done-bg', badgeText: 'text-done' },
}

function formatDueDate(dueDate: string): string {
  const date = new Date(`${dueDate}T00:00:00`)
  if (Number.isNaN(date.getTime())) return dueDate
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

function isOverdue(task: Task): boolean {
  if (task.status === 'Completed') return false
  const due = new Date(`${task.dueDate}T00:00:00`)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return due < today
}

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const styles = statusStyles[task.status]
  const overdue = isOverdue(task)

  return (
    <div className="group relative rounded-lg border border-line bg-card shadow-card transition-transform hover:-translate-y-0.5">
      <div className={`absolute left-4 top-0 h-1.5 w-10 rounded-b ${styles.tab}`} aria-hidden="true" />

      <div className="flex h-full flex-col gap-3 p-4 pt-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-base font-semibold leading-snug text-ink">
            {task.title}
          </h3>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wide ${styles.badgeBg} ${styles.badgeText}`}
          >
            {task.status}
          </span>
        </div>

        {task.description && (
          <p className="font-body text-sm leading-relaxed text-ink/70">{task.description}</p>
        )}

        <div className="mt-auto flex items-center justify-between pt-2">
          <span
            className={[
              'font-mono text-xs',
              overdue ? 'font-semibold text-rust' : 'text-ink/50',
            ].join(' ')}
          >
            {overdue ? 'Overdue · ' : 'Due '}
            {formatDueDate(task.dueDate)}
          </span>
        </div>

        <div className="flex items-center gap-2 border-t border-line pt-3">
          <label className="sr-only" htmlFor={`status-${task.id}`}>
            Change status for {task.title}
          </label>
          <select
            id={`status-${task.id}`}
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value as TaskStatus)}
            className="flex-1 rounded-md border border-line bg-paper px-2 py-1.5 font-body text-sm text-ink focus:border-ink"
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <button
            onClick={() => onEdit(task)}
            className="rounded-md border border-line px-2.5 py-1.5 font-body text-sm text-ink/70 transition-colors hover:border-ink/40 hover:text-ink"
            aria-label={`Edit ${task.title}`}
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="rounded-md border border-line px-2.5 py-1.5 font-body text-sm text-rust/80 transition-colors hover:border-rust hover:text-rust"
            aria-label={`Delete ${task.title}`}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

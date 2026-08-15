import { useEffect, useState } from 'react'
import type { Task, TaskInput, TaskStatus } from '../types'
import { STATUSES } from '../types'

interface TaskFormProps {
  initialTask: Task | null 
  onSave: (input: TaskInput) => void
  onClose: () => void
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10)
}

const emptyForm: TaskInput = {
  title: '',
  description: '',
  status: 'Todo',
  dueDate: todayISO(),
}

export function TaskForm({ initialTask, onSave, onClose }: TaskFormProps) {
  const [form, setForm] = useState<TaskInput>(initialTask ?? emptyForm)
  const [titleError, setTitleError] = useState<string | null>(null)

  useEffect(() => {
    setForm(initialTask ?? emptyForm)
    setTitleError(null)
  }, [initialTask])

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title.trim()) {
      setTitleError('Give the task a title.')
      return
    }
    onSave({ ...form, title: form.title.trim() })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-form-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-xl border border-line bg-card p-6 shadow-pin"
      >
        <div className="mb-5 flex items-start justify-between">
          <h2 id="task-form-title" className="font-display text-xl font-semibold text-ink">
            {initialTask ? 'Edit task' : 'New task'}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-md px-2 py-1 text-ink/50 hover:bg-paper hover:text-ink"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="title" className="mb-1 block font-body text-sm font-medium text-ink">
              Title
            </label>
            <input
              id="title"
              type="text"
              value={form.title}
              onChange={(e) => {
                setForm({ ...form, title: e.target.value })
                if (titleError) setTitleError(null)
              }}
              placeholder="e.g. Write launch email"
              className="w-full rounded-md border border-line bg-paper px-3 py-2 font-body text-sm text-ink focus:border-ink"
              autoFocus
            />
            {titleError && <p className="mt-1 font-body text-xs text-rust">{titleError}</p>}
          </div>

          <div>
            <label htmlFor="description" className="mb-1 block font-body text-sm font-medium text-ink">
              Description
            </label>
            <textarea
              id="description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Optional details"
              rows={3}
              className="w-full resize-none rounded-md border border-line bg-paper px-3 py-2 font-body text-sm text-ink focus:border-ink"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="status" className="mb-1 block font-body text-sm font-medium text-ink">
                Status
              </label>
              <select
                id="status"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as TaskStatus })}
                className="w-full rounded-md border border-line bg-paper px-3 py-2 font-body text-sm text-ink focus:border-ink"
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="dueDate" className="mb-1 block font-body text-sm font-medium text-ink">
                Due date
              </label>
              <input
                id="dueDate"
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="w-full rounded-md border border-line bg-paper px-3 py-2 font-body text-sm text-ink focus:border-ink"
              />
            </div>
          </div>

          <div className="mt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-line px-4 py-2 font-body text-sm font-medium text-ink/70 hover:text-ink"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-ink px-4 py-2 font-body text-sm font-medium text-paper hover:bg-ink/90"
            >
              {initialTask ? 'Save changes' : 'Add task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

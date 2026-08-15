import { useMemo, useState } from 'react'
import { useTasks } from './hooks/useTasks'
import { TaskList } from './components/TaskList'
import { FilterBar } from './components/FilterBar'
import { TaskForm } from './components/TaskForm'
import { FILTER_ALL, STATUSES, type StatusFilter, type Task } from './types'

export default function App() {
  const { tasks, addTask, updateTask, deleteTask, setStatus } = useTasks()
  const [filter, setFilter] = useState<StatusFilter>(FILTER_ALL)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  const filteredTasks = useMemo(() => {
    if (filter === FILTER_ALL) return tasks
    return tasks.filter((task) => task.status === filter)
  }, [tasks, filter])

  const counts = useMemo(() => {
    const base = { [FILTER_ALL]: tasks.length } as Record<StatusFilter, number>
    for (const status of STATUSES) {
      base[status] = tasks.filter((t) => t.status === status).length
    }
    return base
  }, [tasks])

  function openCreateForm() {
    setEditingTask(null)
    setIsFormOpen(true)
  }

  function openEditForm(task: Task) {
    setEditingTask(task)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingTask(null)
  }

  function handleSave(input: Parameters<typeof addTask>[0]) {
    if (editingTask) {
      updateTask(editingTask.id, input)
    } else {
      addTask(input)
    }
    closeForm()
  }

  function handleDelete(id: string) {
    const task = tasks.find((t) => t.id === id)
    if (!task) return
    if (window.confirm(`Delete "${task.title}"? This can't be undone.`)) {
      deleteTask(id)
    }
  }

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-rust">Internal tool</p>
            <h1 className="font-display text-3xl font-bold text-ink sm:text-4xl">Task Board</h1>
            <p className="mt-1 font-body text-sm text-ink/60">
              {tasks.length} task{tasks.length === 1 ? '' : 's'} tracked across the team.
            </p>
          </div>
          <button
            onClick={openCreateForm}
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-ink px-4 py-2.5 font-body text-sm font-semibold text-paper shadow-card transition-colors hover:bg-ink/90 sm:self-auto"
          >
            <span className="text-base leading-none">+</span> New task
          </button>
        </header>

        <div className="mb-6">
          <FilterBar active={filter} onChange={setFilter} counts={counts} />
        </div>

        <TaskList
          tasks={filteredTasks}
          onEdit={openEditForm}
          onDelete={handleDelete}
          onStatusChange={setStatus}
        />
      </div>

      {isFormOpen && (
        <TaskForm initialTask={editingTask} onSave={handleSave} onClose={closeForm} />
      )}
    </div>
  )
}

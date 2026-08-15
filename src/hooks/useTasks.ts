import { useEffect, useState } from 'react'
import type { Task, TaskInput } from '../types'
import { mockTasks } from '../data/mockTasks'

const STORAGE_KEY = 'task-dashboard:tasks'

function loadInitialTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw) as Task[]
  } catch {
  }
  return mockTasks
}

function makeId(): string {
  return `t-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadInitialTasks)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  function addTask(input: TaskInput) {
    const newTask: Task = {
      ...input,
      id: makeId(),
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [newTask, ...prev])
  }

  function updateTask(id: string, input: TaskInput) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...input } : task)),
    )
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  function setStatus(id: string, status: Task['status']) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task)),
    )
  }

  return { tasks, addTask, updateTask, deleteTask, setStatus }
}

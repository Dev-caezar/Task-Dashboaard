export type TaskStatus = 'Todo' | 'In Progress' | 'Completed'

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  dueDate: string 
  createdAt: string
}

export type TaskInput = Omit<Task, 'id' | 'createdAt'>

export const STATUSES: TaskStatus[] = ['Todo', 'In Progress', 'Completed']

export const FILTER_ALL = 'All' as const
export type StatusFilter = TaskStatus | typeof FILTER_ALL

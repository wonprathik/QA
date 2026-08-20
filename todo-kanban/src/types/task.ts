export type Priority = 'low' | 'medium' | 'high'

export type Status = 'todo' | 'in-progress' | 'completed'

export interface Task {
  id: string
  title: string
  description: string
  priority: Priority
  tags: string[]
  dueDate: string | null
  status: Status
  createdAt: string
}

export const COLUMNS: { id: Status; title: string }[] = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'completed', title: 'Completed' },
]

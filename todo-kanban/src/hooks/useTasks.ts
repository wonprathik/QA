import { v4 as uuid } from 'uuid'
import { useLocalStorage } from './useLocalStorage'
import type { Status, Task } from '../types/task'

export type TaskInput = Omit<Task, 'id' | 'createdAt' | 'status'>

const STORAGE_KEY = 'kanban-tasks'

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(STORAGE_KEY, [])

  const addTask = (input: TaskInput, status: Status = 'todo') => {
    const task: Task = {
      ...input,
      id: uuid(),
      status,
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [...prev, task])
  }

  const updateTask = (id: string, input: TaskInput) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...input } : task)),
    )
  }

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  // beforeTaskId identifies the task the moved task should land in front of, rather than a
  // numeric index — a numeric index would be relative to whatever subset is currently
  // visible under active filters, which can silently corrupt the order of hidden tasks.
  const moveTask = (id: string, status: Status, beforeTaskId?: string) => {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === id)
      if (!task) return prev

      const rest = prev.filter((t) => t.id !== id)
      const moved: Task = { ...task, status }

      const insertAt =
        beforeTaskId === undefined
          ? -1
          : rest.findIndex((t) => t.id === beforeTaskId)

      if (insertAt === -1) {
        return [...rest, moved]
      }
      return [...rest.slice(0, insertAt), moved, ...rest.slice(insertAt)]
    })
  }

  return { tasks, addTask, updateTask, deleteTask, moveTask }
}

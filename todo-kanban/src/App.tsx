import { useMemo, useState } from 'react'
import { Board } from './components/Board'
import { FilterBar } from './components/FilterBar'
import { TaskModal } from './components/TaskModal'
import { useTasks } from './hooks/useTasks'
import type { Priority, Status, Task } from './types/task'

function App() {
  const { tasks, addTask, updateTask, deleteTask, moveTask } = useTasks()
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [newTaskStatus, setNewTaskStatus] = useState<Status>('todo')

  const [search, setSearch] = useState('')
  const [priority, setPriority] = useState<Priority | 'all'>('all')
  // '' means "no tag filter" — safe as a sentinel since trimmed/filtered tags can never be empty
  const [tag, setTag] = useState('')

  const allTags = useMemo(() => {
    const set = new Set<string>()
    tasks.forEach((t) => t.tags.forEach((tag) => set.add(tag)))
    return Array.from(set).sort()
  }, [tasks])

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        !search ||
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase())
      const matchesPriority = priority === 'all' || task.priority === priority
      const matchesTag = !tag || task.tags.includes(tag)
      return matchesSearch && matchesPriority && matchesTag
    })
  }, [tasks, search, priority, tag])

  const openNewTaskModal = (status: Status) => {
    setEditingTask(null)
    setNewTaskStatus(status)
    setModalOpen(true)
  }

  const openEditTaskModal = (task: Task) => {
    setEditingTask(task)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingTask(null)
  }

  const handleSave = (input: Parameters<typeof addTask>[0]) => {
    if (editingTask) {
      updateTask(editingTask.id, input)
    } else {
      addTask(input, newTaskStatus)
    }
    closeModal()
  }

  const handleDelete = () => {
    if (editingTask) {
      deleteTask(editingTask.id)
    }
    closeModal()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-6 py-5 shadow-sm">
        <h1 className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-white">
          <span className="text-2xl">📋</span>
          To Do Kanban
        </h1>
      </header>

      <main className="flex flex-1 flex-col px-6 py-6">
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          priority={priority}
          onPriorityChange={setPriority}
          tag={tag}
          onTagChange={setTag}
          allTags={allTags}
        />

        <Board
          tasks={filteredTasks}
          onTaskClick={openEditTaskModal}
          onAddTask={openNewTaskModal}
          onMoveTask={moveTask}
        />
      </main>

      {modalOpen && (
        <TaskModal
          task={editingTask}
          onSave={handleSave}
          onDelete={editingTask ? handleDelete : undefined}
          onClose={closeModal}
        />
      )}
    </div>
  )
}

export default App

import { Droppable } from '@hello-pangea/dnd'
import type { Status, Task } from '../types/task'
import { TaskCard } from './TaskCard'

interface ColumnProps {
  status: Status
  title: string
  tasks: Task[]
  onTaskClick: (task: Task) => void
  onAddTask?: () => void
}

const columnTheme: Record<
  Status,
  { bg: string; ring: string; badge: string; bar: string; dropBg: string }
> = {
  todo: {
    bg: 'bg-blue-50/70',
    ring: 'ring-blue-200/70',
    badge: 'bg-blue-100 text-blue-700',
    bar: 'bg-blue-400',
    dropBg: 'bg-blue-100/60',
  },
  'in-progress': {
    bg: 'bg-amber-50/70',
    ring: 'ring-amber-200/70',
    badge: 'bg-amber-100 text-amber-700',
    bar: 'bg-amber-400',
    dropBg: 'bg-amber-100/60',
  },
  completed: {
    bg: 'bg-emerald-50/70',
    ring: 'ring-emerald-200/70',
    badge: 'bg-emerald-100 text-emerald-700',
    bar: 'bg-emerald-400',
    dropBg: 'bg-emerald-100/60',
  },
}

export function Column({ status, title, tasks, onTaskClick, onAddTask }: ColumnProps) {
  const theme = columnTheme[status]

  return (
    <div
      data-testid="column"
      data-column-status={status}
      className={`flex w-full min-w-0 flex-1 flex-col overflow-hidden rounded-2xl ${theme.bg} ring-1 ${theme.ring} shadow-sm`}
    >
      <div className={`h-1.5 w-full ${theme.bar}`} />

      <div className="flex items-center justify-between px-4 pt-3 pb-2">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          {title}
          <span
            data-testid="column-task-count"
            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${theme.badge}`}
          >
            {tasks.length}
          </span>
        </h2>
        {onAddTask && (
          <button
            onClick={onAddTask}
            data-testid="add-task-button"
            className="flex h-6 w-6 items-center justify-center rounded-full bg-white/80 text-base font-medium leading-none text-slate-500 shadow-sm transition hover:scale-110 hover:bg-white hover:text-indigo-600"
            aria-label="Add task"
            title="Add task"
          >
            +
          </button>
        )}
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            data-testid="task-list"
            className={`flex min-h-[140px] flex-1 flex-col gap-2.5 rounded-xl p-3 pt-0 transition-colors ${
              snapshot.isDraggingOver ? theme.dropBg : ''
            }`}
          >
            {tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                onClick={() => onTaskClick(task)}
              />
            ))}
            {provided.placeholder}
            {tasks.length === 0 && (
              <p data-testid="empty-column-message" className="px-2 py-6 text-center text-xs text-slate-400">
                No tasks
              </p>
            )}
          </div>
        )}
      </Droppable>
    </div>
  )
}

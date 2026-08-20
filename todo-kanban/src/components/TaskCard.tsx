import { Draggable } from '@hello-pangea/dnd'
import type { Task } from '../types/task'
import { tagColor } from '../utils/tagColor'

interface TaskCardProps {
  task: Task
  index: number
  onClick: () => void
}

const priorityStyles: Record<Task['priority'], { badge: string; accent: string }> = {
  low: { badge: 'bg-emerald-100 text-emerald-700', accent: 'bg-emerald-400' },
  medium: { badge: 'bg-amber-100 text-amber-700', accent: 'bg-amber-400' },
  high: { badge: 'bg-rose-100 text-rose-700', accent: 'bg-rose-400' },
}

function formatDueDate(dueDate: string) {
  const date = new Date(`${dueDate}T00:00:00`)
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

function isOverdue(dueDate: string) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return new Date(`${dueDate}T00:00:00`) < today
}

export function TaskCard({ task, index, onClick }: TaskCardProps) {
  const priority = priorityStyles[task.priority]

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={onClick}
          data-testid="task-card"
          data-task-id={task.id}
          data-task-status={task.status}
          data-task-priority={task.priority}
          className={`group relative cursor-pointer overflow-hidden rounded-xl bg-white p-3.5 pl-4 shadow-sm ring-1 ring-slate-100 transition-all hover:-translate-y-0.5 hover:shadow-md ${
            snapshot.isDragging ? 'rotate-1 shadow-lg ring-indigo-200' : ''
          }`}
        >
          <span
            className={`absolute inset-y-0 left-0 w-1.5 ${priority.accent}`}
          />

          <div className="flex items-start justify-between gap-2">
            <h3 data-testid="task-title" className="text-sm font-semibold text-slate-800">
              {task.title}
            </h3>
            <span
              data-testid="task-priority-badge"
              className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${priority.badge}`}
            >
              {task.priority}
            </span>
          </div>

          {task.description && (
            <p data-testid="task-description" className="mt-1 line-clamp-2 text-xs text-slate-500">
              {task.description}
            </p>
          )}

          {task.tags.length > 0 && (
            <div data-testid="task-tags" className="mt-2.5 flex flex-wrap gap-1">
              {task.tags.map((tag) => (
                <span
                  key={tag}
                  data-testid="task-tag"
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${tagColor(tag)}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {task.dueDate && (
            <p
              data-testid="task-due-date"
              data-overdue={isOverdue(task.dueDate) && task.status !== 'completed'}
              className={`mt-2.5 flex items-center gap-1 text-xs font-medium ${
                isOverdue(task.dueDate) && task.status !== 'completed'
                  ? 'text-rose-500'
                  : 'text-slate-400'
              }`}
            >
              Due {formatDueDate(task.dueDate)}
            </p>
          )}
        </div>
      )}
    </Draggable>
  )
}

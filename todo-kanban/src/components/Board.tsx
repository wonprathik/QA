import { DragDropContext, type DropResult } from '@hello-pangea/dnd'
import { COLUMNS, type Status, type Task } from '../types/task'
import { Column } from './Column'

interface BoardProps {
  tasks: Task[]
  onTaskClick: (task: Task) => void
  onAddTask: (status: Status) => void
  onMoveTask: (id: string, status: Status, beforeTaskId?: string) => void
}

export function Board({ tasks, onTaskClick, onAddTask, onMoveTask }: BoardProps) {
  const handleDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result
    if (!destination) return
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return
    }

    const destStatus = destination.droppableId as Status
    // destination.index is relative to the currently-VISIBLE column (after any search/
    // priority/tag filtering), so resolve it to the task it should land in front of rather
    // than reusing it as a raw index into the full, unfiltered task list.
    const visibleDestColumn = tasks.filter(
      (t) => t.status === destStatus && t.id !== draggableId,
    )
    const beforeTask = visibleDestColumn[destination.index]
    onMoveTask(draggableId, destStatus, beforeTask?.id)
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="flex flex-1 flex-col gap-4 md:flex-row">
        {COLUMNS.map((column) => (
          <Column
            key={column.id}
            status={column.id}
            title={column.title}
            tasks={tasks.filter((t) => t.status === column.id)}
            onTaskClick={onTaskClick}
            onAddTask={() => onAddTask(column.id)}
          />
        ))}
      </div>
    </DragDropContext>
  )
}

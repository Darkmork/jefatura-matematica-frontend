import { useMemo } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  useDroppable,
} from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Box, Paper, Typography, Chip } from '@mui/material'
import TaskCard from './TaskCard'
import { useState } from 'react'

interface Task {
  id: number
  title: string
  description?: string
  category: string
  dueDate?: string
  priority: string
  status: string
}

interface TaskKanbanProps {
  tasks: Task[]
  onStatusChange: (taskId: number, newStatus: string) => void
  onEdit: (task: Task) => void
  onDelete: (taskId: number) => void
}

const columns = [
  { id: 'todo', title: 'Por Hacer', color: '#1976d2' },
  { id: 'in_progress', title: 'En Progreso', color: '#ed6c02' },
  { id: 'completed', title: 'Completado', color: '#2e7d32' },
]

function DroppableColumn({
  column,
  tasks,
  onEdit,
  onDelete
}: {
  column: typeof columns[0];
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => void;
}) {
  const { setNodeRef } = useDroppable({
    id: column.id,
  })

  return (
    <Paper
      ref={setNodeRef}
      sx={{
        flex: '1 1 0',
        minWidth: 300,
        p: 2,
        bgcolor: 'grey.50',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 2,
        }}
      >
        <Typography variant="h6" sx={{ color: column.color }}>
          {column.title}
        </Typography>
        <Chip
          label={tasks.length}
          size="small"
          sx={{ bgcolor: column.color, color: 'white' }}
        />
      </Box>

      <Box
        sx={{
          minHeight: 400,
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
        }}
      >
        <SortableContext
          items={tasks.map(t => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
          {tasks.length === 0 && (
            <Typography
              variant="body2"
              color="textSecondary"
              align="center"
              sx={{ mt: 4 }}
            >
              No hay tareas
            </Typography>
          )}
        </SortableContext>
      </Box>
    </Paper>
  )
}

export default function TaskKanban({ tasks, onStatusChange, onEdit, onDelete }: TaskKanbanProps) {
  const [activeId, setActiveId] = useState<number | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  const tasksByStatus = useMemo(() => {
    return columns.reduce((acc, column) => {
      acc[column.id] = tasks.filter(task => task.status === column.id)
      return acc
    }, {} as Record<string, Task[]>)
  }, [tasks])

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as number)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (!over) {
      setActiveId(null)
      return
    }

    const taskId = active.id as number
    const newStatus = over.id as string

    // Solo actualizar si el status cambió
    const task = tasks.find(t => t.id === taskId)
    if (task && task.status !== newStatus) {
      onStatusChange(taskId, newStatus)
    }

    setActiveId(null)
  }

  const activeTask = activeId ? tasks.find(t => t.id === activeId) : null

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <Box
        sx={{
          display: 'flex',
          gap: 2,
          overflowX: 'auto',
          pb: 2,
        }}
      >
        {columns.map(column => (
          <DroppableColumn
            key={column.id}
            column={column}
            tasks={tasksByStatus[column.id] || []}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </Box>

      <DragOverlay>
        {activeTask ? (
          <Box sx={{ cursor: 'grabbing' }}>
            <TaskCard task={activeTask} onEdit={() => {}} onDelete={() => {}} />
          </Box>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Box,
  Chip,
} from '@mui/material'
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  DragIndicator as DragIcon,
} from '@mui/icons-material'
import dayjs from 'dayjs'

interface Task {
  id: number
  title: string
  description?: string
  category: string
  dueDate?: string
  priority: string
  status: string
}

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (taskId: number) => void
}

const priorityColors: Record<string, string> = {
  low: 'success',
  medium: 'primary',
  high: 'warning',
  urgent: 'error',
}

const priorityLabels: Record<string, string> = {
  low: 'Baja',
  medium: 'Media',
  high: 'Alta',
  urgent: 'Urgente',
}

const categoryLabels: Record<string, string> = {
  observation: 'Observación',
  evaluation: 'Evaluación',
  paes: 'PAES',
  meeting: 'Reunión',
  classroom: 'Classroom',
  administrative: 'Administrativa',
  other: 'Otra',
}

export default function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const isOverdue = task.dueDate && dayjs(task.dueDate).isBefore(dayjs(), 'day')

  return (
    <Card
      ref={setNodeRef}
      style={style}
      sx={{
        cursor: 'grab',
        background: 'linear-gradient(135deg, rgba(94, 179, 246, 0.15) 0%, rgba(92, 184, 92, 0.15) 100%)',
        backgroundColor: '#3d5a73',
        border: isOverdue
          ? '2px solid'
          : '1px solid rgba(94, 179, 246, 0.3)',
        borderColor: isOverdue ? 'error.main' : 'rgba(94, 179, 246, 0.3)',
        borderRadius: 3,
        transition: 'all 0.3s ease',
        '&:hover': {
          borderColor: isOverdue ? 'error.main' : 'rgba(94, 179, 246, 0.6)',
          boxShadow: isOverdue
            ? '0 4px 20px rgba(255, 51, 102, 0.3)'
            : '0 4px 20px rgba(94, 179, 246, 0.3)',
          transform: 'translateY(-2px)',
        },
        '&:active': {
          cursor: 'grabbing',
        },
      }}
    >
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Box display="flex" alignItems="flex-start" gap={1}>
          <Box
            {...attributes}
            {...listeners}
            sx={{
              cursor: 'grab',
              pt: 0.5,
              color: 'rgba(94, 179, 246, 0.7)',
              '&:hover': {
                color: 'rgba(94, 179, 246, 1)',
              },
            }}
          >
            <DragIcon fontSize="small" />
          </Box>
          <Box flex={1}>
            <Typography
              variant="subtitle2"
              gutterBottom
              sx={{
                fontWeight: 600,
                fontSize: '0.95rem',
                letterSpacing: '-0.01em',
                color: '#ffffff',
              }}
            >
              {task.title}
            </Typography>
            {task.description && (
              <Typography
                variant="body2"
                sx={{
                  mb: 1.5,
                  fontSize: '0.85rem',
                  lineHeight: 1.6,
                  color: 'rgba(255, 255, 255, 0.7)',
                  letterSpacing: '0.01em',
                }}
              >
                {task.description.length > 80
                  ? task.description.substring(0, 80) + '...'
                  : task.description}
              </Typography>
            )}
            <Box display="flex" flexWrap="wrap" gap={0.5} mb={1}>
              <Chip
                label={priorityLabels[task.priority] || task.priority}
                size="small"
                color={priorityColors[task.priority] as any || 'default'}
                sx={{
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  letterSpacing: '0.02em',
                  borderRadius: 1.5,
                }}
              />
              <Chip
                label={categoryLabels[task.category] || task.category}
                size="small"
                variant="outlined"
                sx={{
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  letterSpacing: '0.02em',
                  borderRadius: 1.5,
                  borderColor: 'rgba(94, 179, 246, 0.3)',
                  color: 'rgba(94, 179, 246, 0.9)',
                }}
              />
            </Box>
            {task.dueDate && (
              <Typography
                variant="caption"
                sx={{
                  color: isOverdue ? '#ff3366' : 'rgba(255, 255, 255, 0.6)',
                  fontWeight: 500,
                  fontSize: '0.75rem',
                  letterSpacing: '0.01em',
                }}
              >
                {isOverdue ? '¡Vencida! ' : ''}
                {dayjs(task.dueDate).format('DD/MM/YYYY')}
              </Typography>
            )}
          </Box>
        </Box>
        <Box display="flex" justifyContent="flex-end" gap={0.5} mt={1}>
          <IconButton
            size="small"
            onClick={() => onEdit(task)}
            sx={{
              color: '#5B9FD8',
              '&:hover': {
                background: 'rgba(0, 217, 255, 0.1)',
                color: '#7DB8E8',
              },
            }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => onDelete(task.id)}
            sx={{
              color: '#ff3366',
              '&:hover': {
                background: 'rgba(255, 51, 102, 0.1)',
                color: '#ff5588',
              },
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  )
}

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Container,
  Typography,
  Box,
  Button,
  CircularProgress,
  Alert,
} from '@mui/material'
import { Add as AddIcon } from '@mui/icons-material'
import api from '../services/api'
import TaskKanban from '../components/TaskKanban'
import TaskForm from '../components/TaskForm'
import ConfirmDialog from '../components/ConfirmDialog'
import { useNotification } from '../hooks/useNotification'

export default function Tasks() {
  const [openForm, setOpenForm] = useState(false)
  const [selectedTask, setSelectedTask] = useState<any>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)
  const queryClient = useQueryClient()
  const { showSuccess, showError } = useNotification()

  const { data: tasks, isLoading, error } = useQuery({
    queryKey: ['tasks'],
    queryFn: async () => {
      const response = await api.get('/tasks')
      return response.data
    },
  })

  const createMutation = useMutation({
    mutationFn: (data: any) => api.post('/tasks', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
      queryClient.invalidateQueries({ queryKey: ['tasks-stats'] })
      showSuccess('Tarea creada exitosamente')
      setOpenForm(false)
      setSelectedTask(null)
    },
    onError: () => {
      showError('Error al crear la tarea')
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      api.patch(`/tasks/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
      queryClient.invalidateQueries({ queryKey: ['tasks-stats'] })
      showSuccess('Tarea actualizada exitosamente')
      setOpenForm(false)
      setSelectedTask(null)
    },
    onError: () => {
      showError('Error al actualizar la tarea')
    },
  })

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      api.patch(`/tasks/${id}/status`, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
      queryClient.invalidateQueries({ queryKey: ['tasks-stats'] })
      showSuccess('Estado actualizado')
    },
    onError: () => {
      showError('Error al actualizar el estado')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/tasks/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
      queryClient.invalidateQueries({ queryKey: ['tasks-stats'] })
      showSuccess('Tarea eliminada exitosamente')
      setDeleteConfirm(null)
    },
    onError: () => {
      showError('Error al eliminar la tarea')
      setDeleteConfirm(null)
    },
  })

  const handleCreate = () => {
    setSelectedTask(null)
    setOpenForm(true)
  }

  const handleEdit = (task: any) => {
    setSelectedTask(task)
    setOpenForm(true)
  }

  const handleDelete = (id: number) => {
    setDeleteConfirm(id)
  }

  const confirmDelete = () => {
    if (deleteConfirm) {
      deleteMutation.mutate(deleteConfirm)
    }
  }

  const handleSubmit = (data: any) => {
    if (selectedTask) {
      updateMutation.mutate({ id: selectedTask.id, data })
    } else {
      createMutation.mutate(data)
    }
  }

  const handleStatusChange = (taskId: number, newStatus: string) => {
    updateStatusMutation.mutate({ id: taskId, status: newStatus })
  }

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    )
  }

  if (error) {
    return (
      <Container maxWidth="lg">
        <Alert severity="error">Error al cargar las tareas</Alert>
      </Container>
    )
  }

  return (
    <Container maxWidth="xl">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              letterSpacing: '-0.02em',
              background: 'linear-gradient(90deg, #5eb3f6 0%, #4a9ee5 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Tareas
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(255, 255, 255, 0.7)',
              fontWeight: 500,
              letterSpacing: '0.01em',
            }}
          >
            Arrastra y suelta las tareas para cambiar su estado
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreate}
        >
          Nueva Tarea
        </Button>
      </Box>

      <TaskKanban
        tasks={tasks || []}
        onStatusChange={handleStatusChange}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <TaskForm
        open={openForm}
        onClose={() => {
          setOpenForm(false)
          setSelectedTask(null)
        }}
        onSubmit={handleSubmit}
        initialData={selectedTask}
      />

      <ConfirmDialog
        open={deleteConfirm !== null}
        title="Eliminar Tarea"
        message="¿Estás seguro de que deseas eliminar esta tarea? Esta acción no se puede deshacer."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm(null)}
        confirmText="Eliminar"
        cancelText="Cancelar"
        confirmColor="error"
      />
    </Container>
  )
}

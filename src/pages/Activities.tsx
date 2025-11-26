import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
} from '@mui/material'
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Close as CloseIcon,
  PictureAsPdf as PdfIcon,
  TableChart as ExcelIcon,
} from '@mui/icons-material'
import { useNotification } from '../hooks/useNotification'
import ConfirmDialog from '../components/ConfirmDialog'
import FilterPanel, { FilterConfig } from '../components/FilterPanel'
import api from '../services/api'
import dayjs from 'dayjs'
import { exportActivitiesToPDF } from '../utils/exportPDF'
import { exportActivitiesToExcel } from '../utils/exportExcel'

interface Activity {
  id: number
  type: string
  description: string
  date: string
  notes?: string
  createdAt: string
}

const activityTypes = [
  { value: 'observation', label: 'Observación', color: '#9B59B6' },
  { value: 'assessment', label: 'Evaluación', color: '#5CB85C' },
  { value: 'meeting', label: 'Reunión', color: '#3498DB' },
  { value: 'paes', label: 'PAES', color: '#E74C3C' },
  { value: 'replacement', label: 'Reemplazo', color: '#F7B731' },
  { value: 'other', label: 'Otro', color: '#7F8C8D' },
]

export default function Activities() {
  const [openDialog, setOpenDialog] = useState(false)
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)
  const [filters, setFilters] = useState<FilterConfig>({
    dateFrom: '',
    dateTo: '',
    type: '',
  })
  const [formData, setFormData] = useState({
    type: 'observation',
    description: '',
    date: dayjs().format('YYYY-MM-DD'),
    notes: '',
  })

  const { showSuccess, showError } = useNotification()
  const queryClient = useQueryClient()

  // Fetch activities
  const { data: activities = [], isLoading } = useQuery({
    queryKey: ['activities'],
    queryFn: async () => {
      const response = await api.get('/activities')
      return response.data
    },
  })

  // Create activity
  const createMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await api.post('/activities', data)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities'] })
      queryClient.invalidateQueries({ queryKey: ['activities-stats'] })
      showSuccess('Actividad creada exitosamente')
      handleCloseDialog()
    },
    onError: () => {
      showError('Error al crear la actividad')
    },
  })

  // Update activity
  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: typeof formData }) => {
      const response = await api.patch(`/activities/${id}`, data)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities'] })
      queryClient.invalidateQueries({ queryKey: ['activities-stats'] })
      showSuccess('Actividad actualizada exitosamente')
      handleCloseDialog()
    },
    onError: () => {
      showError('Error al actualizar la actividad')
    },
  })

  // Delete activity
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/activities/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['activities'] })
      queryClient.invalidateQueries({ queryKey: ['activities-stats'] })
      showSuccess('Actividad eliminada exitosamente')
      setDeleteConfirm(null)
    },
    onError: () => {
      showError('Error al eliminar la actividad')
      setDeleteConfirm(null)
    },
  })

  const handleOpenDialog = (activity?: Activity) => {
    if (activity) {
      setEditingActivity(activity)
      setFormData({
        type: activity.type,
        description: activity.description,
        date: dayjs(activity.date).format('YYYY-MM-DD'),
        notes: activity.notes || '',
      })
    } else {
      setEditingActivity(null)
      setFormData({
        type: 'observation',
        description: '',
        date: dayjs().format('YYYY-MM-DD'),
        notes: '',
      })
    }
    setOpenDialog(true)
  }

  const handleCloseDialog = () => {
    setOpenDialog(false)
    setEditingActivity(null)
  }

  const handleSubmit = () => {
    if (editingActivity) {
      updateMutation.mutate({ id: editingActivity.id, data: formData })
    } else {
      createMutation.mutate(formData)
    }
  }

  const handleDelete = (id: number) => {
    deleteMutation.mutate(id)
  }

  const getTypeConfig = (type: string) => {
    return activityTypes.find((t) => t.value === type) || activityTypes[activityTypes.length - 1]
  }

  // Filter activities
  const filteredActivities = activities.filter((activity: Activity) => {
    let matches = true

    if (filters.dateFrom && activity.date < filters.dateFrom) {
      matches = false
    }
    if (filters.dateTo && activity.date > filters.dateTo) {
      matches = false
    }
    if (filters.type && activity.type !== filters.type) {
      matches = false
    }

    return matches
  })

  return (
    <Container maxWidth="xl" className="fade-in">
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              mb: 1,
            }}
          >
            Actividades
          </Typography>
          <Typography variant="subtitle1" sx={{ color: '#7F8C8D' }}>
            Registro de actividades diarias del departamento
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<PdfIcon />}
            onClick={() => exportActivitiesToPDF(filteredActivities)}
            disabled={filteredActivities.length === 0}
            sx={{
              borderColor: '#E74C3C',
              color: '#E74C3C',
              '&:hover': {
                borderColor: '#C0392B',
                backgroundColor: 'rgba(231, 76, 60, 0.08)',
              },
            }}
          >
            Exportar PDF
          </Button>
          <Button
            variant="outlined"
            startIcon={<ExcelIcon />}
            onClick={() => exportActivitiesToExcel(filteredActivities)}
            disabled={filteredActivities.length === 0}
            sx={{
              borderColor: '#5CB85C',
              color: '#5CB85C',
              '&:hover': {
                borderColor: '#4A9A4A',
                backgroundColor: 'rgba(92, 184, 92, 0.08)',
              },
            }}
          >
            Exportar Excel
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
            sx={{
              background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
              boxShadow: '0 4px 12px rgba(74, 144, 226, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #62b5f6 0%, #4A90E2 100%)',
                boxShadow: '0 6px 16px rgba(74, 144, 226, 0.4)',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            Nueva Actividad
          </Button>
        </Box>
      </Box>

      {/* Filters */}
      <FilterPanel
        filters={filters}
        onFilterChange={setFilters}
        availableTypes={activityTypes}
        showTeacher={false}
        showCourse={false}
        showStatus={false}
        showDateRange={true}
        showType={true}
      />

      {/* Table */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          borderRadius: 3,
          border: '1px solid rgba(74, 144, 226, 0.12)',
        }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Tipo</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Descripción</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Fecha</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Notas</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600 }}>
                Acciones
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                  Cargando...
                </TableCell>
              </TableRow>
            ) : filteredActivities.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                  No hay actividades que coincidan con los filtros
                </TableCell>
              </TableRow>
            ) : (
              filteredActivities.map((activity: Activity) => {
                const typeConfig = getTypeConfig(activity.type)
                return (
                  <TableRow
                    key={activity.id}
                    sx={{
                      '&:hover': {
                        backgroundColor: 'rgba(74, 144, 226, 0.04)',
                      },
                    }}
                  >
                    <TableCell>
                      <Chip
                        label={typeConfig.label}
                        size="small"
                        sx={{
                          background: `linear-gradient(135deg, ${typeConfig.color}15 0%, ${typeConfig.color}08 100%)`,
                          color: typeConfig.color,
                          fontWeight: 600,
                          border: `1px solid ${typeConfig.color}30`,
                        }}
                      />
                    </TableCell>
                    <TableCell>{activity.description}</TableCell>
                    <TableCell>{dayjs(activity.date).format('DD/MM/YYYY')}</TableCell>
                    <TableCell sx={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {activity.notes || '-'}
                    </TableCell>
                    <TableCell align="right">
                      <IconButton
                        size="small"
                        onClick={() => handleOpenDialog(activity)}
                        sx={{
                          color: '#4A90E2',
                          '&:hover': {
                            background: 'rgba(74, 144, 226, 0.1)',
                          },
                        }}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => setDeleteConfirm(activity.id)}
                        sx={{
                          color: '#E74C3C',
                          ml: 1,
                          '&:hover': {
                            background: 'rgba(231, 76, 60, 0.1)',
                          },
                        }}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Create/Edit Dialog */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
          },
        }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {editingActivity ? 'Editar Actividad' : 'Nueva Actividad'}
          </Typography>
          <IconButton onClick={handleCloseDialog} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
            <FormControl fullWidth>
              <InputLabel>Tipo</InputLabel>
              <Select
                value={formData.type}
                label="Tipo"
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                {activityTypes.map((type) => (
                  <MenuItem key={type.value} value={type.value}>
                    {type.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Descripción"
              fullWidth
              multiline
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
            <TextField
              label="Fecha"
              type="date"
              fullWidth
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              InputLabelProps={{
                shrink: true,
              }}
              required
            />
            <TextField
              label="Notas"
              fullWidth
              multiline
              rows={2}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button onClick={handleCloseDialog} variant="outlined">
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={!formData.description || createMutation.isPending || updateMutation.isPending}
            sx={{
              background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #62b5f6 0%, #4A90E2 100%)',
              },
            }}
          >
            {editingActivity ? 'Actualizar' : 'Crear'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={deleteConfirm !== null}
        title="Eliminar Actividad"
        message="¿Estás seguro de que deseas eliminar esta actividad? Esta acción no se puede deshacer."
        onConfirm={() => deleteConfirm && handleDelete(deleteConfirm)}
        onCancel={() => setDeleteConfirm(null)}
        confirmText="Eliminar"
        cancelText="Cancelar"
        confirmColor="error"
      />
    </Container>
  )
}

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
  Chip,
  Grid,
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
import api from '../services/api'
import dayjs from 'dayjs'
import { exportObservationsToPDF } from '../utils/exportPDF'
import { exportObservationsToExcel } from '../utils/exportExcel'

interface Observation {
  id: number
  teacherName: string
  course: string
  date: string
  rubric?: any
  comments?: string
  agreements?: string
  followUpDate?: string
  createdAt: string
}

export default function Observations() {
  const [openDialog, setOpenDialog] = useState(false)
  const [editingObservation, setEditingObservation] = useState<any>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)

  const [formData, setFormData] = useState({
    teacherName: '',
    course: '',
    date: dayjs().format('YYYY-MM-DD'),
    followUpDate: '',
    comments: '',
    agreements: '',
  })

  const { showSuccess, showError } = useNotification()
  const queryClient = useQueryClient()

  const { data: observations = [], isLoading } = useQuery({
    queryKey: ['observations'],
    queryFn: async () => {
      const response = await api.get('/observations')
      return response.data
    },
  })

  const createMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await api.post('/observations', data)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['observations'] })
      queryClient.invalidateQueries({ queryKey: ['observations-stats'] })
      showSuccess('Observación creada exitosamente')
      handleCloseDialog()
    },
    onError: () => {
      showError('Error al crear la observación')
    },
  })

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: typeof formData }) => {
      const response = await api.patch(`/observations/${id}`, data)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['observations'] })
      queryClient.invalidateQueries({ queryKey: ['observations-stats'] })
      showSuccess('Observación actualizada exitosamente')
      handleCloseDialog()
    },
    onError: () => {
      showError('Error al actualizar la observación')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/observations/${id}`)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['observations'] })
      queryClient.invalidateQueries({ queryKey: ['observations-stats'] })
      showSuccess('Observación eliminada exitosamente')
      setDeleteConfirm(null)
    },
    onError: () => {
      showError('Error al eliminar la observación')
      setDeleteConfirm(null)
    },
  })

  const handleOpenDialog = (observation?: Observation) => {
    if (observation) {
      setEditingObservation(observation)
      setFormData({
        teacherName: observation.teacherName,
        course: observation.course,
        date: dayjs(observation.date).format('YYYY-MM-DD'),
        comments: observation.comments || '',
        agreements: observation.agreements || '',
        followUpDate: observation.followUpDate ? dayjs(observation.followUpDate).format('YYYY-MM-DD') : '',
      })
    } else {
      setEditingObservation(null)
      setFormData({
        teacherName: '',
        course: '',
        date: dayjs().format('YYYY-MM-DD'),
        comments: '',
        agreements: '',
        followUpDate: '',
      })
    }
    setOpenDialog(true)
  }

  const handleCloseDialog = () => {
    setOpenDialog(false)
    setEditingObservation(null)
  }

  const handleSubmit = () => {
    if (editingObservation) {
      updateMutation.mutate({ id: editingObservation.id, data: formData })
    } else {
      createMutation.mutate(formData)
    }
  }

  const handleDelete = (id: number) => {
    deleteMutation.mutate(id)
  }

  return (
    <Container maxWidth="xl" className="fade-in">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, #9B59B6 0%, #B370CF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              mb: 1,
            }}
          >
            Observaciones de Clase
          </Typography>
          <Typography variant="subtitle1" sx={{ color: '#7F8C8D' }}>
            Registro y seguimiento de observaciones de aula
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<PdfIcon />}
            onClick={() => exportObservationsToPDF(observations)}
            disabled={observations.length === 0}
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
            onClick={() => exportObservationsToExcel(observations)}
            disabled={observations.length === 0}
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
              background: 'linear-gradient(135deg, #9B59B6 0%, #B370CF 100%)',
              boxShadow: '0 4px 12px rgba(155, 89, 182, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #B370CF 0%, #9B59B6 100%)',
                boxShadow: '0 6px 16px rgba(155, 89, 182, 0.4)',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            Nueva Observación
          </Button>
        </Box>
      </Box>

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
              <TableCell sx={{ fontWeight: 600 }}>Profesor</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Curso</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Fecha</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Seguimiento</TableCell>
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
            ) : observations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                  No hay observaciones registradas
                </TableCell>
              </TableRow>
            ) : (
              observations.map((observation: Observation) => (
                <TableRow
                  key={observation.id}
                  sx={{
                    '&:hover': {
                      backgroundColor: 'rgba(155, 89, 182, 0.04)',
                    },
                  }}
                >
                  <TableCell>{observation.teacherName}</TableCell>
                  <TableCell>{observation.course}</TableCell>
                  <TableCell>{dayjs(observation.date).format('DD/MM/YYYY')}</TableCell>
                  <TableCell>
                    {observation.followUpDate ? (
                      <Chip
                        label={dayjs(observation.followUpDate).format('DD/MM/YYYY')}
                        size="small"
                        sx={{
                          background: 'linear-gradient(135deg, rgba(247, 183, 49, 0.15) 0%, rgba(247, 183, 49, 0.08) 100%)',
                          color: '#F7B731',
                          fontWeight: 600,
                          border: '1px solid rgba(247, 183, 49, 0.3)',
                        }}
                      />
                    ) : (
                      '-'
                    )}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={() => handleOpenDialog(observation)}
                      sx={{
                        color: '#9B59B6',
                        '&:hover': {
                          background: 'rgba(155, 89, 182, 0.1)',
                        },
                      }}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => setDeleteConfirm(observation.id)}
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
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
          },
        }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {editingObservation ? 'Editar Observación' : 'Nueva Observación'}
          </Typography>
          <IconButton onClick={handleCloseDialog} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Nombre del Profesor"
                fullWidth
                value={formData.teacherName}
                onChange={(e) => setFormData({ ...formData, teacherName: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Curso"
                fullWidth
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Fecha de Observación"
                type="date"
                fullWidth
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                InputLabelProps={{
                  shrink: true,
                }}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Fecha de Seguimiento"
                type="date"
                fullWidth
                value={formData.followUpDate}
                onChange={(e) => setFormData({ ...formData, followUpDate: e.target.value })}
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Comentarios"
                fullWidth
                multiline
                rows={3}
                value={formData.comments}
                onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Acuerdos"
                fullWidth
                multiline
                rows={2}
                value={formData.agreements}
                onChange={(e) => setFormData({ ...formData, agreements: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button onClick={handleCloseDialog} variant="outlined">
            Cancelar
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={!formData.teacherName || !formData.course || createMutation.isPending || updateMutation.isPending}
            sx={{
              background: 'linear-gradient(135deg, #9B59B6 0%, #B370CF 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #B370CF 0%, #9B59B6 100%)',
              },
            }}
          >
            {editingObservation ? 'Actualizar' : 'Crear'}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={deleteConfirm !== null}
        title="Eliminar Observación"
        message="¿Estás seguro de que deseas eliminar esta observación? Esta acción no se puede deshacer."
        onConfirm={() => deleteConfirm && handleDelete(deleteConfirm)}
        onCancel={() => setDeleteConfirm(null)}
        confirmText="Eliminar"
        cancelText="Cancelar"
        confirmColor="error"
      />
    </Container>
  )
}

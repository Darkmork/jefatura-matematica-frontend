import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  LinearProgress,
  CircularProgress,
  Alert,
  Tabs,
  Tab,
} from '@mui/material'
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  CheckCircle as ApprovedIcon,
  HourglassEmpty as PendingIcon,
  PictureAsPdf as PdfIcon,
  TableChart as ExcelIcon,
} from '@mui/icons-material'
import dayjs from 'dayjs'
import api from '../services/api'
import AssessmentForm from '../components/AssessmentForm'
import ConfirmDialog from '../components/ConfirmDialog'
import { useNotification } from '../hooks/useNotification'
import { exportAssessmentsToPDF } from '../utils/exportPDF'
import { exportAssessmentsToExcel } from '../utils/exportExcel'

const typeLabels: Record<string, string> = {
  prueba: 'Prueba',
  control: 'Control',
  guia: 'Guía',
  tarea: 'Tarea',
  proyecto: 'Proyecto',
  other: 'Otro',
}

export default function Assessments() {
  const [openForm, setOpenForm] = useState(false)
  const [selectedAssessment, setSelectedAssessment] = useState<any>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)
  const [tabValue, setTabValue] = useState(0)
  const queryClient = useQueryClient()
  const { showSuccess, showError } = useNotification()

  const { data: assessments, isLoading } = useQuery({
    queryKey: ['assessments'],
    queryFn: async () => {
      const response = await api.get('/assessments')
      return response.data
    },
  })

  const { data: stats } = useQuery({
    queryKey: ['assessments-stats'],
    queryFn: async () => {
      const response = await api.get('/assessments/stats')
      return response.data
    },
  })

  const createMutation = useMutation({
    mutationFn: (data: any) => api.post('/assessments', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assessments'] })
      queryClient.invalidateQueries({ queryKey: ['assessments-stats'] })
      showSuccess('Evaluación creada exitosamente')
      setOpenForm(false)
      setSelectedAssessment(null)
    },
    onError: () => {
      showError('Error al crear la evaluación')
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      api.patch(`/assessments/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assessments'] })
      queryClient.invalidateQueries({ queryKey: ['assessments-stats'] })
      showSuccess('Evaluación actualizada exitosamente')
      setOpenForm(false)
      setSelectedAssessment(null)
    },
    onError: () => {
      showError('Error al actualizar la evaluación')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/assessments/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assessments'] })
      queryClient.invalidateQueries({ queryKey: ['assessments-stats'] })
      showSuccess('Evaluación eliminada exitosamente')
      setDeleteConfirm(null)
    },
    onError: () => {
      showError('Error al eliminar la evaluación')
      setDeleteConfirm(null)
    },
  })

  const handleCreate = () => {
    setSelectedAssessment(null)
    setOpenForm(true)
  }

  const handleEdit = (assessment: any) => {
    setSelectedAssessment(assessment)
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
    if (selectedAssessment) {
      updateMutation.mutate({ id: selectedAssessment.id, data })
    } else {
      createMutation.mutate(data)
    }
  }

  const getChecklistProgress = (checklist: any) => {
    if (!checklist) return 0
    const values = Object.values(checklist).filter(Boolean)
    return Math.round((values.length / 6) * 100)
  }

  const filteredAssessments = assessments?.filter((assessment: any) => {
    if (tabValue === 0) return true
    if (tabValue === 1) return !assessment.approved
    if (tabValue === 2) return assessment.approved
    return true
  })

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Container maxWidth="lg">
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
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
          Revisión de Evaluaciones
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<PdfIcon />}
            onClick={() => exportAssessmentsToPDF(assessments || [])}
            disabled={!assessments || assessments.length === 0}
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
            onClick={() => exportAssessmentsToExcel(assessments || [])}
            disabled={!assessments || assessments.length === 0}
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
            onClick={handleCreate}
          >
            Nueva Revisión
          </Button>
        </Box>
      </Box>

      {/* Estadísticas */}
      {stats && (
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={3}>
            <Paper
              sx={{
                p: 2.5,
                background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                backgroundColor: (theme) => theme.palette.primary.dark,
                border: (theme) => `2px solid ${theme.palette.primary.main}`,
                borderRadius: 3,
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: 'rgba(94, 179, 246, 0.8)',
                  boxShadow: '0 8px 24px rgba(94, 179, 246, 0.8)',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <Typography
                variant="h4"
                color="#ffffff"
                sx={{
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                }}
              >
                {stats.total}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: '#ffffff',
                  fontWeight: 500,
                  fontSize: '0.85rem',
                  letterSpacing: '0.01em',
                }}
              >
                Total Revisadas
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={3}>
            <Paper
              sx={{
                p: 2.5,
                background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                backgroundColor: (theme) => theme.palette.primary.dark,
                border: (theme) => `2px solid ${theme.palette.primary.main}`,
                borderRadius: 3,
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: 'rgba(94, 179, 246, 0.8)',
                  boxShadow: '0 8px 24px rgba(94, 179, 246, 0.8)',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <Typography
                variant="h4"
                color="#ffffff"
                sx={{
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                }}
              >
                {stats.approved}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: '#ffffff',
                  fontWeight: 500,
                  fontSize: '0.85rem',
                  letterSpacing: '0.01em',
                }}
              >
                Aprobadas
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={3}>
            <Paper
              sx={{
                p: 2.5,
                background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                backgroundColor: (theme) => theme.palette.primary.dark,
                border: (theme) => `2px solid ${theme.palette.primary.main}`,
                borderRadius: 3,
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: 'rgba(94, 179, 246, 0.8)',
                  boxShadow: '0 8px 24px rgba(94, 179, 246, 0.8)',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <Typography
                variant="h4"
                color="#ffffff"
                sx={{
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                }}
              >
                {stats.pending}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: '#ffffff',
                  fontWeight: 500,
                  fontSize: '0.85rem',
                  letterSpacing: '0.01em',
                }}
              >
                Pendientes
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={3}>
            <Paper
              sx={{
                p: 2.5,
                background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                backgroundColor: (theme) => theme.palette.primary.dark,
                border: (theme) => `2px solid ${theme.palette.primary.main}`,
                borderRadius: 3,
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: 'rgba(94, 179, 246, 0.8)',
                  boxShadow: '0 8px 24px rgba(94, 179, 246, 0.8)',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <Typography
                variant="h4"
                color="#ffffff"
                sx={{
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                }}
              >
                {stats.avgReviewTime || 0}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: '#ffffff',
                  fontWeight: 500,
                  fontSize: '0.85rem',
                  letterSpacing: '0.01em',
                }}
              >
                Días Promedio
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* Tabs */}
      <Paper sx={{ mb: 2 }}>
        <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)}>
          <Tab label="Todas" />
          <Tab label="Pendientes" />
          <Tab label="Aprobadas" />
        </Tabs>
      </Paper>

      {/* Tabla */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Tipo</TableCell>
              <TableCell>Profesor</TableCell>
              <TableCell>Curso</TableCell>
              <TableCell>Entregada</TableCell>
              <TableCell>Revisada</TableCell>
              <TableCell align="center">Checklist</TableCell>
              <TableCell align="center">Estado</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredAssessments?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No hay evaluaciones registradas
                </TableCell>
              </TableRow>
            ) : (
              filteredAssessments?.map((assessment: any) => {
                const progress = getChecklistProgress(assessment.checklist)
                return (
                  <TableRow key={assessment.id} hover>
                    <TableCell>
                      <Chip label={typeLabels[assessment.type]} size="small" />
                    </TableCell>
                    <TableCell>{assessment.teacher}</TableCell>
                    <TableCell>{assessment.course}</TableCell>
                    <TableCell>{dayjs(assessment.submittedDate).format('DD/MM/YYYY')}</TableCell>
                    <TableCell>
                      {assessment.reviewedDate
                        ? dayjs(assessment.reviewedDate).format('DD/MM/YYYY')
                        : '-'}
                    </TableCell>
                    <TableCell>
                      <Box display="flex" alignItems="center" gap={1}>
                        <LinearProgress
                          variant="determinate"
                          value={progress}
                          sx={{ flexGrow: 1, height: 8, borderRadius: 1 }}
                        />
                        <Typography variant="caption">{progress}%</Typography>
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      {assessment.approved ? (
                        <Chip
                          icon={<ApprovedIcon />}
                          label="Aprobada"
                          color="success"
                          size="small"
                        />
                      ) : (
                        <Chip
                          icon={<PendingIcon />}
                          label="Pendiente"
                          color="warning"
                          size="small"
                        />
                      )}
                    </TableCell>
                    <TableCell align="right">
                      <IconButton
                        size="small"
                        onClick={() => handleEdit(assessment)}
                        color="#ffffff"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleDelete(assessment.id)}
                        color="error"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <AssessmentForm
        open={openForm}
        onClose={() => {
          setOpenForm(false)
          setSelectedAssessment(null)
        }}
        onSubmit={handleSubmit}
        initialData={selectedAssessment}
      />

      <ConfirmDialog
        open={deleteConfirm !== null}
        title="Eliminar Evaluación"
        message="¿Estás seguro de que deseas eliminar esta evaluación? Esta acción no se puede deshacer."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm(null)}
        confirmText="Eliminar"
        cancelText="Cancelar"
        confirmColor="error"
      />
    </Container>
  )
}

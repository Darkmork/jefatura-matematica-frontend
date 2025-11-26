import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  IconButton,
  Stepper,
  Step,
  StepLabel,
  CircularProgress,
  Alert,
  Divider,
} from '@mui/material'
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Assessment as AssessmentIcon,
  TrendingUp as TrendingIcon,
  PictureAsPdf as PdfIcon,
  TableChart as ExcelIcon,
} from '@mui/icons-material'
import dayjs from 'dayjs'
import api from '../services/api'
import PaesExamForm from '../components/PaesExamForm'
import PaesResultForm from '../components/PaesResultForm'
import ConfirmDialog from '../components/ConfirmDialog'
import { useNotification } from '../hooks/useNotification'
import { exportPaesToPDF } from '../utils/exportPDF'
import { exportPaesToExcel } from '../utils/exportExcel'

const statusLabels: Record<string, string> = {
  planned: 'Planificado',
  sent_to_print: 'Enviado a Impresión',
  applied: 'Aplicado',
  results_uploaded: 'Resultados Subidos',
  analyzed: 'Analizado',
}

const statusSteps = ['planned', 'sent_to_print', 'applied', 'results_uploaded', 'analyzed']

const statusColors: Record<string, any> = {
  planned: 'default',
  sent_to_print: 'info',
  applied: 'warning',
  results_uploaded: 'primary',
  analyzed: 'success',
}

export default function Paes() {
  const [openExamForm, setOpenExamForm] = useState(false)
  const [openResultForm, setOpenResultForm] = useState(false)
  const [selectedExam, setSelectedExam] = useState<any>(null)
  const [selectedResult, setSelectedResult] = useState<any>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)
  const queryClient = useQueryClient()
  const { showSuccess, showError } = useNotification()

  const { data: exams, isLoading } = useQuery({
    queryKey: ['paes-exams'],
    queryFn: async () => {
      const response = await api.get('/paes/exams')
      return response.data
    },
  })

  const { data: stats } = useQuery({
    queryKey: ['paes-stats'],
    queryFn: async () => {
      const response = await api.get('/paes/exams/stats')
      return response.data
    },
  })

  const createExamMutation = useMutation({
    mutationFn: (data: any) => api.post('/paes/exams', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['paes-exams'] })
      queryClient.invalidateQueries({ queryKey: ['paes-stats'] })
      showSuccess('Ensayo creado exitosamente')
      setOpenExamForm(false)
      setSelectedExam(null)
    },
    onError: () => {
      showError('Error al crear el ensayo')
    },
  })

  const updateExamMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      api.patch(`/paes/exams/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['paes-exams'] })
      queryClient.invalidateQueries({ queryKey: ['paes-stats'] })
      showSuccess('Ensayo actualizado exitosamente')
      setOpenExamForm(false)
      setSelectedExam(null)
    },
    onError: () => {
      showError('Error al actualizar el ensayo')
    },
  })

  const deleteExamMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/paes/exams/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['paes-exams'] })
      queryClient.invalidateQueries({ queryKey: ['paes-stats'] })
      showSuccess('Ensayo eliminado exitosamente')
      setDeleteConfirm(null)
    },
    onError: () => {
      showError('Error al eliminar el ensayo')
      setDeleteConfirm(null)
    },
  })

  const createResultMutation = useMutation({
    mutationFn: (data: any) => api.post('/paes/results', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['paes-exams'] })
      setOpenResultForm(false)
      setSelectedExam(null)
      setSelectedResult(null)
    },
  })

  const deleteResultMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/paes/results/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['paes-exams'] })
    },
  })

  const handleCreateExam = () => {
    setSelectedExam(null)
    setOpenExamForm(true)
  }

  const handleEditExam = (exam: any) => {
    setSelectedExam(exam)
    setOpenExamForm(true)
  }

  const handleDeleteExam = (id: number) => {
    setDeleteConfirm(id)
  }

  const confirmDelete = () => {
    if (deleteConfirm) {
      deleteExamMutation.mutate(deleteConfirm)
    }
  }

  const handleSubmitExam = (data: any) => {
    if (selectedExam) {
      updateExamMutation.mutate({ id: selectedExam.id, data })
    } else {
      createExamMutation.mutate(data)
    }
  }

  const handleAddResult = (exam: any) => {
    setSelectedExam(exam)
    setSelectedResult(null)
    setOpenResultForm(true)
  }

  const handleSubmitResult = (data: any) => {
    createResultMutation.mutate(data)
  }

  const getActiveStep = (status: string) => {
    return statusSteps.indexOf(status)
  }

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
          PAES - Ensayos y Resultados
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<PdfIcon />}
            onClick={() => exportPaesToPDF(exams || [])}
            disabled={!exams || exams.length === 0}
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
            onClick={() => exportPaesToExcel(exams || [])}
            disabled={!exams || exams.length === 0}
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
            onClick={handleCreateExam}
          >
            Nuevo Ensayo
          </Button>
        </Box>
      </Box>

      {/* Estadísticas */}
      {stats && (
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={4}>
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
                {stats.totalExams}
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
                Ensayos Totales
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={4}>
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
                {stats.examsApplied}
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
                Ensayos Aplicados
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={4}>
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
                {stats.examsAnalyzed}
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
                Ensayos Analizados
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* Lista de Ensayos */}
      <Grid container spacing={3}>
        {exams?.length === 0 ? (
          <Grid item xs={12}>
            <Alert severity="info">
              No hay ensayos PAES registrados. Crea el primero haciendo click en "Nuevo Ensayo".
            </Alert>
          </Grid>
        ) : (
          exams?.map((exam: any) => (
            <Grid item xs={12} key={exam.id}>
              <Card>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                    <Box>
                      <Typography variant="h6" gutterBottom>
                        {exam.name}
                      </Typography>
                      <Box display="flex" gap={1} mb={1}>
                        <Chip label={exam.type} color="#ffffff" size="small" />
                        <Chip
                          label={statusLabels[exam.status]}
                          color={statusColors[exam.status]}
                          size="small"
                        />
                        {exam.editorial && (
                          <Chip label={exam.editorial} variant="outlined" size="small" />
                        )}
                      </Box>
                      {exam.dateApplied && (
                        <Typography variant="body2" color="textSecondary">
                          Aplicado: {dayjs(exam.dateApplied).format('DD/MM/YYYY')}
                        </Typography>
                      )}
                    </Box>
                    <Box>
                      <IconButton size="small" onClick={() => handleEditExam(exam)} color="#ffffff">
                        <EditIcon />
                      </IconButton>
                      <IconButton size="small" onClick={() => handleDeleteExam(exam.id)} color="error">
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </Box>

                  {/* Timeline de Estados */}
                  <Stepper activeStep={getActiveStep(exam.status)} sx={{ mb: 3 }}>
                    {statusSteps.map((step) => (
                      <Step key={step}>
                        <StepLabel>{statusLabels[step]}</StepLabel>
                      </Step>
                    ))}
                  </Stepper>

                  <Divider sx={{ my: 2 }} />

                  {/* Resultados */}
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                    <Typography variant="subtitle1">
                      Resultados por Curso ({exam.results?.length || 0})
                    </Typography>
                    <Button
                      size="small"
                      startIcon={<AssessmentIcon />}
                      onClick={() => handleAddResult(exam)}
                    >
                      Agregar Resultado
                    </Button>
                  </Box>

                  {exam.results?.length > 0 ? (
                    <Grid container spacing={2}>
                      {exam.results.map((result: any) => (
                        <Grid item xs={12} sm={6} md={4} key={result.id}>
                          <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
                            <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                              <Box>
                                <Typography variant="subtitle2" gutterBottom>
                                  {result.course}
                                </Typography>
                                {result.avgScore && (
                                  <Typography variant="h6" color="#ffffff">
                                    {result.avgScore} pts
                                  </Typography>
                                )}
                                {result.passRate && (
                                  <Typography variant="body2" color="textSecondary">
                                    Aprobación: {result.passRate}%
                                  </Typography>
                                )}
                                {result.minScore && result.maxScore && (
                                  <Typography variant="caption" color="textSecondary">
                                    Rango: {result.minScore} - {result.maxScore}
                                  </Typography>
                                )}
                              </Box>
                              <IconButton
                                size="small"
                                onClick={() => deleteResultMutation.mutate(result.id)}
                                color="error"
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Box>
                          </Paper>
                        </Grid>
                      ))}
                    </Grid>
                  ) : (
                    <Typography variant="body2" color="textSecondary" align="center" sx={{ py: 2 }}>
                      No hay resultados registrados para este ensayo
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>

      <PaesExamForm
        open={openExamForm}
        onClose={() => {
          setOpenExamForm(false)
          setSelectedExam(null)
        }}
        onSubmit={handleSubmitExam}
        initialData={selectedExam}
      />

      {selectedExam && (
        <PaesResultForm
          open={openResultForm}
          onClose={() => {
            setOpenResultForm(false)
            setSelectedExam(null)
            setSelectedResult(null)
          }}
          onSubmit={handleSubmitResult}
          examId={selectedExam.id}
          initialData={selectedResult}
        />
      )}

      <ConfirmDialog
        open={deleteConfirm !== null}
        title="Eliminar Ensayo PAES"
        message="¿Estás seguro de que deseas eliminar este ensayo y todos sus resultados? Esta acción no se puede deshacer."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm(null)}
        confirmText="Eliminar"
        cancelText="Cancelar"
        confirmColor="error"
      />
    </Container>
  )
}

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
  IconButton,
  Chip,
  CircularProgress,
  Tabs,
  Tab,
  Divider,
} from '@mui/material'
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Event as EventIcon,
  AccessTime as TimeIcon,
  People as PeopleIcon,
  Assignment as TopicsIcon,
  CheckCircle as AgreementsIcon,
  PictureAsPdf as PdfIcon,
  TableChart as ExcelIcon,
} from '@mui/icons-material'
import dayjs from 'dayjs'
import api from '../services/api'
import MeetingForm from '../components/MeetingForm'
import ConfirmDialog from '../components/ConfirmDialog'
import { useNotification } from '../hooks/useNotification'
import { exportMeetingToPDF } from '../utils/exportPDF'
import { exportMeetingsToExcel } from '../utils/exportExcel'

const typeLabels: Record<string, string> = {
  level: 'Reunión de Nivel',
  department: 'Jefatura Departamento',
  utp: 'UTP',
  direction: 'Dirección',
  teachers: 'Profesores',
  other: 'Otra',
}

const typeColors: Record<string, 'primary' | 'secondary' | 'success' | 'warning' | 'info' | 'error' | 'default'> = {
  level: 'primary',
  department: 'secondary',
  utp: 'success',
  direction: 'warning',
  teachers: 'info',
  other: 'default',
}

export default function Meetings() {
  const [openForm, setOpenForm] = useState(false)
  const [selectedMeeting, setSelectedMeeting] = useState<any>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)
  const [tabValue, setTabValue] = useState(0)
  const queryClient = useQueryClient()
  const { showSuccess, showError } = useNotification()

  const { data: meetings, isLoading } = useQuery({
    queryKey: ['meetings'],
    queryFn: async () => {
      const response = await api.get('/meetings')
      return response.data
    },
  })

  const { data: stats } = useQuery({
    queryKey: ['meetings-stats'],
    queryFn: async () => {
      const response = await api.get('/meetings/stats')
      return response.data
    },
  })

  const createMutation = useMutation({
    mutationFn: (data: any) => api.post('/meetings', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] })
      queryClient.invalidateQueries({ queryKey: ['meetings-stats'] })
      showSuccess('Reunión creada exitosamente')
      setOpenForm(false)
      setSelectedMeeting(null)
    },
    onError: () => {
      showError('Error al crear la reunión')
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      api.patch(`/meetings/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] })
      queryClient.invalidateQueries({ queryKey: ['meetings-stats'] })
      showSuccess('Reunión actualizada exitosamente')
      setOpenForm(false)
      setSelectedMeeting(null)
    },
    onError: () => {
      showError('Error al actualizar la reunión')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/meetings/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meetings'] })
      queryClient.invalidateQueries({ queryKey: ['meetings-stats'] })
      showSuccess('Reunión eliminada exitosamente')
      setDeleteConfirm(null)
    },
    onError: () => {
      showError('Error al eliminar la reunión')
      setDeleteConfirm(null)
    },
  })

  const handleCreate = () => {
    setSelectedMeeting(null)
    setOpenForm(true)
  }

  const handleEdit = (meeting: any) => {
    setSelectedMeeting(meeting)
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
    if (selectedMeeting) {
      updateMutation.mutate({ id: selectedMeeting.id, data })
    } else {
      createMutation.mutate(data)
    }
  }

  const today = dayjs().format('YYYY-MM-DD')
  const filteredMeetings = meetings?.filter((meeting: any) => {
    if (tabValue === 0) return true
    if (tabValue === 1) return meeting.date >= today
    if (tabValue === 2) return meeting.date < today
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
          Reuniones y Minutas
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="outlined"
            startIcon={<ExcelIcon />}
            onClick={() => exportMeetingsToExcel(meetings || [])}
            disabled={!meetings || meetings.length === 0}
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
            Nueva Reunión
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
                Total Reuniones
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
                {stats.upcoming}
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
                Próximas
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
                {stats.past}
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
                Realizadas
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
                color="secondary.main"
                sx={{
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  textShadow: '0 0 20px rgba(124, 77, 255, 0.4)',
                }}
              >
                {stats.thisMonth}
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
                Este Mes
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* Tabs */}
      <Paper sx={{ mb: 2 }}>
        <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)}>
          <Tab label="Todas" />
          <Tab label="Próximas" />
          <Tab label="Pasadas" />
        </Tabs>
      </Paper>

      {/* Lista de Reuniones */}
      <Grid container spacing={2}>
        {filteredMeetings?.length === 0 ? (
          <Grid item xs={12}>
            <Paper sx={{ p: 3, textAlign: 'center' }}>
              <Typography variant="body1" color="textSecondary">
                No hay reuniones registradas
              </Typography>
            </Paper>
          </Grid>
        ) : (
          filteredMeetings?.map((meeting: any) => {
            const isPast = meeting.date < today
            return (
              <Grid item xs={12} md={6} key={meeting.id}>
                <Card
                  sx={{
                    opacity: isPast ? 0.85 : 1,
                    background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                    backgroundColor: (theme) => theme.palette.primary.dark,
                    border: '1px solid',
                    borderColor: isPast ? 'rgba(178, 186, 194, 0.2)' : 'rgba(94, 179, 246, 0.8)',
                    borderLeft: 4,
                    borderLeftColor: isPast ? 'grey.400' : 'primary.main',
                    borderRadius: 3,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: isPast ? 'rgba(178, 186, 194, 0.4)' : 'rgba(94, 179, 246, 0.8)',
                      boxShadow: isPast
                        ? '0 4px 20px rgba(178, 186, 194, 0.1)'
                        : '0 4px 20px rgba(94, 179, 246, 0.8)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  <CardContent>
                    <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                      <Typography
                        variant="h6"
                        component="div"
                        sx={{
                          fontWeight: 600,
                          letterSpacing: '-0.01em',
                          color: '#ffffff',
                        }}
                      >
                        {typeLabels[meeting.type]}
                      </Typography>
                      <Chip
                        label={typeLabels[meeting.type]}
                        color={typeColors[meeting.type]}
                        size="small"
                        sx={{
                          fontWeight: 600,
                          fontSize: '0.75rem',
                          letterSpacing: '0.02em',
                          borderRadius: 1.5,
                        }}
                      />
                    </Box>

                    <Box display="flex" alignItems="center" gap={1} mb={1}>
                      <EventIcon fontSize="small" sx={{ color: 'rgba(94, 179, 246, 0.7)' }} />
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 500,
                          fontSize: '0.875rem',
                          letterSpacing: '0.01em',
                          color: 'rgba(255, 255, 255, 0.9)',
                        }}
                      >
                        {dayjs(meeting.date).format('DD/MM/YYYY')}
                      </Typography>
                      <TimeIcon fontSize="small" sx={{ ml: 1, color: 'rgba(94, 179, 246, 0.7)' }} />
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 500,
                          fontSize: '0.875rem',
                          letterSpacing: '0.01em',
                          color: 'rgba(255, 255, 255, 0.9)',
                        }}
                      >
                        {meeting.time}
                      </Typography>
                    </Box>

                    {meeting.participants && (
                      <>
                        <Divider sx={{ my: 1, borderColor: 'rgba(94, 179, 246, 0.1)' }} />
                        <Box display="flex" alignItems="flex-start" gap={1} mb={1}>
                          <PeopleIcon fontSize="small" sx={{ color: 'rgba(94, 179, 246, 0.7)' }} />
                          <Typography
                            variant="body2"
                            sx={{
                              color: '#ffffff',
                              fontSize: '0.85rem',
                              letterSpacing: '0.01em',
                              lineHeight: 1.6,
                            }}
                          >
                            {meeting.participants}
                          </Typography>
                        </Box>
                      </>
                    )}

                    {meeting.topics && (
                      <>
                        <Divider sx={{ my: 1, borderColor: 'rgba(94, 179, 246, 0.1)' }} />
                        <Box display="flex" alignItems="flex-start" gap={1} mb={1}>
                          <TopicsIcon fontSize="small" sx={{ color: 'rgba(94, 179, 246, 0.7)' }} />
                          <Typography
                            variant="body2"
                            sx={{
                              color: '#ffffff',
                              fontSize: '0.85rem',
                              letterSpacing: '0.01em',
                              lineHeight: 1.6,
                              whiteSpace: 'pre-line',
                            }}
                          >
                            {meeting.topics.length > 150
                              ? meeting.topics.substring(0, 150) + '...'
                              : meeting.topics}
                          </Typography>
                        </Box>
                      </>
                    )}

                    {meeting.agreements && (
                      <>
                        <Divider sx={{ my: 1, borderColor: 'rgba(94, 179, 246, 0.1)' }} />
                        <Box display="flex" alignItems="flex-start" gap={1}>
                          <AgreementsIcon fontSize="small" sx={{ color: 'rgba(0, 255, 136, 0.7)' }} />
                          <Typography
                            variant="body2"
                            sx={{
                              color: '#ffffff',
                              fontSize: '0.85rem',
                              letterSpacing: '0.01em',
                              lineHeight: 1.6,
                              whiteSpace: 'pre-line',
                            }}
                          >
                            {meeting.agreements.length > 150
                              ? meeting.agreements.substring(0, 150) + '...'
                              : meeting.agreements}
                          </Typography>
                        </Box>
                      </>
                    )}
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'flex-end', p: 2, pt: 0 }}>
                    <IconButton
                      size="small"
                      onClick={() => exportMeetingToPDF(meeting)}
                      title="Exportar minuta PDF"
                      sx={{
                        color: '#E74C3C',
                        '&:hover': {
                          background: 'rgba(231, 76, 60, 0.1)',
                          color: '#C0392B',
                        },
                      }}
                    >
                      <PdfIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleEdit(meeting)}
                      sx={{
                        color: '#5B9FD8',
                        '&:hover': {
                          background: 'rgba(94, 179, 246, 0.1)',
                          color: '#7DB8E8',
                        },
                      }}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(meeting.id)}
                      sx={{
                        color: '#ff3366',
                        '&:hover': {
                          background: 'rgba(255, 51, 102, 0.1)',
                          color: '#ff5588',
                        },
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </CardActions>
                </Card>
              </Grid>
            )
          })
        )}
      </Grid>

      <MeetingForm
        open={openForm}
        onClose={() => {
          setOpenForm(false)
          setSelectedMeeting(null)
        }}
        onSubmit={handleSubmit}
        initialData={selectedMeeting}
      />

      <ConfirmDialog
        open={deleteConfirm !== null}
        title="Eliminar Reunión"
        message="¿Estás seguro de que deseas eliminar esta reunión? Esta acción no se puede deshacer."
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm(null)}
        confirmText="Eliminar"
        cancelText="Cancelar"
        confirmColor="error"
      />
    </Container>
  )
}

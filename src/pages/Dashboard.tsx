import { useQuery } from '@tanstack/react-query'
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  CircularProgress,
} from '@mui/material'
import {
  Assignment as AssignmentIcon,
  CheckBox as TaskIcon,
  Visibility as ObservationIcon,
  School as PaesIcon,
  Assessment as AssessmentIcon,
  MeetingRoom as MeetingIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material'
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import api from '../services/api'

interface StatCard {
  title: string
  value: number
  icon: React.ReactNode
  color: string
  gradient: string
}

const COLORS = ['#4A90E2', '#5CB85C', '#F7B731', '#E74C3C', '#9B59B6', '#3498DB']

export default function Dashboard() {
  const { data: activitiesStats, isLoading: loadingActivities } = useQuery({
    queryKey: ['activities-stats'],
    queryFn: async () => {
      const response = await api.get('/activities/stats')
      return response.data
    },
  })

  const { data: tasksStats, isLoading: loadingTasks } = useQuery({
    queryKey: ['tasks-stats'],
    queryFn: async () => {
      const response = await api.get('/tasks/stats')
      return response.data
    },
  })

  const { data: observationsStats, isLoading: loadingObservations } = useQuery({
    queryKey: ['observations-stats'],
    queryFn: async () => {
      const response = await api.get('/observations/stats')
      return response.data
    },
  })

  const { data: paesStats, isLoading: loadingPaes } = useQuery({
    queryKey: ['paes-stats'],
    queryFn: async () => {
      const response = await api.get('/paes/exams/stats')
      return response.data
    },
  })

  const { data: assessmentsStats, isLoading: loadingAssessments } = useQuery({
    queryKey: ['assessments-stats'],
    queryFn: async () => {
      const response = await api.get('/assessments/stats')
      return response.data
    },
  })

  const { data: meetingsStats, isLoading: loadingMeetings } = useQuery({
    queryKey: ['meetings-stats'],
    queryFn: async () => {
      const response = await api.get('/meetings/stats')
      return response.data
    },
  })

  if (loadingActivities || loadingTasks || loadingObservations || loadingPaes || loadingAssessments || loadingMeetings) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress size={60} thickness={4} />
      </Box>
    )
  }

  const stats: StatCard[] = [
    {
      title: 'Actividades',
      value: activitiesStats?.reduce((acc: number, item: any) => acc + parseInt(item.count), 0) || 0,
      icon: <AssignmentIcon sx={{ fontSize: 36 }} />,
      color: '#4A90E2',
      gradient: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
    },
    {
      title: 'Tareas Pendientes',
      value: tasksStats?.find((s: any) => s.status === 'todo')?.count || 0,
      icon: <TaskIcon sx={{ fontSize: 36 }} />,
      color: '#F7B731',
      gradient: 'linear-gradient(135deg, #F7B731 0%, #F9CA5B 100%)',
    },
    {
      title: 'Observaciones',
      value: observationsStats?.total || 0,
      icon: <ObservationIcon sx={{ fontSize: 36 }} />,
      color: '#9B59B6',
      gradient: 'linear-gradient(135deg, #9B59B6 0%, #B370CF 100%)',
    },
    {
      title: 'Ensayos PAES',
      value: paesStats?.total || 0,
      icon: <PaesIcon sx={{ fontSize: 36 }} />,
      color: '#E74C3C',
      gradient: 'linear-gradient(135deg, #E74C3C 0%, #EC7063 100%)',
    },
    {
      title: 'Evaluaciones',
      value: assessmentsStats?.total || 0,
      icon: <AssessmentIcon sx={{ fontSize: 36 }} />,
      color: '#5CB85C',
      gradient: 'linear-gradient(135deg, #5CB85C 0%, #7ACC7A 100%)',
    },
    {
      title: 'Reuniones',
      value: meetingsStats?.total || 0,
      icon: <MeetingIcon sx={{ fontSize: 36 }} />,
      color: '#3498DB',
      gradient: 'linear-gradient(135deg, #3498DB 0%, #5DADE2 100%)',
    },
  ]

  // Datos para gráficos
  const activitiesChartData = activitiesStats?.map((item: any) => ({
    name: item.type === 'observation' ? 'Observaciones' :
      item.type === 'assessment' ? 'Evaluaciones' :
        item.type === 'meeting' ? 'Reuniones' :
          item.type === 'paes' ? 'PAES' :
            item.type === 'replacement' ? 'Reemplazos' : 'Otras',
    cantidad: parseInt(item.count),
  })) || []

  const tasksChartData = tasksStats?.map((item: any) => ({
    name: item.status === 'todo' ? 'Por Hacer' :
      item.status === 'in_progress' ? 'En Progreso' : 'Completadas',
    value: parseInt(item.count),
  })) || []

  const paesChartData = paesStats ? [
    { name: 'Total', value: paesStats.total || 0 },
    { name: 'M1', value: paesStats.byType?.M1 || 0 },
    { name: 'M2', value: paesStats.byType?.M2 || 0 },
    { name: 'Aplicados', value: paesStats.byStatus?.applied || 0 },
    { name: 'Analizados', value: paesStats.byStatus?.analyzed || 0 },
  ] : []

  const meetingsChartData = meetingsStats?.byType ? Object.entries(meetingsStats.byType).map(([key, value]) => ({
    name: key === 'level' ? 'Nivel' :
      key === 'department' ? 'Depto' :
        key === 'utp' ? 'UTP' :
          key === 'direction' ? 'Dirección' :
            key === 'teachers' ? 'Profes' : 'Otras',
    cantidad: value as number,
  })) : []

  return (
    <Container maxWidth="xl" className="fade-in">
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            letterSpacing: '-0.02em',
            background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            mb: 1,
          }}
        >
          Dashboard
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            color: '#7F8C8D',
            fontWeight: 500,
            fontSize: '1.1rem',
          }}
        >
          Resumen de actividades del Departamento de Matemáticas
        </Typography>
      </Box>

      {/* Stat Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={4} lg={2} key={index}>
            <Paper
              elevation={0}
              className="card-hover"
              sx={{
                p: 3,
                height: '100%',
                background: 'white',
                borderRadius: 3,
                border: '1px solid rgba(74, 144, 226, 0.12)',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  borderColor: stat.color,
                  boxShadow: `0 12px 32px ${stat.color}20`,
                },
              }}
            >
              {/* Icon Background */}
              <Box
                sx={{
                  position: 'absolute',
                  top: -10,
                  right: -10,
                  width: 100,
                  height: 100,
                  borderRadius: '50%',
                  background: `${stat.color}08`,
                  opacity: 0.5,
                }}
              />

              {/* Icon */}
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 2,
                  background: stat.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  mb: 2,
                  boxShadow: `0 8px 16px ${stat.color}30`,
                }}
              >
                {stat.icon}
              </Box>

              {/* Value */}
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  color: '#2C3E50',
                  mb: 0.5,
                  fontSize: '2.5rem',
                }}
              >
                {stat.value}
              </Typography>

              {/* Title */}
              <Typography
                variant="body2"
                sx={{
                  color: '#7F8C8D',
                  fontWeight: 500,
                  fontSize: '0.9rem',
                }}
              >
                {stat.title}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Charts */}
      <Grid container spacing={3}>
        {/* Actividades por Tipo */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              background: 'white',
              border: '1px solid rgba(74, 144, 226, 0.12)',
              height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: 2,
                }}
              >
                <TrendingUpIcon sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#2C3E50' }}>
                Actividades por Tipo
              </Typography>
            </Box>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={activitiesChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8EEF5" />
                <XAxis dataKey="name" stroke="#7F8C8D" style={{ fontSize: '0.85rem' }} />
                <YAxis stroke="#7F8C8D" style={{ fontSize: '0.85rem' }} />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid rgba(74, 144, 226, 0.2)',
                    borderRadius: 8,
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.15)',
                  }}
                />
                <Legend />
                <Bar dataKey="cantidad" fill="#4A90E2" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Tareas por Estado */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              background: 'white',
              border: '1px solid rgba(74, 144, 226, 0.12)',
              height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #F7B731 0%, #F9CA5B 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: 2,
                }}
              >
                <TaskIcon sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#2C3E50' }}>
                Tareas por Estado
              </Typography>
            </Box>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={tasksChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {tasksChartData.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid rgba(74, 144, 226, 0.2)',
                    borderRadius: 8,
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.15)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Ensayos PAES */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              background: 'white',
              border: '1px solid rgba(74, 144, 226, 0.12)',
              height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #E74C3C 0%, #EC7063 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: 2,
                }}
              >
                <PaesIcon sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#2C3E50' }}>
                Ensayos PAES
              </Typography>
            </Box>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={paesChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8EEF5" />
                <XAxis dataKey="name" stroke="#7F8C8D" style={{ fontSize: '0.85rem' }} />
                <YAxis stroke="#7F8C8D" style={{ fontSize: '0.85rem' }} />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid rgba(74, 144, 226, 0.2)',
                    borderRadius: 8,
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.15)',
                  }}
                />
                <Legend />
                <Bar dataKey="value" fill="#E74C3C" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Reuniones por Tipo */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              background: 'white',
              border: '1px solid rgba(74, 144, 226, 0.12)',
              height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #3498DB 0%, #5DADE2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: 2,
                }}
              >
                <MeetingIcon sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#2C3E50' }}>
                Reuniones por Tipo
              </Typography>
            </Box>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={meetingsChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8EEF5" />
                <XAxis dataKey="name" stroke="#7F8C8D" style={{ fontSize: '0.85rem' }} />
                <YAxis stroke="#7F8C8D" style={{ fontSize: '0.85rem' }} />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid rgba(74, 144, 226, 0.2)',
                    borderRadius: 8,
                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.15)',
                  }}
                />
                <Legend />
                <Bar dataKey="cantidad" fill="#3498DB" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Evaluaciones */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              background: 'linear-gradient(135deg, rgba(92, 184, 92, 0.08) 0%, rgba(92, 184, 92, 0.04) 100%)',
              border: '1px solid rgba(92, 184, 92, 0.2)',
              height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #5CB85C 0%, #7ACC7A 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: 2,
                }}
              >
                <AssessmentIcon sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#2C3E50' }}>
                Estado de Evaluaciones
              </Typography>
            </Box>
            <Grid container spacing={3}>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h2" sx={{ color: '#5CB85C', fontWeight: 700 }}>
                    {assessmentsStats?.approved || 0}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#7F8C8D', fontWeight: 500, mt: 1 }}>
                    Aprobadas
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h2" sx={{ color: '#F7B731', fontWeight: 700 }}>
                    {assessmentsStats?.pending || 0}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#7F8C8D', fontWeight: 500, mt: 1 }}>
                    Pendientes
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ textAlign: 'center', mt: 2 }}>
                  <Typography variant="h3" sx={{ color: '#4A90E2', fontWeight: 700 }}>
                    {assessmentsStats?.avgReviewTime || 0} días
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#7F8C8D', fontWeight: 500, mt: 1 }}>
                    Tiempo Promedio de Revisión
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Observaciones */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3,
              background: 'linear-gradient(135deg, rgba(155, 89, 182, 0.08) 0%, rgba(155, 89, 182, 0.04) 100%)',
              border: '1px solid rgba(155, 89, 182, 0.2)',
              height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #9B59B6 0%, #B370CF 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: 2,
                }}
              >
                <ObservationIcon sx={{ color: 'white', fontSize: 24 }} />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#2C3E50' }}>
                Observaciones de Clases
              </Typography>
            </Box>
            <Grid container spacing={3}>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h2" sx={{ color: '#9B59B6', fontWeight: 700 }}>
                    {observationsStats?.total || 0}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#7F8C8D', fontWeight: 500, mt: 1 }}>
                    Total
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="h2" sx={{ color: '#F7B731', fontWeight: 700 }}>
                    {observationsStats?.pendingFollowUp || 0}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#7F8C8D', fontWeight: 500, mt: 1 }}>
                    Seguimientos Pendientes
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Box sx={{ textAlign: 'center', mt: 2 }}>
                  <Typography variant="h3" sx={{ color: '#5CB85C', fontWeight: 700 }}>
                    {observationsStats?.avgRubric ? observationsStats.avgRubric.toFixed(1) : '0.0'}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#7F8C8D', fontWeight: 500, mt: 1 }}>
                    Promedio Rúbrica (de 4)
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}

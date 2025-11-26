import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Calendar, dateFnsLocalizer } from 'react-big-calendar'
import { format, parse, startOfWeek, getDay } from 'date-fns'
import { es } from 'date-fns/locale'
import { Container, Typography, Box, Paper, CircularProgress } from '@mui/material'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import api from '../services/api'
import dayjs from 'dayjs'

const locales = {
  es: es,
}

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
})

export default function CalendarPage() {
  const [view, setView] = useState<'month' | 'week' | 'day'>('month')

  // Obtener datos de la API
  const { data: activities = [], isLoading: loadingActivities } = useQuery({
    queryKey: ['activities'],
    queryFn: async () => {
      const response = await api.get('/activities')
      return response.data
    },
  })

  const { data: meetings = [], isLoading: loadingMeetings } = useQuery({
    queryKey: ['meetings'],
    queryFn: async () => {
      const response = await api.get('/meetings')
      return response.data
    },
  })

  const { data: observations = [], isLoading: loadingObservations } = useQuery({
    queryKey: ['observations'],
    queryFn: async () => {
      const response = await api.get('/observations')
      return response.data
    },
  })

  const { data: paes = [], isLoading: loadingPaes } = useQuery({
    queryKey: ['paes-exams'],
    queryFn: async () => {
      const response = await api.get('/paes-exams')
      return response.data
    },
  })

  // Transformar datos en eventos del calendario
  const events = useMemo(() => {
    const calendarEvents: any[] = []

    // Agregar actividades
    activities.forEach((activity: any) => {
      const date = dayjs(activity.date)
      calendarEvents.push({
        id: `activity-${activity.id}`,
        title: `Actividad: ${activity.description}`,
        start: date.toDate(),
        end: date.add(activity.duration || 60, 'minute').toDate(),
        type: 'activity',
      })
    })

    // Agregar reuniones
    meetings.forEach((meeting: any) => {
      const date = dayjs(meeting.date)
      calendarEvents.push({
        id: `meeting-${meeting.id}`,
        title: `Reunión: ${meeting.type}`,
        start: date.toDate(),
        end: date.add(1, 'hour').toDate(),
        type: 'meeting',
      })
    })

    // Agregar observaciones
    observations.forEach((observation: any) => {
      const date = dayjs(observation.date)
      calendarEvents.push({
        id: `observation-${observation.id}`,
        title: `Observación: ${observation.teacherName} - ${observation.course}`,
        start: date.toDate(),
        end: date.add(45, 'minute').toDate(),
        type: 'observation',
      })
    })

    // Agregar ensayos PAES aplicados
    paes.forEach((exam: any) => {
      if (exam.dateApplied) {
        const date = dayjs(exam.dateApplied)
        calendarEvents.push({
          id: `paes-${exam.id}`,
          title: `PAES: ${exam.name}`,
          start: date.toDate(),
          end: date.add(2, 'hour').toDate(),
          type: 'paes',
        })
      }
    })

    return calendarEvents
  }, [activities, meetings, observations, paes])

  const isLoading = loadingActivities || loadingMeetings || loadingObservations || loadingPaes

  const eventStyleGetter = (event: any) => {
    const colors: Record<string, string> = {
      meeting: '#3498DB',
      paes: '#E74C3C',
      observation: '#9B59B6',
      activity: '#4A90E2',
    }

    return {
      style: {
        backgroundColor: colors[event.type] || '#4A90E2',
        borderRadius: '5px',
        opacity: 0.9,
        color: 'white',
        border: '0px',
        display: 'block',
        fontWeight: 500,
      },
    }
  }

  if (isLoading) {
    return (
      <Container maxWidth="xl" sx={{ mt: 4, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress size={60} />
      </Container>
    )
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 4 }}>
      <Box sx={{ mb: 3 }}>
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
          Calendario
        </Typography>
        <Typography variant="subtitle1" sx={{ color: '#7F8C8D' }}>
          Vista general de actividades, reuniones y eventos
        </Typography>
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 3,
          border: '1px solid rgba(74, 144, 226, 0.12)',
          '& .rbc-calendar': {
            minHeight: '600px',
          },
          '& .rbc-header': {
            padding: '10px',
            fontWeight: 600,
            color: '#4A90E2',
          },
          '& .rbc-today': {
            backgroundColor: 'rgba(74, 144, 226, 0.1)',
          },
          '& .rbc-toolbar button': {
            color: '#4A90E2',
            borderColor: '#4A90E2',
            '&:hover': {
              backgroundColor: 'rgba(74, 144, 226, 0.1)',
            },
            '&.rbc-active': {
              backgroundColor: '#4A90E2',
              color: 'white',
            },
          },
        }}
      >
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 600 }}
          view={view}
          onView={setView}
          eventPropGetter={eventStyleGetter}
          messages={{
            next: 'Siguiente',
            previous: 'Anterior',
            today: 'Hoy',
            month: 'Mes',
            week: 'Semana',
            day: 'Día',
            agenda: 'Agenda',
            date: 'Fecha',
            time: 'Hora',
            event: 'Evento',
            noEventsInRange: 'No hay eventos en este rango',
          }}
        />
      </Paper>
    </Container>
  )
}

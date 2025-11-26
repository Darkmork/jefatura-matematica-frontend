import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
    Box,
    TextField,
    InputAdornment,
    IconButton,
    Paper,
    List,
    ListItem,
    ListItemText,
    Typography,
    Chip,
    CircularProgress,
} from '@mui/material'
import {
    Search as SearchIcon,
    Close as CloseIcon,
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import dayjs from 'dayjs'

interface SearchResult {
    id: number
    title: string
    subtitle: string
    type: string
    path: string
}

interface GlobalSearchProps {
    onClose?: () => void
}

export default function GlobalSearch({ onClose }: GlobalSearchProps) {
    const [query, setQuery] = useState('')
    const [debouncedQuery, setDebouncedQuery] = useState('')
    const navigate = useNavigate()

    // Debounce para evitar demasiadas llamadas a la API
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedQuery(query)
        }, 300)

        return () => clearTimeout(timer)
    }, [query])

    // Búsqueda en actividades
    const { data: activities = [] } = useQuery({
        queryKey: ['activities'],
        queryFn: async () => {
            const response = await api.get('/activities')
            return response.data
        },
        staleTime: 30000,
    })

    // Búsqueda en tareas
    const { data: tasks = [] } = useQuery({
        queryKey: ['tasks'],
        queryFn: async () => {
            const response = await api.get('/tasks')
            return response.data
        },
        staleTime: 30000,
    })

    // Búsqueda en observaciones
    const { data: observations = [] } = useQuery({
        queryKey: ['observations'],
        queryFn: async () => {
            const response = await api.get('/observations')
            return response.data
        },
        staleTime: 30000,
    })

    // Búsqueda en evaluaciones
    const { data: assessments = [] } = useQuery({
        queryKey: ['assessments'],
        queryFn: async () => {
            const response = await api.get('/assessments')
            return response.data
        },
        staleTime: 30000,
    })

    // Búsqueda en reuniones
    const { data: meetings = [] } = useQuery({
        queryKey: ['meetings'],
        queryFn: async () => {
            const response = await api.get('/meetings')
            return response.data
        },
        staleTime: 30000,
    })

    // Filtrar resultados basados en la búsqueda
    const results: SearchResult[] = []

    if (debouncedQuery.length >= 2) {
        const searchLower = debouncedQuery.toLowerCase()

        // Buscar en actividades
        activities.forEach((activity: any) => {
            const matches =
                activity.description?.toLowerCase().includes(searchLower) ||
                activity.type?.toLowerCase().includes(searchLower) ||
                activity.notes?.toLowerCase().includes(searchLower)

            if (matches) {
                results.push({
                    id: activity.id,
                    title: `Actividad: ${activity.description}`,
                    subtitle: dayjs(activity.date).format('DD/MM/YYYY'),
                    type: 'activity',
                    path: '/app/activities',
                })
            }
        })

        // Buscar en tareas
        tasks.forEach((task: any) => {
            const matches =
                task.title?.toLowerCase().includes(searchLower) ||
                task.description?.toLowerCase().includes(searchLower)

            if (matches) {
                results.push({
                    id: task.id,
                    title: `Tarea: ${task.title}`,
                    subtitle: task.status === 'completed' ? 'Completada' : task.status === 'in_progress' ? 'En Progreso' : 'Pendiente',
                    type: 'task',
                    path: '/app/tasks',
                })
            }
        })

        // Buscar en observaciones
        observations.forEach((observation: any) => {
            const matches =
                observation.teacherName?.toLowerCase().includes(searchLower) ||
                observation.course?.toLowerCase().includes(searchLower) ||
                observation.comments?.toLowerCase().includes(searchLower)

            if (matches) {
                results.push({
                    id: observation.id,
                    title: `Observación: ${observation.teacherName} - ${observation.course}`,
                    subtitle: dayjs(observation.date).format('DD/MM/YYYY'),
                    type: 'observation',
                    path: '/app/observations',
                })
            }
        })

        // Buscar en evaluaciones
        assessments.forEach((assessment: any) => {
            const matches =
                assessment.type?.toLowerCase().includes(searchLower) ||
                assessment.teacher?.toLowerCase().includes(searchLower) ||
                assessment.course?.toLowerCase().includes(searchLower)

            if (matches) {
                results.push({
                    id: assessment.id,
                    title: `Evaluación: ${assessment.type} - ${assessment.course}`,
                    subtitle: `${assessment.teacher} | ${assessment.approved ? 'Aprobada' : 'Pendiente'}`,
                    type: 'assessment',
                    path: '/app/assessments',
                })
            }
        })

        // Buscar en reuniones
        meetings.forEach((meeting: any) => {
            const matches =
                meeting.type?.toLowerCase().includes(searchLower) ||
                meeting.participants?.toLowerCase().includes(searchLower) ||
                meeting.topics?.toLowerCase().includes(searchLower)

            if (matches) {
                results.push({
                    id: meeting.id,
                    title: `Reunión: ${meeting.type}`,
                    subtitle: dayjs(meeting.date).format('DD/MM/YYYY'),
                    type: 'meeting',
                    path: '/app/meetings',
                })
            }
        })
    }

    const handleResultClick = (path: string) => {
        navigate(path)
        setQuery('')
        setDebouncedQuery('')
        onClose?.()
    }

    const handleSearch = (value: string) => {
        setQuery(value)
    }

    const getTypeColor = (type: string) => {
        const colors: Record<string, string> = {
            activity: '#4A90E2',
            task: '#5CB85C',
            observation: '#9B59B6',
            assessment: '#F7B731',
            meeting: '#3498DB',
            paes: '#E74C3C',
        }
        return colors[type] || '#7F8C8D'
    }

    const getTypeLabel = (type: string) => {
        const labels: Record<string, string> = {
            activity: 'Actividad',
            task: 'Tarea',
            observation: 'Observación',
            assessment: 'Evaluación',
            meeting: 'Reunión',
            paes: 'PAES',
        }
        return labels[type] || type
    }

    return (
        <Box sx={{ position: 'relative', width: '100%', maxWidth: 600 }}>
            <TextField
                fullWidth
                placeholder="Buscar en todo el sistema..."
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchIcon sx={{ color: '#7F8C8D' }} />
                        </InputAdornment>
                    ),
                    endAdornment: query && (
                        <InputAdornment position="end">
                            <IconButton
                                size="small"
                                onClick={() => {
                                    setQuery('')
                                    setDebouncedQuery('')
                                }}
                            >
                                <CloseIcon fontSize="small" />
                            </IconButton>
                        </InputAdornment>
                    ),
                }}
                sx={{
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 3,
                        backgroundColor: '#fff',
                    },
                }}
            />

            {results.length > 0 && (
                <Paper
                    elevation={8}
                    sx={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        right: 0,
                        mt: 1,
                        maxHeight: 400,
                        overflow: 'auto',
                        zIndex: 1300,
                        borderRadius: 3,
                    }}
                >
                    <List sx={{ p: 0 }}>
                        {results.map((result) => (
                            <ListItem
                                key={result.id}
                                button
                                onClick={() => handleResultClick(result.path)}
                                sx={{
                                    borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
                                    '&:hover': {
                                        backgroundColor: 'rgba(74, 144, 226, 0.04)',
                                    },
                                    '&:last-child': {
                                        borderBottom: 'none',
                                    },
                                }}
                            >
                                <ListItemText
                                    primary={
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <Typography variant="body1">{result.title}</Typography>
                                            <Chip
                                                label={getTypeLabel(result.type)}
                                                size="small"
                                                sx={{
                                                    backgroundColor: `${getTypeColor(result.type)}15`,
                                                    color: getTypeColor(result.type),
                                                    fontWeight: 600,
                                                    fontSize: '0.7rem',
                                                }}
                                            />
                                        </Box>
                                    }
                                    secondary={result.subtitle}
                                />
                            </ListItem>
                        ))}
                    </List>
                </Paper>
            )}

            {debouncedQuery.length >= 2 && results.length === 0 && (
                <Paper
                    elevation={8}
                    sx={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        right: 0,
                        mt: 1,
                        p: 3,
                        zIndex: 1300,
                        borderRadius: 3,
                        textAlign: 'center',
                    }}
                >
                    <Typography variant="body2" color="textSecondary">
                        No se encontraron resultados para "{debouncedQuery}"
                    </Typography>
                </Paper>
            )}
        </Box>
    )
}

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
    Container,
    Typography,
    Box,
    Grid,
    Paper,
    Card,
    CardContent,
    LinearProgress,
} from '@mui/material'
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    LineChart,
    Line,
} from 'recharts'
import api from '../services/api'

export default function PAESDashboard() {
    const { data: exams, isLoading } = useQuery({
        queryKey: ['paes-exams'],
        queryFn: () => api.get('/paes/exams').then((res) => res.data),
    })

    const { data: results } = useQuery({
        queryKey: ['paes-results'],
        queryFn: () => api.get('/paes/results').then((res) => res.data),
    })

    // Datos simulados para gráficos
    const courseData = [
        { course: '3°A', math: 650, language: 620, avg: 635 },
        { course: '3°B', math: 680, language: 660, avg: 670 },
        { course: '4°A', math: 720, language: 700, avg: 710 },
        { course: '4°B', math: 690, language: 680, avg: 685 },
    ]

    const evolutionData = [
        { month: 'Ago', avg: 620 },
        { month: 'Sep', avg: 645 },
        { month: 'Oct', avg: 670 },
        { month: 'Nov', avg: 695 },
    ]

    const stats = [
        { label: 'Ensayos Realizados', value: exams?.length || 0, color: '#E74C3C' },
        { label: 'Promedio General', value: '685', color: '#5CB85C' },
        { label: 'Mejor Puntaje', value: '720', color: '#F7B731' },
        { label: 'Participación', value: '95%', color: '#4A90E2' },
    ]

    if (isLoading) {
        return (
            <Container maxWidth="xl" sx={{ mt: 4 }}>
                <LinearProgress />
            </Container>
        )
    }

    return (
        <Container maxWidth="xl" sx={{ mt: 4 }}>
            <Box sx={{ mb: 4 }}>
                <Typography
                    variant="h3"
                    sx={{
                        fontWeight: 700,
                        background: 'linear-gradient(135deg, #E74C3C 0%, #EC7063 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        mb: 1,
                    }}
                >
                    Dashboard PAES
                </Typography>
                <Typography variant="subtitle1" sx={{ color: '#7F8C8D' }}>
                    Análisis y estadísticas de ensayos PAES
                </Typography>
            </Box>

            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {stats.map((stat, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                        <Card
                            sx={{
                                background: `linear-gradient(135deg, ${stat.color}15 0%, ${stat.color}08 100%)`,
                                border: `1px solid ${stat.color}30`,
                                borderRadius: 3,
                            }}
                        >
                            <CardContent>
                                <Typography variant="h4" sx={{ fontWeight: 700, color: stat.color, mb: 1 }}>
                                    {stat.value}
                                </Typography>
                                <Typography variant="body2" sx={{ color: '#7F8C8D' }}>
                                    {stat.label}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Charts */}
            <Grid container spacing={3}>
                {/* Resultados por Curso */}
                <Grid item xs={12} lg={6}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            border: '1px solid rgba(231, 76, 60, 0.12)',
                        }}
                    >
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                            Resultados por Curso
                        </Typography>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={courseData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ECF0F1" />
                                <XAxis dataKey="course" stroke="#7F8C8D" />
                                <YAxis stroke="#7F8C8D" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#fff',
                                        border: '1px solid #ECF0F1',
                                        borderRadius: '8px',
                                    }}
                                />
                                <Legend />
                                <Bar dataKey="math" fill="#E74C3C" name="Matemática" radius={[8, 8, 0, 0]} />
                                <Bar dataKey="language" fill="#3498DB" name="Lenguaje" radius={[8, 8, 0, 0]} />
                                <Bar dataKey="avg" fill="#5CB85C" name="Promedio" radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                {/* Evolución Temporal */}
                <Grid item xs={12} lg={6}>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 3,
                            borderRadius: 3,
                            border: '1px solid rgba(231, 76, 60, 0.12)',
                        }}
                    >
                        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
                            Evolución del Promedio
                        </Typography>
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={evolutionData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ECF0F1" />
                                <XAxis dataKey="month" stroke="#7F8C8D" />
                                <YAxis stroke="#7F8C8D" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#fff',
                                        border: '1px solid #ECF0F1',
                                        borderRadius: '8px',
                                    }}
                                />
                                <Legend />
                                <Line
                                    type="monotone"
                                    dataKey="avg"
                                    stroke="#E74C3C"
                                    strokeWidth={3}
                                    name="Promedio"
                                    dot={{ fill: '#E74C3C', r: 6 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    )
}

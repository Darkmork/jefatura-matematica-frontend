import { useNavigate } from 'react-router-dom'
import {
    Box,
    Container,
    Typography,
    Button,
    Grid,
    Paper,
    Card,
    CardContent,
} from '@mui/material'
import {
    School as SchoolIcon,
    Dashboard as DashboardIcon,
    Assignment as AssignmentIcon,
    Assessment as AssessmentIcon,
    BarChart as ChartIcon,
    CheckCircle as CheckIcon,
    Group as GroupIcon,
    Login as LoginIcon,
    ArrowForward as ArrowIcon,
} from '@mui/icons-material'

export default function Home() {
    const navigate = useNavigate()

    const features = [
        {
            icon: <DashboardIcon sx={{ fontSize: 48 }} />,
            title: 'Dashboard Intuitivo',
            description: 'Visualiza todas tus métricas y estadísticas en un solo lugar',
            color: '#4A90E2',
        },
        {
            icon: <AssignmentIcon sx={{ fontSize: 48 }} />,
            title: 'Gestión de Actividades',
            description: 'Registra y organiza todas las actividades del departamento',
            color: '#5CB85C',
        },
        {
            icon: <AssessmentIcon sx={{ fontSize: 48 }} />,
            title: 'Evaluaciones',
            description: 'Control completo de revisión de evaluaciones con checklist',
            color: '#F7B731',
        },
        {
            icon: <SchoolIcon sx={{ fontSize: 48 }} />,
            title: 'Ensayos PAES',
            description: 'Seguimiento de ensayos M1 y M2 con análisis de resultados',
            color: '#E74C3C',
        },
        {
            icon: <GroupIcon sx={{ fontSize: 48 }} />,
            title: 'Reuniones',
            description: 'Gestiona reuniones y minutas con seguimiento de acuerdos',
            color: '#9B59B6',
        },
        {
            icon: <ChartIcon sx={{ fontSize: 48 }} />,
            title: 'Reportes Automáticos',
            description: 'Genera reportes mensuales con un solo click',
            color: '#3498DB',
        },
    ]

    const benefits = [
        'Ahorra tiempo en tareas administrativas',
        'Mantén evidencia organizada para reuniones',
        'Toma decisiones basadas en datos',
        'Mejora la comunicación con dirección y UTP',
    ]

    return (
        <Box
            sx={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #F5F7FA 0%, #E8EEF5 100%)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Decorative elements */}
            <Box
                sx={{
                    position: 'absolute',
                    top: '-10%',
                    left: '-5%',
                    width: '600px',
                    height: '600px',
                    background: 'radial-gradient(circle, rgba(74, 144, 226, 0.08) 0%, transparent 70%)',
                    borderRadius: '50%',
                    animation: 'float 20s ease-in-out infinite',
                }}
            />
            <Box
                sx={{
                    position: 'absolute',
                    bottom: '-10%',
                    right: '-5%',
                    width: '700px',
                    height: '700px',
                    background: 'radial-gradient(circle, rgba(92, 184, 92, 0.06) 0%, transparent 70%)',
                    borderRadius: '50%',
                    animation: 'float 25s ease-in-out infinite reverse',
                }}
            />

            {/* Navigation Bar */}
            <Box
                sx={{
                    position: 'sticky',
                    top: 0,
                    zIndex: 100,
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderBottom: '1px solid rgba(74, 144, 226, 0.12)',
                    boxShadow: '0 2px 12px rgba(74, 144, 226, 0.08)',
                }}
            >
                <Container maxWidth="lg">
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            py: 2,
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Box
                                sx={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: '12px',
                                    background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 4px 12px rgba(74, 144, 226, 0.3)',
                                }}
                            >
                                <SchoolIcon sx={{ fontSize: 28, color: 'white' }} />
                            </Box>
                            <Typography
                                variant="h6"
                                sx={{
                                    fontWeight: 700,
                                    background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}
                            >
                                Jefatura Matemática
                            </Typography>
                        </Box>
                        <Button
                            variant="contained"
                            startIcon={<LoginIcon />}
                            onClick={() => navigate('/login')}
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
                            Iniciar Sesión
                        </Button>
                    </Box>
                </Container>
            </Box>

            {/* Hero Section */}
            <Container maxWidth="lg" sx={{ pt: 8, pb: 6 }}>
                <Box className="fade-in" sx={{ textAlign: 'center', mb: 8 }}>
                    <Typography
                        variant="h2"
                        sx={{
                            fontWeight: 700,
                            mb: 2,
                            background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            fontSize: { xs: '2.5rem', md: '3.5rem' },
                        }}
                    >
                        Sistema de Gestión Departamental
                    </Typography>
                    <Typography
                        variant="h5"
                        sx={{
                            color: '#7F8C8D',
                            mb: 4,
                            fontWeight: 500,
                            maxWidth: '800px',
                            mx: 'auto',
                        }}
                    >
                        Organiza, gestiona y optimiza todas las actividades del Departamento de Matemáticas
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Button
                            variant="contained"
                            size="large"
                            endIcon={<ArrowIcon />}
                            onClick={() => navigate('/login')}
                            sx={{
                                py: 1.5,
                                px: 4,
                                fontSize: '1.1rem',
                                background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
                                boxShadow: '0 8px 24px rgba(74, 144, 226, 0.3)',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #62b5f6 0%, #4A90E2 100%)',
                                    boxShadow: '0 12px 32px rgba(74, 144, 226, 0.4)',
                                    transform: 'translateY(-2px)',
                                },
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            }}
                        >
                            Comenzar Ahora
                        </Button>
                    </Box>
                </Box>

                {/* Features Grid */}
                <Typography
                    variant="h3"
                    sx={{
                        fontWeight: 700,
                        textAlign: 'center',
                        mb: 6,
                        color: '#2C3E50',
                    }}
                >
                    Funcionalidades Principales
                </Typography>
                <Grid container spacing={4} sx={{ mb: 8 }}>
                    {features.map((feature, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                            <Card
                                className="card-hover"
                                elevation={0}
                                sx={{
                                    height: '100%',
                                    borderRadius: 3,
                                    border: '1px solid rgba(74, 144, 226, 0.12)',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    '&:hover': {
                                        borderColor: feature.color,
                                        boxShadow: `0 12px 32px ${feature.color}20`,
                                    },
                                }}
                            >
                                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                                    <Box
                                        sx={{
                                            width: 80,
                                            height: 80,
                                            borderRadius: 3,
                                            background: `linear-gradient(135deg, ${feature.color}15 0%, ${feature.color}08 100%)`,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: feature.color,
                                            mx: 'auto',
                                            mb: 3,
                                            boxShadow: `0 4px 16px ${feature.color}20`,
                                        }}
                                    >
                                        {feature.icon}
                                    </Box>
                                    <Typography
                                        variant="h6"
                                        sx={{
                                            fontWeight: 600,
                                            mb: 2,
                                            color: '#2C3E50',
                                        }}
                                    >
                                        {feature.title}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            color: '#7F8C8D',
                                            lineHeight: 1.7,
                                        }}
                                    >
                                        {feature.description}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>

                {/* Benefits Section */}
                <Paper
                    elevation={0}
                    sx={{
                        p: 6,
                        borderRadius: 4,
                        background: 'linear-gradient(135deg, rgba(74, 144, 226, 0.08) 0%, rgba(92, 184, 92, 0.05) 100%)',
                        border: '1px solid rgba(74, 144, 226, 0.15)',
                        mb: 8,
                    }}
                >
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 700,
                            textAlign: 'center',
                            mb: 4,
                            color: '#2C3E50',
                        }}
                    >
                        ¿Por qué usar este sistema?
                    </Typography>
                    <Grid container spacing={3}>
                        {benefits.map((benefit, index) => (
                            <Grid item xs={12} sm={6} key={index}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Box
                                        sx={{
                                            width: 48,
                                            height: 48,
                                            borderRadius: 2,
                                            background: 'linear-gradient(135deg, #5CB85C 0%, #7ACC7A 100%)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0,
                                            boxShadow: '0 4px 12px rgba(92, 184, 92, 0.3)',
                                        }}
                                    >
                                        <CheckIcon sx={{ color: 'white', fontSize: 28 }} />
                                    </Box>
                                    <Typography
                                        variant="h6"
                                        sx={{
                                            fontWeight: 500,
                                            color: '#2C3E50',
                                        }}
                                    >
                                        {benefit}
                                    </Typography>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Paper>

                {/* CTA Section */}
                <Box
                    sx={{
                        textAlign: 'center',
                        py: 6,
                        px: 4,
                        borderRadius: 4,
                        background: 'linear-gradient(135deg, #4A90E2 0%, #62b5f6 100%)',
                        boxShadow: '0 12px 32px rgba(74, 144, 226, 0.3)',
                    }}
                >
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 700,
                            color: 'white',
                            mb: 2,
                        }}
                    >
                        ¿Listo para optimizar tu gestión?
                    </Typography>
                    <Typography
                        variant="h6"
                        sx={{
                            color: 'rgba(255, 255, 255, 0.9)',
                            mb: 4,
                            fontWeight: 400,
                        }}
                    >
                        Comienza a usar el sistema hoy mismo
                    </Typography>
                    <Button
                        variant="contained"
                        size="large"
                        endIcon={<LoginIcon />}
                        onClick={() => navigate('/login')}
                        sx={{
                            py: 1.5,
                            px: 4,
                            fontSize: '1.1rem',
                            background: 'white',
                            color: '#4A90E2',
                            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.1)',
                            '&:hover': {
                                background: 'rgba(255, 255, 255, 0.95)',
                                boxShadow: '0 6px 20px rgba(0, 0, 0, 0.15)',
                                transform: 'translateY(-2px)',
                            },
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        }}
                    >
                        Iniciar Sesión
                    </Button>
                </Box>
            </Container>

            {/* Footer */}
            <Box
                sx={{
                    py: 4,
                    background: 'rgba(255, 255, 255, 0.7)',
                    backdropFilter: 'blur(10px)',
                    borderTop: '1px solid rgba(74, 144, 226, 0.12)',
                    mt: 8,
                }}
            >
                <Container maxWidth="lg">
                    <Typography
                        variant="body2"
                        sx={{
                            textAlign: 'center',
                            color: '#7F8C8D',
                        }}
                    >
                        © 2025 Jefatura Departamento de Matemáticas • II–IV Medio
                    </Typography>
                </Container>
            </Box>
        </Box>
    )
}

import { Container, Typography, Paper, Grid, Button } from '@mui/material'
import { Download as DownloadIcon } from '@mui/icons-material'

export default function Reports() {
  return (
    <Container maxWidth="lg">
      <Typography variant="h4" gutterBottom>
        Reportes
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Reporte Mensual
            </Typography>
            <Typography variant="body2" color="textSecondary" gutterBottom>
              Resumen de todas las actividades del mes
            </Typography>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              sx={{ mt: 2 }}
              disabled
            >
              Generar Reporte
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Resumen PAES
            </Typography>
            <Typography variant="body2" color="textSecondary" gutterBottom>
              Análisis de ensayos y resultados PAES
            </Typography>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              sx={{ mt: 2 }}
              disabled
            >
              Generar Resumen
            </Button>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ p: 3, mt: 3 }}>
        <Typography variant="body2" color="textSecondary">
          Funcionalidad de reportes en desarrollo...
        </Typography>
      </Paper>
    </Container>
  )
}

import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  Typography,
  Box,
  Slider,
  FormControlLabel,
  Checkbox,
} from '@mui/material'
import dayjs from 'dayjs'

interface RubricScores {
  planificacion: number
  ambiente: number
  metodologia: number
  evaluacion: number
  dominio: number
}

interface ObservationFormProps {
  open: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  initialData?: any
}

const rubricLabels: Record<keyof RubricScores, string> = {
  planificacion: 'Planificación de la Clase',
  ambiente: 'Ambiente de Aprendizaje',
  metodologia: 'Metodología y Estrategias',
  evaluacion: 'Evaluación Formativa',
  dominio: 'Dominio del Contenido',
}

export default function ObservationForm({ open, onClose, onSubmit, initialData }: ObservationFormProps) {
  const [formData, setFormData] = useState({
    teacher: initialData?.teacher || '',
    course: initialData?.course || '',
    date: initialData?.date || dayjs().format('YYYY-MM-DD'),
    startTime: initialData?.startTime || '08:00',
    endTime: initialData?.endTime || '08:45',
    comments: initialData?.comments || '',
    agreements: initialData?.agreements || '',
    followUpDate: initialData?.followUpDate || '',
    followUpCompleted: initialData?.followUpCompleted || false,
  })

  const [rubric, setRubric] = useState<RubricScores>({
    planificacion: initialData?.rubric?.planificacion || 3,
    ambiente: initialData?.rubric?.ambiente || 3,
    metodologia: initialData?.rubric?.metodologia || 3,
    evaluacion: initialData?.rubric?.evaluacion || 3,
    dominio: initialData?.rubric?.dominio || 3,
  })

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleRubricChange = (field: keyof RubricScores, value: number) => {
    setRubric(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    const data = {
      ...formData,
      rubric,
    }
    onSubmit(data)
  }

  const averageScore = (
    Object.values(rubric).reduce((a, b) => a + b, 0) / Object.values(rubric).length
  ).toFixed(1)

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {initialData ? 'Editar Observación' : 'Nueva Observación de Clase'}
      </DialogTitle>
      <DialogContent>
        <Box sx={{ mt: 2 }}>
          <Grid container spacing={3}>
            {/* Datos básicos */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Profesor"
                value={formData.teacher}
                onChange={(e) => handleChange('teacher', e.target.value)}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Curso"
                value={formData.course}
                onChange={(e) => handleChange('course', e.target.value)}
                required
                placeholder="Ej: 2°A, III°B, IV°C"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Fecha"
                type="date"
                value={formData.date}
                onChange={(e) => handleChange('date', e.target.value)}
                InputLabelProps={{ shrink: true }}
                required
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Hora Inicio"
                type="time"
                value={formData.startTime}
                onChange={(e) => handleChange('startTime', e.target.value)}
                InputLabelProps={{ shrink: true }}
                required
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Hora Término"
                type="time"
                value={formData.endTime}
                onChange={(e) => handleChange('endTime', e.target.value)}
                InputLabelProps={{ shrink: true }}
                required
              />
            </Grid>

            {/* Rúbrica */}
            <Grid item xs={12}>
              <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                Rúbrica de Evaluación
              </Typography>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Escala: 1 (Insuficiente) - 2 (Básico) - 3 (Competente) - 4 (Destacado)
              </Typography>
            </Grid>

            {(Object.keys(rubricLabels) as Array<keyof RubricScores>).map((key) => (
              <Grid item xs={12} key={key}>
                <Box>
                  <Typography gutterBottom>
                    {rubricLabels[key]}: <strong>{rubric[key]}</strong>
                  </Typography>
                  <Slider
                    value={rubric[key]}
                    onChange={(_, value) => handleRubricChange(key, value as number)}
                    min={1}
                    max={4}
                    step={1}
                    marks
                    valueLabelDisplay="auto"
                  />
                </Box>
              </Grid>
            ))}

            <Grid item xs={12}>
              <Box
                sx={{
                  p: 2,
                  bgcolor: 'primary.light',
                  color: 'primary.contrastText',
                  borderRadius: 1,
                }}
              >
                <Typography variant="h6" align="center">
                  Promedio: {averageScore}
                </Typography>
              </Box>
            </Grid>

            {/* Comentarios y Acuerdos */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Comentarios de la Observación"
                multiline
                rows={4}
                value={formData.comments}
                onChange={(e) => handleChange('comments', e.target.value)}
                placeholder="Descripción detallada de lo observado..."
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Acuerdos y Compromisos"
                multiline
                rows={3}
                value={formData.agreements}
                onChange={(e) => handleChange('agreements', e.target.value)}
                placeholder="Acuerdos establecidos con el profesor..."
              />
            </Grid>

            {/* Seguimiento */}
            <Grid item xs={12}>
              <Typography variant="subtitle1" gutterBottom sx={{ mt: 1 }}>
                Seguimiento
              </Typography>
            </Grid>

            <Grid item xs={12} sm={8}>
              <TextField
                fullWidth
                label="Fecha de Seguimiento"
                type="date"
                value={formData.followUpDate}
                onChange={(e) => handleChange('followUpDate', e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12} sm={4}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={formData.followUpCompleted}
                    onChange={(e) => handleChange('followUpCompleted', e.target.checked)}
                  />
                }
                label="Seguimiento Completado"
              />
            </Grid>
          </Grid>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSubmit} variant="contained">
          {initialData ? 'Actualizar' : 'Guardar'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  MenuItem,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Typography,
  Box,
  Divider,
} from '@mui/material'
import dayjs from 'dayjs'

interface AssessmentFormProps {
  open: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  initialData?: any
}

const assessmentTypes = [
  { value: 'prueba', label: 'Prueba' },
  { value: 'control', label: 'Control' },
  { value: 'guia', label: 'Guía' },
  { value: 'tarea', label: 'Tarea' },
  { value: 'proyecto', label: 'Proyecto' },
  { value: 'other', label: 'Otro' },
]

const checklistItems = [
  { key: 'objetivosAlineados', label: 'Objetivos de aprendizaje alineados' },
  { key: 'instrumentoAdecuado', label: 'Instrumento de evaluación adecuado' },
  { key: 'instruccionesClaras', label: 'Instrucciones claras y precisas' },
  { key: 'puntajeAsignado', label: 'Puntaje asignado correctamente' },
  { key: 'nivelDificultadApropiado', label: 'Nivel de dificultad apropiado' },
  { key: 'tiempoAdecuado', label: 'Tiempo de realización adecuado' },
]

export default function AssessmentForm({ open, onClose, onSubmit, initialData }: AssessmentFormProps) {
  const [formData, setFormData] = useState({
    type: initialData?.type || 'prueba',
    course: initialData?.course || '',
    teacher: initialData?.teacher || '',
    submittedDate: initialData?.submittedDate || dayjs().format('YYYY-MM-DD'),
    reviewedDate: initialData?.reviewedDate || '',
    comments: initialData?.comments || '',
    approved: initialData?.approved || false,
  })

  const [checklist, setChecklist] = useState(
    initialData?.checklist || {
      objetivosAlineados: false,
      instrumentoAdecuado: false,
      instruccionesClaras: false,
      puntajeAsignado: false,
      nivelDificultadApropiado: false,
      tiempoAdecuado: false,
    }
  )

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleChecklistChange = (key: string) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSubmit = () => {
    const data = {
      ...formData,
      checklist,
    }
    onSubmit(data)
  }

  const checklistComplete = Object.values(checklist).filter(Boolean).length
  const checklistTotal = Object.values(checklist).length
  const checklistPercentage = Math.round((checklistComplete / checklistTotal) * 100)

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {initialData ? 'Editar Revisión de Evaluación' : 'Nueva Revisión de Evaluación'}
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 0.5 }}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              select
              label="Tipo de Evaluación"
              value={formData.type}
              onChange={(e) => handleChange('type', e.target.value)}
            >
              {assessmentTypes.map(type => (
                <MenuItem key={type.value} value={type.value}>
                  {type.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Curso"
              value={formData.course}
              onChange={(e) => handleChange('course', e.target.value)}
              required
              placeholder="Ej: II°A, III°B"
            />
          </Grid>
          <Grid item xs={12}>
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
              label="Fecha de Entrega"
              type="date"
              value={formData.submittedDate}
              onChange={(e) => handleChange('submittedDate', e.target.value)}
              InputLabelProps={{ shrink: true }}
              required
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Fecha de Revisión"
              type="date"
              value={formData.reviewedDate}
              onChange={(e) => handleChange('reviewedDate', e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid item xs={12}>
            <Divider sx={{ my: 2 }} />
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6">
                Checklist de Revisión
              </Typography>
              <Typography variant="body2" color="primary">
                {checklistComplete}/{checklistTotal} ({checklistPercentage}%)
              </Typography>
            </Box>
            <FormGroup>
              {checklistItems.map(item => (
                <FormControlLabel
                  key={item.key}
                  control={
                    <Checkbox
                      checked={checklist[item.key]}
                      onChange={() => handleChecklistChange(item.key)}
                    />
                  }
                  label={item.label}
                />
              ))}
            </FormGroup>
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Comentarios y Observaciones"
              multiline
              rows={4}
              value={formData.comments}
              onChange={(e) => handleChange('comments', e.target.value)}
              placeholder="Comentarios sobre la evaluación..."
            />
          </Grid>

          <Grid item xs={12}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.approved}
                  onChange={(e) => handleChange('approved', e.target.checked)}
                />
              }
              label="Evaluación Aprobada"
            />
          </Grid>
        </Grid>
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

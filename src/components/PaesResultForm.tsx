import { useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
} from '@mui/material'

interface PaesResultFormProps {
  open: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  examId: number
  initialData?: any
}

export default function PaesResultForm({ open, onClose, onSubmit, examId, initialData }: PaesResultFormProps) {
  const [formData, setFormData] = useState({
    course: initialData?.course || '',
    avgScore: initialData?.avgScore || '',
    minScore: initialData?.minScore || '',
    maxScore: initialData?.maxScore || '',
    passRate: initialData?.passRate || '',
    link: initialData?.link || '',
  })

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    onSubmit({
      ...formData,
      examId,
      avgScore: formData.avgScore ? parseFloat(formData.avgScore) : null,
      minScore: formData.minScore ? parseFloat(formData.minScore) : null,
      maxScore: formData.maxScore ? parseFloat(formData.maxScore) : null,
      passRate: formData.passRate ? parseFloat(formData.passRate) : null,
    })
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {initialData ? 'Editar Resultado' : 'Agregar Resultado por Curso'}
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 0.5 }}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Curso"
              value={formData.course}
              onChange={(e) => handleChange('course', e.target.value)}
              required
              placeholder="Ej: II°A, III°B, IV°C"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Promedio"
              type="number"
              value={formData.avgScore}
              onChange={(e) => handleChange('avgScore', e.target.value)}
              inputProps={{ step: '0.1', min: '0', max: '850' }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Mínimo"
              type="number"
              value={formData.minScore}
              onChange={(e) => handleChange('minScore', e.target.value)}
              inputProps={{ step: '0.1', min: '0', max: '850' }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Máximo"
              type="number"
              value={formData.maxScore}
              onChange={(e) => handleChange('maxScore', e.target.value)}
              inputProps={{ step: '0.1', min: '0', max: '850' }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Tasa de Aprobación (%)"
              type="number"
              value={formData.passRate}
              onChange={(e) => handleChange('passRate', e.target.value)}
              inputProps={{ step: '0.1', min: '0', max: '100' }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Link a Resultados Detallados"
              value={formData.link}
              onChange={(e) => handleChange('link', e.target.value)}
              placeholder="https://..."
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSubmit} variant="contained">
          {initialData ? 'Actualizar' : 'Agregar'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

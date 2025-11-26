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
} from '@mui/material'
import dayjs from 'dayjs'

interface PaesExamFormProps {
  open: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  initialData?: any
}

const examTypes = [
  { value: 'M1', label: 'Matemática 1' },
  { value: 'M2', label: 'Matemática 2' },
]

const statuses = [
  { value: 'planned', label: 'Planificado' },
  { value: 'sent_to_print', label: 'Enviado a Impresión' },
  { value: 'applied', label: 'Aplicado' },
  { value: 'results_uploaded', label: 'Resultados Subidos' },
  { value: 'analyzed', label: 'Analizado' },
]

export default function PaesExamForm({ open, onClose, onSubmit, initialData }: PaesExamFormProps) {
  const [formData, setFormData] = useState({
    type: initialData?.type || 'M1',
    name: initialData?.name || '',
    editorial: initialData?.editorial || '',
    datePlanned: initialData?.datePlanned || '',
    dateApplied: initialData?.dateApplied || '',
    status: initialData?.status || 'planned',
    notes: initialData?.notes || '',
  })

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    onSubmit(formData)
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {initialData ? 'Editar Ensayo PAES' : 'Nuevo Ensayo PAES'}
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 0.5 }}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              select
              label="Tipo"
              value={formData.type}
              onChange={(e) => handleChange('type', e.target.value)}
            >
              {examTypes.map(type => (
                <MenuItem key={type.value} value={type.value}>
                  {type.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              select
              label="Estado"
              value={formData.status}
              onChange={(e) => handleChange('status', e.target.value)}
            >
              {statuses.map(status => (
                <MenuItem key={status.value} value={status.value}>
                  {status.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Nombre del Ensayo"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              required
              placeholder="Ej: Ensayo 1 - Primer Semestre"
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Editorial"
              value={formData.editorial}
              onChange={(e) => handleChange('editorial', e.target.value)}
              placeholder="Ej: SM, Santillana, CEPECH, etc."
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Fecha Planificada"
              type="date"
              value={formData.datePlanned}
              onChange={(e) => handleChange('datePlanned', e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Fecha de Aplicación"
              type="date"
              value={formData.dateApplied}
              onChange={(e) => handleChange('dateApplied', e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Notas"
              multiline
              rows={3}
              value={formData.notes}
              onChange={(e) => handleChange('notes', e.target.value)}
              placeholder="Observaciones adicionales..."
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSubmit} variant="contained">
          {initialData ? 'Actualizar' : 'Crear'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

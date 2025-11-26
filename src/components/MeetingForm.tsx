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

interface MeetingFormProps {
  open: boolean
  onClose: () => void
  onSubmit: (data: any) => void
  initialData?: any
}

const meetingTypes = [
  { value: 'level', label: 'Reunión de Nivel' },
  { value: 'department', label: 'Jefatura Departamento' },
  { value: 'utp', label: 'UTP' },
  { value: 'direction', label: 'Dirección' },
  { value: 'teachers', label: 'Profesores' },
  { value: 'other', label: 'Otra' },
]

export default function MeetingForm({ open, onClose, onSubmit, initialData }: MeetingFormProps) {
  const [formData, setFormData] = useState({
    date: initialData?.date || dayjs().format('YYYY-MM-DD'),
    time: initialData?.time || '09:00',
    type: initialData?.type || 'department',
    participants: initialData?.participants || '',
    topics: initialData?.topics || '',
    agreements: initialData?.agreements || '',
  })

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    onSubmit(formData)
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {initialData ? 'Editar Reunión/Minuta' : 'Nueva Reunión/Minuta'}
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 0.5 }}>
          <Grid item xs={12} sm={6}>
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
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Hora"
              type="time"
              value={formData.time}
              onChange={(e) => handleChange('time', e.target.value)}
              InputLabelProps={{ shrink: true }}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              select
              label="Tipo de Reunión"
              value={formData.type}
              onChange={(e) => handleChange('type', e.target.value)}
              required
            >
              {meetingTypes.map(type => (
                <MenuItem key={type.value} value={type.value}>
                  {type.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Participantes"
              multiline
              rows={2}
              value={formData.participants}
              onChange={(e) => handleChange('participants', e.target.value)}
              placeholder="Lista de participantes separados por comas..."
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Temas Tratados"
              multiline
              rows={4}
              value={formData.topics}
              onChange={(e) => handleChange('topics', e.target.value)}
              placeholder="Temas y puntos discutidos en la reunión..."
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Acuerdos y Compromisos"
              multiline
              rows={4}
              value={formData.agreements}
              onChange={(e) => handleChange('agreements', e.target.value)}
              placeholder="Acuerdos alcanzados y compromisos adquiridos..."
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

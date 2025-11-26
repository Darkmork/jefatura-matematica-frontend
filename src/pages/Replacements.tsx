import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Container,
  Typography,
  Paper,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  IconButton,
  CircularProgress,
} from '@mui/material'
import {
  Print as PrintIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material'
import dayjs from 'dayjs'
import api from '../services/api'
import ConfirmDialog from '../components/ConfirmDialog'
import { useNotification } from '../hooks/useNotification'

export default function Replacements() {
  const [selectedDate, setSelectedDate] = useState(dayjs().format('YYYY-MM-DD'))
  const [openAbsenceDialog, setOpenAbsenceDialog] = useState(false)
  const [openReplacementDialog, setOpenReplacementDialog] = useState(false)
  const [selectedAbsence, setSelectedAbsence] = useState<any>(null)
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)
  const [absenceForm, setAbsenceForm] = useState({ teacher: '', date: '', notes: '' })
  const [replacementForm, setReplacementForm] = useState({
    block: 1,
    startTime: '08:00',
    endTime: '08:45',
    course: '',
    replacementTeacher: '',
    notes: '',
  })
  const queryClient = useQueryClient()
  const { showSuccess, showError } = useNotification()

  const { data: replacementsByDate, isLoading } = useQuery({
    queryKey: ['replacements-by-date', selectedDate],
    queryFn: async () => {
      const response = await api.get(`/replacements/by-date?date=${selectedDate}`)
      return response.data
    },
  })

  const createAbsenceMutation = useMutation({
    mutationFn: (data: any) => api.post('/replacements/absences', data),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['replacements-by-date'] })
      showSuccess('Ausencia creada exitosamente')
      setSelectedAbsence(response.data)
      setOpenAbsenceDialog(false)
      setOpenReplacementDialog(true)
    },
    onError: () => {
      showError('Error al crear la ausencia')
    },
  })

  const createReplacementMutation = useMutation({
    mutationFn: (data: any) => api.post('/replacements', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['replacements-by-date'] })
      showSuccess('Reemplazo agregado exitosamente')
      setOpenReplacementDialog(false)
      setSelectedAbsence(null)
    },
    onError: () => {
      showError('Error al agregar el reemplazo')
    },
  })

  const deleteReplacementMutation = useMutation({
    mutationFn: (id: number) => api.delete(`/replacements/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['replacements-by-date'] })
      showSuccess('Reemplazo eliminado exitosamente')
      setDeleteConfirm(null)
    },
    onError: () => {
      showError('Error al eliminar el reemplazo')
      setDeleteConfirm(null)
    },
  })

  const handlePrint = () => {
    window.print()
  }

  const handleCreateAbsence = () => {
    setAbsenceForm({ teacher: '', date: selectedDate, notes: '' })
    setOpenAbsenceDialog(true)
  }

  const handleSubmitAbsence = () => {
    createAbsenceMutation.mutate(absenceForm)
  }

  const handleAddReplacement = (absence: any) => {
    setSelectedAbsence(absence)
    setReplacementForm({
      block: 1,
      startTime: '08:00',
      endTime: '08:45',
      course: '',
      replacementTeacher: '',
      notes: '',
    })
    setOpenReplacementDialog(true)
  }

  const handleSubmitReplacement = () => {
    createReplacementMutation.mutate({
      ...replacementForm,
      absenceId: selectedAbsence.id,
    })
  }

  const blockTimes = [
    { block: 1, time: '08:00 - 08:45' },
    { block: 2, time: '08:45 - 09:30' },
    { block: 3, time: '09:45 - 10:30' },
    { block: 4, time: '10:30 - 11:15' },
    { block: 5, time: '11:30 - 12:15' },
    { block: 6, time: '12:15 - 13:00' },
    { block: 7, time: '14:00 - 14:45' },
    { block: 8, time: '14:45 - 15:30' },
  ]

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Container maxWidth="lg">
      {/* Controles - No se imprimen */}
      <Box className="no-print" sx={{ mb: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h4">Reemplazos</Typography>
          <Box display="flex" gap={2}>
            <Button
              variant="outlined"
              startIcon={<AddIcon />}
              onClick={handleCreateAbsence}
            >
              Nueva Ausencia
            </Button>
            <Button
              variant="contained"
              startIcon={<PrintIcon />}
              onClick={handlePrint}
            >
              Imprimir
            </Button>
          </Box>
        </Box>

        <TextField
          type="date"
          label="Fecha"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
          sx={{ width: 200 }}
        />
      </Box>

      {/* Vista Imprimible */}
      <Paper sx={{ p: 3 }}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Typography variant="h5" gutterBottom>
            Planilla de Reemplazos
          </Typography>
          <Typography variant="h6" color="textSecondary">
            {dayjs(selectedDate).format('dddd, DD [de] MMMM [de] YYYY')}
          </Typography>
        </Box>

        {replacementsByDate?.length === 0 ? (
          <Typography variant="body1" align="center" color="textSecondary" sx={{ py: 4 }}>
            No hay reemplazos registrados para esta fecha
          </Typography>
        ) : (
          replacementsByDate?.map((absence: any) => (
            <Box key={absence.id} sx={{ mb: 4 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" color="primary">
                  Profesor Ausente: {absence.teacher}
                </Typography>
                <Button
                  className="no-print"
                  size="small"
                  onClick={() => handleAddReplacement(absence)}
                >
                  Agregar Módulo
                </Button>
              </Box>

              {absence.notes && (
                <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                  Nota: {absence.notes}
                </Typography>
              )}

              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell><strong>Módulo</strong></TableCell>
                      <TableCell><strong>Horario</strong></TableCell>
                      <TableCell><strong>Curso</strong></TableCell>
                      <TableCell><strong>Profesor Reemplazante</strong></TableCell>
                      <TableCell className="no-print"><strong>Acciones</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {absence.replacements?.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} align="center">
                          No hay módulos asignados
                        </TableCell>
                      </TableRow>
                    ) : (
                      absence.replacements?.map((replacement: any) => (
                        <TableRow key={replacement.id}>
                          <TableCell>{replacement.block}</TableCell>
                          <TableCell>{replacement.startTime} - {replacement.endTime}</TableCell>
                          <TableCell>{replacement.course}</TableCell>
                          <TableCell>{replacement.replacementTeacher || 'Sin asignar'}</TableCell>
                          <TableCell className="no-print">
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => setDeleteConfirm(replacement.id)}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          ))
        )}
      </Paper>

      {/* Dialog para crear ausencia */}
      <Dialog open={openAbsenceDialog} onClose={() => setOpenAbsenceDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Nueva Ausencia</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Profesor Ausente"
                value={absenceForm.teacher}
                onChange={(e) => setAbsenceForm({ ...absenceForm, teacher: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                type="date"
                label="Fecha"
                value={absenceForm.date}
                onChange={(e) => setAbsenceForm({ ...absenceForm, date: e.target.value })}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Notas"
                multiline
                rows={2}
                value={absenceForm.notes}
                onChange={(e) => setAbsenceForm({ ...absenceForm, notes: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAbsenceDialog(false)}>Cancelar</Button>
          <Button onClick={handleSubmitAbsence} variant="contained">Crear</Button>
        </DialogActions>
      </Dialog>

      {/* Dialog para agregar reemplazo */}
      <Dialog open={openReplacementDialog} onClose={() => setOpenReplacementDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Agregar Módulo de Reemplazo</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Módulo"
                value={replacementForm.block}
                onChange={(e) => {
                  const block = parseInt(e.target.value)
                  const times = blockTimes.find(b => b.block === block)?.time.split(' - ')
                  setReplacementForm({
                    ...replacementForm,
                    block,
                    startTime: times?.[0] || '08:00',
                    endTime: times?.[1] || '08:45',
                  })
                }}
                SelectProps={{ native: true }}
              >
                {blockTimes.map(b => (
                  <option key={b.block} value={b.block}>
                    {b.block} ({b.time})
                  </option>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Curso"
                value={replacementForm.course}
                onChange={(e) => setReplacementForm({ ...replacementForm, course: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Profesor Reemplazante"
                value={replacementForm.replacementTeacher}
                onChange={(e) => setReplacementForm({ ...replacementForm, replacementTeacher: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Notas"
                multiline
                rows={2}
                value={replacementForm.notes}
                onChange={(e) => setReplacementForm({ ...replacementForm, notes: e.target.value })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenReplacementDialog(false)}>Cancelar</Button>
          <Button onClick={handleSubmitReplacement} variant="contained">Agregar</Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={deleteConfirm !== null}
        title="Eliminar Reemplazo"
        message="¿Estás seguro de que deseas eliminar este reemplazo? Esta acción no se puede deshacer."
        onConfirm={() => deleteConfirm && deleteReplacementMutation.mutate(deleteConfirm)}
        onCancel={() => setDeleteConfirm(null)}
        confirmText="Eliminar"
        cancelText="Cancelar"
        confirmColor="error"
      />
    </Container>
  )
}

import * as XLSX from 'xlsx'
import dayjs from 'dayjs'

interface ExportOptions {
  filename?: string
  sheetName?: string
}

export const exportToExcel = (data: any[], columns: any[], options: ExportOptions) => {
  // Crear los headers
  const headers = columns.map((col: any) => col.header)

  // Crear las filas de datos
  const rows = data.map((row: any) =>
    columns.map((col: any) => col.accessor(row))
  )

  // Combinar headers y datos
  const worksheetData = [headers, ...rows]

  // Crear worksheet
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData)

  // Ajustar ancho de columnas
  const colWidths = columns.map(() => ({ wch: 20 }))
  worksheet['!cols'] = colWidths

  // Crear workbook
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, options.sheetName || 'Datos')

  // Guardar archivo
  const filename = options.filename || `export_${dayjs().format('YYYYMMDD')}.xlsx`
  XLSX.writeFile(workbook, filename)
}

export const exportActivitiesToExcel = (activities: any[]) => {
  const columns = [
    { header: 'Fecha', accessor: (row: any) => dayjs(row.date).format('DD/MM/YYYY') },
    { header: 'Tipo', accessor: (row: any) => row.type },
    { header: 'Descripción', accessor: (row: any) => row.description || '-' },
    { header: 'Duración (min)', accessor: (row: any) => row.duration || '-' },
  ]

  exportToExcel(activities, columns, {
    filename: `actividades_${dayjs().format('YYYYMMDD')}.xlsx`,
    sheetName: 'Actividades',
  })
}

export const exportObservationsToExcel = (observations: any[]) => {
  const columns = [
    { header: 'Fecha', accessor: (row: any) => dayjs(row.date).format('DD/MM/YYYY') },
    { header: 'Profesor', accessor: (row: any) => row.teacherName || row.teacher || '-' },
    { header: 'Curso', accessor: (row: any) => row.course },
    { header: 'Rúbrica', accessor: (row: any) => row.rubricScore ? `${row.rubricScore}/4` : '-' },
    { header: 'Seguimiento', accessor: (row: any) => row.followUpDate ? 'Sí' : 'No' },
    { header: 'Comentarios', accessor: (row: any) => row.comments || '-' },
  ]

  exportToExcel(observations, columns, {
    filename: `observaciones_${dayjs().format('YYYYMMDD')}.xlsx`,
    sheetName: 'Observaciones',
  })
}

export const exportAssessmentsToExcel = (assessments: any[]) => {
  const columns = [
    { header: 'Tipo', accessor: (row: any) => row.type },
    { header: 'Profesor', accessor: (row: any) => row.teacher },
    { header: 'Curso', accessor: (row: any) => row.course },
    { header: 'Fecha Entrega', accessor: (row: any) => dayjs(row.submittedDate).format('DD/MM/YYYY') },
    { header: 'Estado', accessor: (row: any) => row.approved ? 'Aprobada' : 'Pendiente' },
    { header: 'Comentarios', accessor: (row: any) => row.comments || '-' },
  ]

  exportToExcel(assessments, columns, {
    filename: `evaluaciones_${dayjs().format('YYYYMMDD')}.xlsx`,
    sheetName: 'Evaluaciones',
  })
}

export const exportPaesToExcel = (exams: any[]) => {
  const columns = [
    { header: 'Ensayo', accessor: (row: any) => row.name },
    { header: 'Tipo', accessor: (row: any) => row.type },
    { header: 'Estado', accessor: (row: any) => row.status },
    { header: 'Fecha Aplicación', accessor: (row: any) => row.dateApplied ? dayjs(row.dateApplied).format('DD/MM/YYYY') : '-' },
    { header: 'Editorial', accessor: (row: any) => row.editorial || '-' },
    { header: 'Observaciones', accessor: (row: any) => row.observations || '-' },
  ]

  exportToExcel(exams, columns, {
    filename: `paes_${dayjs().format('YYYYMMDD')}.xlsx`,
    sheetName: 'PAES',
  })
}

export const exportMeetingsToExcel = (meetings: any[]) => {
  const columns = [
    { header: 'Fecha', accessor: (row: any) => dayjs(row.date).format('DD/MM/YYYY') },
    { header: 'Tipo', accessor: (row: any) => row.type },
    { header: 'Participantes', accessor: (row: any) => row.participants || '-' },
    { header: 'Temas', accessor: (row: any) => row.topics || '-' },
    { header: 'Acuerdos', accessor: (row: any) => row.agreements || '-' },
  ]

  exportToExcel(meetings, columns, {
    filename: `reuniones_${dayjs().format('YYYYMMDD')}.xlsx`,
    sheetName: 'Reuniones',
  })
}

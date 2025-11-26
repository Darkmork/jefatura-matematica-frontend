import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import dayjs from 'dayjs'

interface ExportOptions {
  title: string
  subtitle?: string
  filename?: string
}

export const exportToPDF = (data: any[], columns: any[], options: ExportOptions) => {
  const doc = new jsPDF()

  // Header
  doc.setFontSize(18)
  doc.setTextColor(74, 144, 226)
  doc.text(options.title, 14, 20)

  if (options.subtitle) {
    doc.setFontSize(10)
    doc.setTextColor(127, 140, 141)
    doc.text(options.subtitle, 14, 27)
  }

  // Date
  doc.setFontSize(8)
  doc.setTextColor(100, 100, 100)
  doc.text(`Generado: ${dayjs().format('DD/MM/YYYY HH:mm')}`, 14, 33)

  // Table
  autoTable(doc, {
    head: [columns.map((col: any) => col.header)],
    body: data.map((row: any) =>
      columns.map((col: any) => col.accessor(row))
    ),
    startY: 38,
    styles: {
      fontSize: 8,
      cellPadding: 3,
    },
    headStyles: {
      fillColor: [74, 144, 226],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    alternateRowStyles: {
      fillColor: [245, 247, 250],
    },
  })

  // Footer
  const pageCount = (doc as any).internal.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setFontSize(8)
    doc.setTextColor(127, 140, 141)
    doc.text(
      `Página ${i} de ${pageCount}`,
      doc.internal.pageSize.getWidth() / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    )
  }

  // Save
  const filename = options.filename || `${options.title.replace(/\s+/g, '_')}_${dayjs().format('YYYYMMDD')}.pdf`
  doc.save(filename)
}

export const exportActivitiesToPDF = (activities: any[]) => {
  const columns = [
    { header: 'Fecha', accessor: (row: any) => dayjs(row.date).format('DD/MM/YYYY') },
    { header: 'Tipo', accessor: (row: any) => row.type },
    { header: 'Descripción', accessor: (row: any) => row.description || '-' },
    { header: 'Duración', accessor: (row: any) => row.duration ? `${row.duration} min` : '-' },
  ]

  exportToPDF(activities, columns, {
    title: 'Registro de Actividades',
    subtitle: 'Departamento de Matemáticas',
    filename: `actividades_${dayjs().format('YYYYMMDD')}.pdf`,
  })
}

export const exportObservationsToPDF = (observations: any[]) => {
  const columns = [
    { header: 'Fecha', accessor: (row: any) => dayjs(row.date).format('DD/MM/YYYY') },
    { header: 'Profesor', accessor: (row: any) => row.teacherName || row.teacher || '-' },
    { header: 'Curso', accessor: (row: any) => row.course },
    { header: 'Rúbrica', accessor: (row: any) => row.rubricScore ? `${row.rubricScore}/4` : '-' },
    { header: 'Seguimiento', accessor: (row: any) => row.followUpDate ? 'Sí' : 'No' },
  ]

  exportToPDF(observations, columns, {
    title: 'Observaciones de Clase',
    subtitle: 'Departamento de Matemáticas',
    filename: `observaciones_${dayjs().format('YYYYMMDD')}.pdf`,
  })
}

export const exportAssessmentsToPDF = (assessments: any[]) => {
  const columns = [
    { header: 'Tipo', accessor: (row: any) => row.type },
    { header: 'Profesor', accessor: (row: any) => row.teacher },
    { header: 'Curso', accessor: (row: any) => row.course },
    { header: 'Entregada', accessor: (row: any) => dayjs(row.submittedDate).format('DD/MM/YYYY') },
    { header: 'Estado', accessor: (row: any) => row.approved ? 'Aprobada' : 'Pendiente' },
  ]

  exportToPDF(assessments, columns, {
    title: 'Revisión de Evaluaciones',
    subtitle: 'Departamento de Matemáticas',
    filename: `evaluaciones_${dayjs().format('YYYYMMDD')}.pdf`,
  })
}

export const exportPaesToPDF = (exams: any[]) => {
  const columns = [
    { header: 'Ensayo', accessor: (row: any) => row.name },
    { header: 'Tipo', accessor: (row: any) => row.type },
    { header: 'Estado', accessor: (row: any) => row.status },
    { header: 'Fecha Aplicación', accessor: (row: any) => row.dateApplied ? dayjs(row.dateApplied).format('DD/MM/YYYY') : '-' },
    { header: 'Editorial', accessor: (row: any) => row.editorial || '-' },
  ]

  exportToPDF(exams, columns, {
    title: 'Ensayos PAES',
    subtitle: 'Departamento de Matemáticas',
    filename: `paes_${dayjs().format('YYYYMMDD')}.pdf`,
  })
}

export const exportMeetingToPDF = (meeting: any) => {
  const doc = new jsPDF()

  // Header
  doc.setFontSize(18)
  doc.setTextColor(74, 144, 226)
  doc.text('MINUTA DE REUNIÓN', 105, 20, { align: 'center' })

  doc.setFontSize(12)
  doc.setTextColor(0, 0, 0)

  // Meeting info
  let y = 35
  doc.text(`Tipo: ${meeting.type}`, 14, y)
  y += 7
  doc.text(`Fecha: ${dayjs(meeting.date).format('DD/MM/YYYY')}`, 14, y)
  y += 7

  if (meeting.participants) {
    doc.text(`Participantes: ${meeting.participants}`, 14, y)
    y += 7
  }

  y += 5
  doc.setDrawColor(74, 144, 226)
  doc.line(14, y, 196, y)
  y += 10

  // Topics
  doc.setFontSize(14)
  doc.setTextColor(74, 144, 226)
  doc.text('Temas Tratados', 14, y)
  y += 8

  doc.setFontSize(10)
  doc.setTextColor(0, 0, 0)
  const topicsLines = doc.splitTextToSize(meeting.topics || 'Sin temas registrados', 180)
  doc.text(topicsLines, 14, y)
  y += topicsLines.length * 5 + 10

  // Agreements
  if (meeting.agreements) {
    doc.setFontSize(14)
    doc.setTextColor(74, 144, 226)
    doc.text('Acuerdos', 14, y)
    y += 8

    doc.setFontSize(10)
    doc.setTextColor(0, 0, 0)
    const agreementsLines = doc.splitTextToSize(meeting.agreements, 180)
    doc.text(agreementsLines, 14, y)
  }

  // Footer
  doc.setFontSize(8)
  doc.setTextColor(127, 140, 141)
  doc.text(
    `Generado: ${dayjs().format('DD/MM/YYYY HH:mm')}`,
    105,
    doc.internal.pageSize.getHeight() - 10,
    { align: 'center' }
  )

  doc.save(`minuta_${dayjs(meeting.date).format('YYYYMMDD')}.pdf`)
}

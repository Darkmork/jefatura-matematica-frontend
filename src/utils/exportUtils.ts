import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'

// Export Activities to PDF
export const exportActivitiesToPDF = (activities: any[]) => {
    const doc = new jsPDF()

    // Header
    doc.setFontSize(18)
    doc.setTextColor(74, 144, 226)
    doc.text('Reporte de Actividades', 14, 20)

    doc.setFontSize(10)
    doc.setTextColor(127, 140, 141)
    doc.text(`Generado: ${new Date().toLocaleDateString('es-CL')}`, 14, 28)

    // Table
    const tableData = activities.map(activity => [
        activity.type,
        activity.description,
        activity.date,
        activity.notes || '-',
    ])

    autoTable(doc, {
        startY: 35,
        head: [['Tipo', 'Descripción', 'Fecha', 'Notas']],
        body: tableData,
        theme: 'grid',
        headStyles: {
            fillColor: [74, 144, 226],
            textColor: 255,
            fontStyle: 'bold',
        },
        styles: {
            fontSize: 9,
            cellPadding: 3,
        },
    })

    doc.save('actividades.pdf')
}

// Export Activities to Excel
export const exportActivitiesToExcel = (activities: any[]) => {
    const worksheet = XLSX.utils.json_to_sheet(
        activities.map(activity => ({
            Tipo: activity.type,
            Descripción: activity.description,
            Fecha: activity.date,
            Notas: activity.notes || '-',
        }))
    )

    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Actividades')

    XLSX.writeFile(workbook, 'actividades.xlsx')
}

// Export Observations to PDF
export const exportObservationsToPDF = (observations: any[]) => {
    const doc = new jsPDF()

    doc.setFontSize(18)
    doc.setTextColor(155, 89, 182)
    doc.text('Reporte de Observaciones', 14, 20)

    doc.setFontSize(10)
    doc.setTextColor(127, 140, 141)
    doc.text(`Generado: ${new Date().toLocaleDateString('es-CL')}`, 14, 28)

    const tableData = observations.map(obs => [
        obs.teacherName,
        obs.course,
        obs.date,
        obs.comments?.substring(0, 50) + '...' || '-',
    ])

    autoTable(doc, {
        startY: 35,
        head: [['Profesor', 'Curso', 'Fecha', 'Comentarios']],
        body: tableData,
        theme: 'grid',
        headStyles: {
            fillColor: [155, 89, 182],
            textColor: 255,
            fontStyle: 'bold',
        },
        styles: {
            fontSize: 9,
            cellPadding: 3,
        },
    })

    doc.save('observaciones.pdf')
}

// Export Observations to Excel
export const exportObservationsToExcel = (observations: any[]) => {
    const worksheet = XLSX.utils.json_to_sheet(
        observations.map(obs => ({
            Profesor: obs.teacherName,
            Curso: obs.course,
            Fecha: obs.date,
            Comentarios: obs.comments || '-',
            Acuerdos: obs.agreements || '-',
            'Fecha Seguimiento': obs.followUpDate || '-',
        }))
    )

    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Observaciones')

    XLSX.writeFile(workbook, 'observaciones.xlsx')
}

// Export PAES Results to PDF
export const exportPAESResultsToPDF = (results: any[]) => {
    const doc = new jsPDF()

    doc.setFontSize(18)
    doc.setTextColor(231, 76, 60)
    doc.text('Resultados PAES', 14, 20)

    doc.setFontSize(10)
    doc.setTextColor(127, 140, 141)
    doc.text(`Generado: ${new Date().toLocaleDateString('es-CL')}`, 14, 28)

    const tableData = results.map(result => [
        result.course,
        result.mathScore?.toString() || '-',
        result.languageScore?.toString() || '-',
        result.averageScore?.toString() || '-',
    ])

    autoTable(doc, {
        startY: 35,
        head: [['Curso', 'Matemática', 'Lenguaje', 'Promedio']],
        body: tableData,
        theme: 'grid',
        headStyles: {
            fillColor: [231, 76, 60],
            textColor: 255,
            fontStyle: 'bold',
        },
        styles: {
            fontSize: 9,
            cellPadding: 3,
        },
    })

    doc.save('resultados-paes.pdf')
}

// Export PAES Results to Excel
export const exportPAESResultsToExcel = (results: any[]) => {
    const worksheet = XLSX.utils.json_to_sheet(
        results.map(result => ({
            Curso: result.course,
            Matemática: result.mathScore || '-',
            Lenguaje: result.languageScore || '-',
            Promedio: result.averageScore || '-',
        }))
    )

    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Resultados PAES')

    XLSX.writeFile(workbook, 'resultados-paes.xlsx')
}

// Export Meeting Minutes to PDF
export const exportMeetingMinutesToPDF = (meeting: any) => {
    const doc = new jsPDF()

    doc.setFontSize(18)
    doc.setTextColor(52, 152, 219)
    doc.text('Minuta de Reunión', 14, 20)

    doc.setFontSize(12)
    doc.setTextColor(44, 62, 80)
    doc.text(`Tipo: ${meeting.type}`, 14, 35)
    doc.text(`Fecha: ${meeting.date}`, 14, 43)
    doc.text(`Hora: ${meeting.time}`, 14, 51)

    doc.setFontSize(11)
    doc.setTextColor(127, 140, 141)
    doc.text('Participantes:', 14, 63)
    doc.setFontSize(10)
    doc.text(meeting.participants || 'No especificados', 14, 70)

    doc.setFontSize(11)
    doc.setTextColor(127, 140, 141)
    doc.text('Acuerdos:', 14, 82)
    doc.setFontSize(10)
    const agreements = doc.splitTextToSize(meeting.agreements || 'Sin acuerdos', 180)
    doc.text(agreements, 14, 89)

    doc.save(`minuta-${meeting.date}.pdf`)
}

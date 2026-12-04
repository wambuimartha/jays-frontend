import { jsPDF } from 'jspdf'

/**
 * Generates and downloads a formatted JAYS Homestays PDF report.
 * @param {string} title
 * @param {string} subtitle
 * @param {Array<{ heading: string, rows: Array<[string, string]> }>} sections
 * @param {string} filename
 */
export function downloadReportPdf(title, subtitle, sections, filename) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' })
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 40
  const maxWidth = pageWidth - margin * 2

  // Forest green header bar
  doc.setFillColor(41, 76, 64)
  doc.rect(0, 0, pageWidth, 74, 'F')

  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(17)
  doc.text(title || 'JAYS Homestays Report', margin, 32)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.setTextColor(221, 229, 217)
  doc.text(subtitle || 'Generated from JAYS Admin Portal', margin, 52)

  let y = 100

  const ensureSpace = (needed = 30) => {
    if (y + needed > pageHeight - 44) {
      doc.addPage()
      y = 48
    }
  }

  for (const sec of sections) {
    if (!sec.rows || !sec.rows.length) continue
    ensureSpace(44)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.setTextColor(168, 90, 56)
    doc.text(sec.heading.toUpperCase(), margin, y)
    y += 6

    doc.setDrawColor(228, 220, 205)
    doc.line(margin, y, pageWidth - margin, y)
    y += 14

    for (const [label, value] of sec.rows) {
      const cleanVal = String(value ?? '—')
      const wrapped = doc.splitTextToSize(cleanVal, maxWidth - 150)
      const rowHeight = Math.max(16, wrapped.length * 13 + 6)
      ensureSpace(rowHeight)

      doc.setFont('helvetica', 'bold')
      doc.setFontSize(9.5)
      doc.setTextColor(41, 76, 64)
      const labelLines = doc.splitTextToSize(String(label), 138)
      doc.text(labelLines, margin, y)

      doc.setFont('helvetica', 'normal')
      doc.setFontSize(9.5)
      doc.setTextColor(45, 48, 45)
      doc.text(wrapped, margin + 148, y)

      y += Math.max(rowHeight, labelLines.length * 13 + 4)
    }

    y += 10
  }

  doc.save(filename.endsWith('.pdf') ? filename : `${filename}.pdf`)
}

import { jsPDF } from 'jspdf'

function formatDateTime(isoString) {
  if (!isoString) return ''
  try {
    return new Intl.DateTimeFormat('es-AR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(isoString))
  } catch {
    return isoString
  }
}

function drawPageBackground(doc, pageWidth, pageHeight) {
  // Soft cream background
  doc.setFillColor(253, 248, 245)
  doc.rect(0, 0, pageWidth, pageHeight, 'F')

  // Delicate outer gold frame
  doc.setDrawColor(212, 168, 83)
  doc.setLineWidth(0.5)
  doc.roundedRect(10, 10, pageWidth - 20, pageHeight - 20, 6, 6, 'S')

  // Soft rose inner accent frame
  doc.setDrawColor(243, 184, 209)
  doc.setLineWidth(0.35)
  doc.roundedRect(13, 13, pageWidth - 26, pageHeight - 26, 4.5, 4.5, 'S')
}

function drawFooter(doc, pageWidth, pageHeight, pageNumber) {
  doc.setFont('helvetica', 'italic')
  doc.setFontSize(8.5)
  doc.setTextColor(155, 123, 199)
  doc.text(
    'Buenos Deseos futuros para Anael',
    20,
    pageHeight - 16
  )
  doc.text(
    `Página ${pageNumber}`,
    pageWidth - 20,
    pageHeight - 16,
    { align: 'right' }
  )
}

/**
 * Genera y descarga un PDF decorado con todos los mensajes para Anael.
 */
export function exportMessagesToPdf(messages) {
  const orderedMessages = [...messages].sort(
    (a, b) => new Date(b.created_at) - new Date(a.created_at)
  )

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()

  // ===== PORTADA =====
  drawPageBackground(doc, pageWidth, pageHeight)

  // Soft blush decorative circles
  doc.setFillColor(252, 231, 240)
  doc.circle(pageWidth / 2, 112, 52, 'F')
  doc.setFillColor(239, 231, 251)
  doc.circle(pageWidth / 2 + 32, 92, 18, 'F')
  doc.setFillColor(244, 228, 193)
  doc.circle(pageWidth / 2 - 34, 132, 12, 'F')

  // Top decorative label
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10)
  doc.setTextColor(182, 136, 52)
  doc.text('RECUERDO DE GRADUACIÓN', pageWidth / 2, 74, { align: 'center' })

  // Main title
  doc.setFont('times', 'bold')
  doc.setFontSize(30)
  doc.setTextColor(74, 53, 72)
  doc.text('Felicitaciones y Deseos', pageWidth / 2, 102, { align: 'center' })

  doc.setFont('times', 'italic')
  doc.setFontSize(36)
  doc.setTextColor(217, 119, 160)
  doc.text('para Anael', pageWidth / 2, 118, { align: 'center' })

  // Decorative gold divider
  doc.setDrawColor(212, 168, 83)
  doc.setLineWidth(0.7)
  doc.line(pageWidth / 2 - 28, 130, pageWidth / 2 + 28, 130)

  // Subtitle
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(12)
  doc.setTextColor(122, 100, 120)
  doc.text(
    'Un tesoro de palabras lindas de quienes celebraron tu gran día.',
    pageWidth / 2,
    144,
    { align: 'center' }
  )

  // Counter pill
  const countText =
    messages.length === 1
      ? '1 mensaje lleno de cariño'
      : `${messages.length} mensajes llenos de cariño`

  doc.setFillColor(255, 255, 255)
  doc.setDrawColor(243, 184, 209)
  doc.setLineWidth(0.5)
  doc.roundedRect(pageWidth / 2 - 42, 162, 84, 14, 7, 7, 'FD')

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10.5)
  doc.setTextColor(155, 123, 199)
  doc.text(countText, pageWidth / 2, 170.8, { align: 'center' })

  // Export date
  const today = new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9.5)
  doc.setTextColor(145, 125, 142)
  doc.text(`Generado el ${today}`, pageWidth / 2, pageHeight - 30, {
    align: 'center',
  })

  // ===== PÁGINAS DE MENSAJES =====
  if (messages.length > 0) {
    let pageNumber = 2
    doc.addPage()
    drawPageBackground(doc, pageWidth, pageHeight)

    const marginX = 20
    const cardWidth = pageWidth - marginX * 2
    const innerPadX = 8
    const innerWidth = cardWidth - innerPadX * 2
    let cursorY = 24

    // Header on first messages page
    doc.setFont('times', 'bold')
    doc.setFontSize(16)
    doc.setTextColor(74, 53, 72)
    doc.text('Mensajes para Anael', pageWidth / 2, cursorY, { align: 'center' })
    cursorY += 10

    orderedMessages.forEach((item, index) => {
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(10.5)
      const wrappedLines = doc.splitTextToSize(item.message || '', innerWidth)
      const lineHeight = 5.4
      const headerHeight = 12
      const footerHeight = 7
      const bodyHeight = Math.max(wrappedLines.length * lineHeight, 6)
      const cardHeight = headerHeight + bodyHeight + footerHeight + 6

      // Page break if card doesn't fit
      if (cursorY + cardHeight > pageHeight - 24) {
        drawFooter(doc, pageWidth, pageHeight, pageNumber)
        doc.addPage()
        pageNumber += 1
        drawPageBackground(doc, pageWidth, pageHeight)
        cursorY = 24
      }

      // Card container
      doc.setFillColor(255, 255, 255)
      if (index % 2 === 0) {
        doc.setDrawColor(243, 184, 209) // soft rose
      } else {
        doc.setDrawColor(201, 177, 238) // soft lilac
      }
      doc.setLineWidth(0.45)
      doc.roundedRect(marginX, cursorY, cardWidth, cardHeight, 4, 4, 'FD')

      // Author name
      doc.setFont('times', 'bold')
      doc.setFontSize(13)
      doc.setTextColor(74, 53, 72)
      doc.text(item.name || 'Invitado/a', marginX + innerPadX, cursorY + 8.5)

      // Relationship badge (if present)
      if (item.relationship) {
        doc.setFont('helvetica', 'bold')
        doc.setFontSize(8.5)
        doc.setTextColor(155, 123, 199)
        doc.text(
          item.relationship,
          marginX + cardWidth - innerPadX,
          cursorY + 8.2,
          { align: 'right' }
        )
      }

      // Subtle divider line inside card
      doc.setDrawColor(248, 239, 233)
      doc.setLineWidth(0.35)
      doc.line(
        marginX + innerPadX,
        cursorY + 11.5,
        marginX + cardWidth - innerPadX,
        cursorY + 11.5
      )

      // Message body
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(10.5)
      doc.setTextColor(85, 68, 84)
      doc.text(wrappedLines, marginX + innerPadX, cursorY + 17.5, {
        lineHeightFactor: 1.4,
      })

      // Date & time
      doc.setFont('helvetica', 'italic')
      doc.setFontSize(8)
      doc.setTextColor(158, 138, 155)
      doc.text(
        formatDateTime(item.created_at),
        marginX + cardWidth - innerPadX,
        cursorY + cardHeight - 4,
        { align: 'right' }
      )

      cursorY += cardHeight + 6
    })

    drawFooter(doc, pageWidth, pageHeight, pageNumber)
  }

  doc.save('Buenos-Deseos-para-Anael.pdf')
}

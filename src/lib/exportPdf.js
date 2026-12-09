import { jsPDF } from 'jspdf'

/**
 * Limpia emojis y caracteres Unicode fuera de WinAnsi que rompen el espaciado
 * y el salto de línea en las fuentes integradas de jsPDF.
 */
function sanitizeForPdf(text) {
  if (!text) return ''
  return text
    // Normalizar comillas, guiones y puntos suspensivos
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    // Quitar emojis (pares sustitutos UTF-16), selectores de variación y ZWJ
    .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, '')
    .replace(/[\u2600-\u27BF\uFE0E\uFE0F\u200D]/g, '')
    // Mantener saltos de línea, limpiar espacios duplicados en cada línea
    .split('\n')
    .map((line) => line.replace(/[ \t]{2,}/g, ' ').trimEnd())
    .join('\n')
    .trim()
}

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

function drawHeart(doc, cx, cy, size, r, g, b) {
  doc.setFillColor(r, g, b)
  const s = size
  doc.circle(cx - s * 0.5, cy - s * 0.2, s * 0.55, 'F')
  doc.circle(cx + s * 0.5, cy - s * 0.2, s * 0.55, 'F')
  doc.triangle(
    cx - s * 1.02,
    cy - s * 0.05,
    cx + s * 1.02,
    cy - s * 0.05,
    cx,
    cy + s * 1.15,
    'F'
  )
}

function drawPageBackground(doc, pageWidth, pageHeight) {
  // Fondo crema suave
  doc.setFillColor(253, 248, 245)
  doc.rect(0, 0, pageWidth, pageHeight, 'F')

  // Marco exterior dorado delicado
  doc.setDrawColor(212, 168, 83)
  doc.setLineWidth(0.55)
  doc.roundedRect(10, 10, pageWidth - 20, pageHeight - 20, 6, 6, 'S')

  // Marco interior rosa pastel
  doc.setDrawColor(243, 184, 209)
  doc.setLineWidth(0.35)
  doc.roundedRect(13, 13, pageWidth - 26, pageHeight - 26, 4.5, 4.5, 'S')
}

function drawFooter(doc, pageWidth, pageHeight, pageNumber) {
  doc.setCharSpace(0)
  doc.setFont('times', 'italic')
  doc.setFontSize(9)
  doc.setTextColor(155, 123, 199)
  doc.text('Con todo nuestro amor, para Anael', 20, pageHeight - 16)
  doc.text(`Página ${pageNumber}`, pageWidth - 20, pageHeight - 16, {
    align: 'right',
  })
}

/**
 * Genera y descarga un PDF decorado con todos los mensajes para Anael
 * (ordenados del más reciente al más antiguo).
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

  // ===== PORTADA TIERNA Y SENTIMENTAL (optimizada también para vista previa de WhatsApp) =====
  drawPageBackground(doc, pageWidth, pageHeight)

  // Halos pastel suaves estilo acuarela (centrados en la zona superior/media)
  doc.setFillColor(252, 231, 240)
  doc.circle(pageWidth / 2, 118, 60, 'F')
  doc.setFillColor(239, 231, 251)
  doc.circle(pageWidth / 2 + 44, 52, 24, 'F')
  doc.setFillColor(244, 228, 193)
  doc.circle(pageWidth / 2 - 46, 56, 18, 'F')
  doc.setFillColor(253, 248, 245)
  doc.circle(pageWidth / 2, 118, 46, 'F')

  // Zona superior (visible en la vista previa de WhatsApp: primeros ~65mm)
  drawHeart(doc, pageWidth / 2, 24, 3.6, 217, 119, 160)

  doc.setCharSpace(0)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9.5)
  doc.setTextColor(182, 136, 52)
  doc.text('PARA NUESTRA QUERIDA ANAEL', pageWidth / 2, 35, {
    align: 'center',
  })

  // Título principal bien arriba para que luzca hermoso en la preview de WhatsApp
  doc.setFont('times', 'bold')
  doc.setFontSize(26)
  doc.setTextColor(74, 53, 72)
  doc.text('Felicitaciones y buenos deseos', pageWidth / 2, 48, {
    align: 'center',
  })

  doc.setFont('times', 'italic')
  doc.setFontSize(24)
  doc.setTextColor(217, 119, 160)
  doc.text('para el futuro, Anael', pageWidth / 2, 60, {
    align: 'center',
  })

  // Línea divisoria dorada delicada
  doc.setDrawColor(212, 168, 83)
  doc.setLineWidth(0.6)
  doc.line(pageWidth / 2 - 34, 72, pageWidth / 2 + 34, 72)

  // Subtítulo afectuoso
  doc.setFont('times', 'italic')
  doc.setFontSize(17.5)
  doc.setTextColor(155, 123, 199)
  doc.text('por parte de todas las personas que te aman', pageWidth / 2, 88, {
    align: 'center',
  })

  // Pequeño corazón central
  drawHeart(doc, pageWidth / 2, 100, 3.4, 217, 119, 160)

  // Dedicatoria cálida
  doc.setFont('times', 'italic')
  doc.setFontSize(13.5)
  doc.setTextColor(110, 88, 108)
  const dedicationLines = doc.splitTextToSize(
    'Cada una de estas palabras fue escrita pensando en vos, en todo lo que lograste y en todo lo hermoso que está por venir. Guardá este librito cerca del corazón para volver a leerlo siempre que necesites recordar cuánto te queremos.',
    134
  )
  dedicationLines.forEach((line, idx) => {
    doc.text(line, pageWidth / 2, 120 + idx * 7.5, { align: 'center' })
  })

  // Pastilla con el contador de mensajes
  const countText =
    orderedMessages.length === 1
      ? '1 mensaje lleno de amor para vos'
      : `${orderedMessages.length} mensajes llenos de amor para vos`

  doc.setFillColor(255, 255, 255)
  doc.setDrawColor(243, 184, 209)
  doc.setLineWidth(0.5)
  doc.roundedRect(pageWidth / 2 - 48, 174, 96, 14, 7, 7, 'FD')

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(10)
  doc.setTextColor(155, 123, 199)
  doc.text(countText, pageWidth / 2, 182.5, { align: 'center' })

  // Pie tierno en portada
  doc.setFont('times', 'italic')
  doc.setFontSize(11.5)
  doc.setTextColor(150, 126, 148)
  doc.text('Recuerdo de tu gran día de graduación', pageWidth / 2, pageHeight - 34, {
    align: 'center',
  })

  // ===== PÁGINAS DE MENSAJES =====
  if (orderedMessages.length > 0) {
    let pageNumber = 2
    doc.addPage()
    drawPageBackground(doc, pageWidth, pageHeight)

    const marginX = 20
    const cardWidth = pageWidth - marginX * 2
    const innerPadX = 9
    const innerWidth = cardWidth - innerPadX * 2 - 2
    const lineHeight = 5.4
    let cursorY = 25

    // Encabezado de la primera página de mensajes
    doc.setCharSpace(0)
    doc.setFont('times', 'bold')
    doc.setFontSize(17)
    doc.setTextColor(74, 53, 72)
    doc.text('Mensajes para Anael', pageWidth / 2, cursorY, { align: 'center' })
    cursorY += 10

    orderedMessages.forEach((item, index) => {
      const cleanName = sanitizeForPdf(item.name) || 'Invitado/a'
      const cleanRel = sanitizeForPdf(item.relationship)
      const cleanMessage = sanitizeForPdf(item.message)

      doc.setCharSpace(0)
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(10.5)
      const wrappedLines = doc.splitTextToSize(cleanMessage, innerWidth)

      const headerHeight = 13
      const bodyHeight = Math.max(wrappedLines.length * lineHeight, lineHeight)
      const footerHeight = 9
      const cardHeight = headerHeight + bodyHeight + footerHeight + 4

      // Salto de página si la tarjeta no entra completa
      if (cursorY + cardHeight > pageHeight - 24) {
        drawFooter(doc, pageWidth, pageHeight, pageNumber)
        doc.addPage()
        pageNumber += 1
        drawPageBackground(doc, pageWidth, pageHeight)
        cursorY = 24
      }

      // Contenedor de la tarjeta
      doc.setFillColor(255, 255, 255)
      if (index % 2 === 0) {
        doc.setDrawColor(243, 184, 209) // rosa suave
      } else {
        doc.setDrawColor(201, 177, 238) // lila suave
      }
      doc.setLineWidth(0.45)
      doc.roundedRect(marginX, cursorY, cardWidth, cardHeight, 4.5, 4.5, 'FD')

      // Nombre
      doc.setCharSpace(0)
      doc.setFont('times', 'bold')
      doc.setFontSize(13.5)
      doc.setTextColor(74, 53, 72)
      doc.text(cleanName, marginX + innerPadX, cursorY + 8.5)

      // Relación (opcional)
      if (cleanRel) {
        doc.setFont('helvetica', 'bold')
        doc.setFontSize(8.5)
        doc.setTextColor(155, 123, 199)
        doc.text(cleanRel, marginX + cardWidth - innerPadX, cursorY + 8.2, {
          align: 'right',
        })
      }

      // Línea divisoria sutil dentro de la tarjeta
      doc.setDrawColor(248, 239, 233)
      doc.setLineWidth(0.35)
      doc.line(
        marginX + innerPadX,
        cursorY + 11.8,
        marginX + cardWidth - innerPadX,
        cursorY + 11.8
      )

      // Cuerpo del mensaje línea por línea (sin desbordes)
      doc.setCharSpace(0)
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(10.5)
      doc.setTextColor(85, 68, 84)
      wrappedLines.forEach((line, lineIdx) => {
        doc.text(line, marginX + innerPadX, cursorY + 18 + lineIdx * lineHeight)
      })

      // Fecha y hora
      doc.setFont('helvetica', 'italic')
      doc.setFontSize(8)
      doc.setTextColor(158, 138, 155)
      doc.text(
        formatDateTime(item.created_at),
        marginX + cardWidth - innerPadX,
        cursorY + cardHeight - 4.2,
        { align: 'right' }
      )

      cursorY += cardHeight + 6
    })

    drawFooter(doc, pageWidth, pageHeight, pageNumber)
  }

  doc.save('Buenos-Deseos-para-Anael.pdf')
}

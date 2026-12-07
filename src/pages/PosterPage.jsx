import { useState } from 'react'
import { Link } from 'react-router-dom'
import { QRCodeSVG } from 'qrcode.react'
import { ArrowLeft, Printer, QrCode, Sparkles } from 'lucide-react'
import { GraduationCapIllustration } from '../components/Decorations'

export default function PosterPage() {
  const defaultUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://anael.vercel.app'
  const [qrUrl, setQrUrl] = useState(defaultUrl)
  const [blankSpace, setBlankSpace] = useState(true)

  return (
    <div className="min-h-dvh px-4 py-6 sm:py-10 flex flex-col items-center">
      {/* Controls bar (hidden when printing) */}
      <div className="no-print w-full max-w-xl mb-6 glass-card rounded-3xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-plum-muted hover:text-rose-deep transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al panel</span>
          </Link>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-rose-deep to-lilac-deep text-white text-sm font-bold shadow-md hover:opacity-95 transition cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir / Guardar PDF</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
          <input
            type="url"
            value={qrUrl}
            onChange={(e) => setQrUrl(e.target.value)}
            disabled={blankSpace}
            placeholder="URL de la app publicada..."
            className="flex-1 rounded-xl bg-white/90 border border-rose-soft/60 px-3.5 py-2 text-xs sm:text-sm text-plum focus:outline-none focus:border-lilac-deep disabled:opacity-50"
          />
          <button
            type="button"
            onClick={() => setBlankSpace((v) => !v)}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/90 border border-rose-soft/70 text-xs font-semibold text-plum hover:bg-blush/60 transition cursor-pointer shrink-0"
          >
            <QrCode className="w-3.5 h-3.5 text-lilac-deep" />
            <span>{blankSpace ? 'Mostrar QR automático' : 'Dejar espacio vacío'}</span>
          </button>
        </div>
      </div>

      {/* Printable Poster */}
      <article className="print-poster relative w-full max-w-[540px] aspect-[1/1.414] bg-cream rounded-[2.25rem] p-6 sm:p-10 shadow-2xl shadow-lilac/25 border border-rose-soft/50 overflow-hidden flex flex-col items-center justify-between text-center">
        {/* Soft pastel corner glows */}
        <div
          className="pointer-events-none absolute -top-16 -left-16 w-56 h-56 rounded-full bg-blush/90 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-lilac-soft/95 blur-2xl"
          aria-hidden="true"
        />

        {/* Inner double decorative frame */}
        <div
          className="pointer-events-none absolute inset-4 rounded-[1.75rem] border border-gold/45"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-5.5 rounded-[1.5rem] border border-rose-soft/50 border-dashed"
          aria-hidden="true"
        />

        {/* Top header */}
        <div className="relative z-10 pt-3 flex flex-col items-center">
          <GraduationCapIllustration className="w-20 h-20 mb-2" />
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/85 border border-gold/35 text-[11px] font-bold tracking-widest uppercase text-gold-deep mb-3">
            <Sparkles className="w-3 h-3 text-gold" />
            <span>Graduación de Anael</span>
            <Sparkles className="w-3 h-3 text-gold" />
          </div>

          <h1 className="font-serif text-3xl sm:text-[2.35rem] font-semibold leading-[1.15] text-plum max-w-sm">
            Escaneá el código y dejale un mensaje lindo a{' '}
            <span className="font-script text-5xl text-rose-deep font-normal block mt-1">
              Anael
            </span>
          </h1>
        </div>

        {/* Center QR Box */}
        <div className="relative z-10 my-4 flex flex-col items-center">
          <div className="bg-white p-5 rounded-[1.75rem] border-2 border-rose-soft/70 shadow-lg shadow-rose-soft/20 flex items-center justify-center w-56 h-56 sm:w-64 sm:h-64">
            {blankSpace ? (
              <div className="w-full h-full rounded-2xl border-2 border-dashed border-lilac/70 flex flex-col items-center justify-center p-4 text-plum-muted/70">
                <QrCode className="w-10 h-10 mb-2 text-rose-soft" />
                <span className="text-xs font-semibold">
                  Espacio para el código QR
                </span>
              </div>
            ) : (
              <QRCodeSVG
                value={qrUrl || defaultUrl}
                size={200}
                bgColor="#ffffff"
                fgColor="#4a3548"
                level="M"
                className="w-full h-full"
              />
            )}
          </div>
        </div>

        {/* Bottom message */}
        <div className="relative z-10 pb-3 max-w-xs">
          <p className="text-sm sm:text-base font-semibold text-lilac-deep mb-1">
            Felicitaciones y buenos deseos para su futuro ♥
          </p>
          <p className="text-xs text-plum-muted">
            Apuntá con la cámara de tu celular y dejá tu recuerdo para su gran día.
          </p>
        </div>
      </article>
    </div>
  )
}

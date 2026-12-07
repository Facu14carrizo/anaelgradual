import { useState } from 'react'
import confetti from 'canvas-confetti'
import { ArrowLeft, Heart, Loader2, Send, Sparkles, WifiOff } from 'lucide-react'
import {
  EnvelopeHeartIllustration,
  FloatingDoodles,
  GraduationCapIllustration,
} from '../components/Decorations'
import { createMessage } from '../lib/supabase'

const RELATIONSHIP_SUGGESTIONS = [
  'Amigx',
  'Familia',
  'Compa de la facultad',
]

function launchSoftConfetti() {
  const colors = ['#f3b8d1', '#c9b1ee', '#f4e4c1', '#d977a0', '#d4a853']
  confetti({
    particleCount: 55,
    spread: 68,
    origin: { y: 0.62 },
    colors,
    scalar: 0.9,
    ticks: 180,
  })
}

export default function HomePage() {
  const [step, setStep] = useState('welcome') // 'welcome' | 'form' | 'success'
  const [name, setName] = useState('')
  const [relationship, setRelationship] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!name.trim()) {
      setError('Por favor, escribí tu nombre así Anael sabe quién le escribe.')
      return
    }
    if (!message.trim()) {
      setError('Escribí un mensajito lindo para Anael antes de enviar.')
      return
    }

    setIsSubmitting(true)
    try {
      await createMessage({ name, relationship, message })
      launchSoftConfetti()
      setStep('success')
    } catch (err) {
      setError(
        err?.message ||
          'Hubo un problemita al enviar tu mensaje. Revisá tu conexión e intentá de nuevo.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    setName('')
    setRelationship('')
    setMessage('')
    setError('')
    setStep('welcome')
  }

  return (
    <div className="relative min-h-dvh flex flex-col items-center justify-center px-4 py-8 sm:py-12">
      <FloatingDoodles />

      <main className="relative z-10 w-full max-w-md mx-auto">
        {step === 'welcome' && (
          <section className="glass-card rounded-[2rem] px-6 py-9 sm:px-9 sm:py-11 text-center animate-fade-up">
            <div className="flex justify-center mb-4">
              <GraduationCapIllustration className="w-20 h-20 drop-shadow-sm" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blush/80 border border-rose-soft/50 text-xs font-semibold tracking-wide text-rose-deep mb-4">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Buenos Deseos futuros para Anael</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-[2.65rem] font-semibold leading-[1.12] text-plum mb-3">
              Felicitaciones y Deseos para{' '}
              <span className="font-script text-[2.85rem] sm:text-[3.1rem] text-rose-deep font-normal block mt-1">
                Anael
              </span>
            </h1>

            <p className="text-base sm:text-lg font-semibold text-lilac-deep mb-3">
              Dejá tu mensaje para su gran día
            </p>

            <p className="text-sm sm:text-[0.95rem] leading-relaxed text-plum-muted mb-8 max-w-xs mx-auto">
              Escribí una felicitación, un deseo o algo especial que quieras que
              Anael lea.
            </p>

            <button
              type="button"
              onClick={() => setStep('form')}
              className="group w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-rose-deep via-[#d882b3] to-lilac-deep text-white font-bold text-lg shadow-lg shadow-rose-deep/25 hover:shadow-xl hover:shadow-rose-deep/30 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Dejar mi mensaje</span>
              <span className="inline-block animate-pulse-heart text-blush">♥</span>
            </button>

            <p className="mt-6 text-xs text-plum-muted/75">
              Toma menos de un minuto · Quedará guardado para siempre
            </p>
          </section>
        )}

        {step === 'form' && (
          <section className="glass-card rounded-[2rem] px-5 py-7 sm:px-8 sm:py-9 animate-pop-soft">
            <button
              type="button"
              onClick={() => {
                setError('')
                setStep('welcome')
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-plum-muted hover:text-rose-deep transition-colors mb-5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Volver</span>
            </button>

            <div className="mb-6">
              <h2 className="font-serif text-3xl font-semibold text-plum leading-tight">
                Tu mensaje para{' '}
                <span className="font-script text-4xl text-rose-deep font-normal">
                  Anael
                </span>
              </h2>
              <p className="text-sm text-plum-muted mt-1">
                Puede ser tierno, cálido o divertido
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Nombre */}
              <div>
                <label
                  htmlFor="guest-name"
                  className="block text-sm font-semibold text-plum mb-1.5"
                >
                  Tu nombre <span className="text-rose-deep">*</span>
                </label>
                <input
                  id="guest-name"
                  type="text"
                  required
                  maxLength={80}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Fulanito, fulanita, etc"
                  className="w-full rounded-2xl bg-white/90 border border-rose-soft/60 px-4 py-3 text-base text-plum placeholder:text-plum-muted/50 focus:outline-none focus:border-rose-deep focus:ring-4 focus:ring-blush transition-all"
                />
              </div>

              {/* Relación (opcional) */}
              <div>
                <label
                  htmlFor="guest-relationship"
                  className="block text-sm font-semibold text-plum mb-1.5"
                >
                  ¿Quién sos para Anael?{' '}
                  <span className="font-normal text-plum-muted text-xs">
                    (opcional)
                  </span>
                </label>
                <input
                  id="guest-relationship"
                  type="text"
                  maxLength={60}
                  value={relationship}
                  onChange={(e) => setRelationship(e.target.value)}
                  placeholder="Amiga, familia, compañera de facultad..."
                  className="w-full rounded-2xl bg-white/90 border border-rose-soft/60 px-4 py-2.5 text-sm text-plum placeholder:text-plum-muted/50 focus:outline-none focus:border-lilac-deep focus:ring-4 focus:ring-lilac-soft transition-all"
                />
                {/* Quick-tap chips for effortless mobile typing */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {RELATIONSHIP_SUGGESTIONS.map((item) => {
                    const isSelected = relationship === item
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() =>
                          setRelationship(isSelected ? '' : item)
                        }
                        className={`text-xs px-3 py-1 rounded-full border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-lilac-soft border-lilac-deep text-plum font-semibold'
                            : 'bg-white/70 border-rose-soft/50 text-plum-muted hover:border-rose-deep/60 hover:text-plum'
                        }`}
                      >
                        {item}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Mensaje */}
              <div>
                <label
                  htmlFor="guest-message"
                  className="block text-sm font-semibold text-plum mb-1.5"
                >
                  Tu felicitación o deseo <span className="text-rose-deep">*</span>
                </label>
                <textarea
                  id="guest-message"
                  required
                  rows={5}
                  maxLength={1200}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Escribí tus buenos deseos para su futuro, ella lo tendrá siempre en su ♥"
                  className="w-full rounded-2xl bg-white/90 border border-rose-soft/60 px-4 py-3 text-base text-plum placeholder:text-plum-muted/50 focus:outline-none focus:border-rose-deep focus:ring-4 focus:ring-blush transition-all resize-none leading-relaxed"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-2xl bg-blush/90 border border-rose-deep/35 px-4 py-3 text-xs sm:text-sm text-plum"
                >
                  <WifiOff className="w-4 h-4 text-rose-deep shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-rose-deep via-[#d882b3] to-lilac-deep text-white font-bold text-base sm:text-lg shadow-lg shadow-rose-deep/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Enviando con cariño…</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Enviar</span>
                  </>
                )}
              </button>
            </form>
          </section>
        )}

        {step === 'success' && (
          <section className="glass-card relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-9 sm:py-12 text-center animate-pop-soft">
            {/* Soft celebratory glow */}
            <div
              className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full bg-blush/70 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/90 border border-gold/40 text-xs font-semibold text-gold-deep mb-5 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                <span>¡Guardado con mucho amor!</span>
              </div>

              <div className="flex justify-center mb-5">
                <div className="p-2 rounded-full border border-dashed border-gold/45 bg-white/50">
                  <EnvelopeHeartIllustration className="w-24 h-24 animate-float-slow" />
                </div>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-plum mb-1">
                ¡Gracias por tu mensaje!
              </h2>
              <p className="font-script text-3xl text-rose-deep mb-4">
                para Anael ♥
              </p>

              <p className="text-base leading-relaxed text-plum-muted mb-6 max-w-xs mx-auto">
                ¡Gracias por tu mensaje para Anael! Ella lo apreciará con todo su
                corazón <span className="text-rose-deep">♥</span>
              </p>

              {/* Cute sealed note pill */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-cream/90 border border-rose-soft/55 text-xs font-semibold text-plum-muted mb-8">
                <Heart className="w-3.5 h-3.5 text-rose-deep fill-rose-soft" />
                <span>
                  De <strong className="text-plum">{name.trim() || 'vos'}</strong> ·
                  Recuerdo sellado para siempre
                </span>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-rose-deep via-[#d882b3] to-lilac-deep text-white font-bold text-base shadow-lg shadow-rose-deep/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4 text-blush fill-blush" />
                <span>Volver al inicio</span>
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

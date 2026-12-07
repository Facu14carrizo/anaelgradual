import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  CalendarClock,
  Download,
  Heart,
  Lock,
  QrCode,
  RefreshCw,
  Search,
  Sparkles,
  WifiOff,
} from 'lucide-react'
import { getMessages } from '../lib/supabase'
import { exportMessagesToPdf } from '../lib/exportPdf'

const ADMIN_PIN = import.meta.env.VITE_ADMIN_PIN?.trim() || ''

function formatDate(isoString) {
  if (!isoString) return ''
  try {
    return new Intl.DateTimeFormat('es-AR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(isoString))
  } catch {
    return isoString
  }
}

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(!ADMIN_PIN)
  const [pinInput, setPinInput] = useState('')
  const [pinError, setPinError] = useState('')

  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  const loadMessages = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getMessages()
      setMessages(data)
    } catch (err) {
      setError(
        err?.message || 'No pudimos cargar los mensajes. Revisá tu conexión.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (unlocked) {
      loadMessages()
    }
  }, [unlocked])

  const filteredMessages = useMemo(() => {
    const q = search.trim().toLowerCase()
    const sorted = [...messages].sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    )
    if (!q) return sorted
    return sorted.filter(
      (m) =>
        m.name?.toLowerCase().includes(q) ||
        m.relationship?.toLowerCase().includes(q) ||
        m.message?.toLowerCase().includes(q)
    )
  }, [messages, search])

  const handleUnlock = (e) => {
    e.preventDefault()
    if (pinInput.trim() === ADMIN_PIN) {
      setUnlocked(true)
      setPinError('')
    } else {
      setPinError('Clave incorrecta. Intentá nuevamente.')
    }
  }

  if (!unlocked) {
    return (
      <div className="min-h-dvh flex items-center justify-center px-4 py-10">
        <div className="glass-card w-full max-w-sm rounded-[2rem] p-7 text-center animate-pop-soft">
          <div className="w-12 h-12 rounded-2xl bg-blush flex items-center justify-center mx-auto mb-4 text-rose-deep">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-plum mb-1">
            Panel de Anael
          </h1>
          <p className="text-sm text-plum-muted mb-6">
            Ingresá la clave para ver y exportar los mensajes.
          </p>
          <form onSubmit={handleUnlock} className="space-y-3">
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Clave de acceso"
              className="w-full rounded-2xl bg-white/90 border border-rose-soft/60 px-4 py-3 text-center text-base text-plum focus:outline-none focus:border-rose-deep focus:ring-4 focus:ring-blush"
            />
            {pinError && (
              <p className="text-xs text-rose-deep font-medium">{pinError}</p>
            )}
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-rose-deep to-lilac-deep text-white font-bold shadow-md hover:opacity-95 transition cursor-pointer"
            >
              Ingresar
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-dvh px-4 py-7 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="glass-card rounded-3xl p-5 sm:p-7 mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-deep mb-1">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Panel de administración</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-plum leading-tight">
              Buenos Deseos para Anael
            </h1>
            <p className="text-sm text-plum-muted mt-1">
              {messages.length === 1
                ? '1 mensaje recibido'
                : `${messages.length} mensajes recibidos`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/cartel"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/90 border border-rose-soft/70 text-sm font-semibold text-plum hover:bg-blush/60 transition"
            >
              <QrCode className="w-4 h-4 text-lilac-deep" />
              <span>Cartel QR</span>
            </Link>

            <button
              type="button"
              onClick={loadMessages}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/90 border border-rose-soft/70 text-sm font-semibold text-plum hover:bg-blush/60 transition cursor-pointer disabled:opacity-60"
            >
              <RefreshCw
                className={`w-4 h-4 text-rose-deep ${loading ? 'animate-spin' : ''}`}
              />
              <span>Actualizar</span>
            </button>

            <button
              type="button"
              onClick={() => exportMessagesToPdf(messages)}
              disabled={messages.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-rose-deep to-lilac-deep text-white text-sm font-bold shadow-md shadow-rose-deep/20 hover:opacity-95 active:scale-[0.98] transition cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
            >
              <Download className="w-4 h-4" />
              <span>Exportar PDF</span>
            </button>
          </div>
        </header>

        {/* Search bar & counter */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-plum-muted/70 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre, relación o palabra…"
              className="w-full rounded-2xl bg-white/85 border border-rose-soft/60 pl-11 pr-4 py-3 text-sm text-plum placeholder:text-plum-muted/60 focus:outline-none focus:border-lilac-deep focus:ring-4 focus:ring-lilac-soft transition"
            />
          </div>

          <div className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white/80 border border-rose-soft/50 text-sm font-semibold text-plum shrink-0">
            <Heart className="w-4 h-4 text-rose-deep fill-rose-soft" />
            <span>
              Mostrando {filteredMessages.length} de {messages.length}
            </span>
          </div>
        </div>

        {/* Error state */}
        {error && (
          <div className="glass-card rounded-3xl p-6 mb-6 flex items-start gap-3 border-rose-deep/40">
            <WifiOff className="w-5 h-5 text-rose-deep shrink-0 mt-0.5" />
            <div>
              <h2 className="font-semibold text-plum text-sm">
                No pudimos conectar con Supabase
              </h2>
              <p className="text-sm text-plum-muted mt-0.5">{error}</p>
            </div>
          </div>
        )}

        {/* Loading state */}
        {loading && !error && (
          <div className="max-w-2xl mx-auto space-y-4">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="glass-card rounded-3xl p-6 animate-pulse space-y-3"
              >
                <div className="h-4 w-1/3 bg-rose-soft/40 rounded-full" />
                <div className="h-3 w-1/4 bg-lilac-soft/70 rounded-full" />
                <div className="h-3 w-full bg-lilac-soft/80 rounded-full" />
                <div className="h-3 w-4/5 bg-lilac-soft/60 rounded-full" />
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && filteredMessages.length === 0 && (
          <div className="max-w-2xl mx-auto glass-card rounded-3xl p-10 text-center">
            <Heart className="w-10 h-10 text-rose-soft mx-auto mb-3" />
            <h2 className="font-serif text-2xl font-semibold text-plum mb-1">
              {messages.length === 0
                ? 'Todavía no hay mensajes'
                : 'No encontramos coincidencias'}
            </h2>
            <p className="text-sm text-plum-muted">
              {messages.length === 0
                ? 'Cuando los invitados escaneen el QR y escriban, sus mensajes aparecerán acá.'
                : 'Probá con otro nombre o palabra clave.'}
            </p>
          </div>
        )}

        {/* Messages wall (Facebook-style feed, newest always on top) */}
        {!loading && !error && filteredMessages.length > 0 && (
          <div className="max-w-2xl mx-auto space-y-4">
            {filteredMessages.map((item) => (
              <article
                key={item.id}
                className="glass-card rounded-3xl p-5 sm:p-6 transition-all hover:shadow-lg"
              >
                {/* Post header: name + relationship + timestamp */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-serif text-2xl font-semibold text-plum leading-none">
                        {item.name}
                      </h3>
                      {item.relationship && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-lilac-soft text-lilac-deep text-xs font-semibold">
                          {item.relationship}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-plum-muted">
                      <CalendarClock className="w-3.5 h-3.5 text-gold" />
                      <span>{formatDate(item.created_at)}</span>
                    </p>
                  </div>

                  <span className="text-rose-deep/75 text-sm shrink-0">♥</span>
                </div>

                {/* Post body */}
                <p className="text-[0.96rem] sm:text-base text-plum/95 leading-relaxed whitespace-pre-wrap">
                  {item.message}
                </p>
              </article>
            ))}
          </div>
        )}

        <footer className="mt-10 text-center">
          <Link
            to="/"
            className="text-xs font-semibold text-plum-muted hover:text-rose-deep transition"
          >
            ← Volver a la vista de invitados
          </Link>
        </footer>
      </div>
    </div>
  )
}

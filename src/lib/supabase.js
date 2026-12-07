import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseKey &&
    !supabaseUrl.includes('tu-proyecto') &&
    !supabaseKey.includes('tu-anon-key') &&
    !supabaseKey.includes('tu-publishable-key')
)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey)
  : null

/**
 * Guarda un mensaje nuevo en la tabla `messages` de Supabase.
 */
export async function createMessage({ name, relationship, message }) {
  if (!supabase) {
    throw new Error(
      'Todavía no se configuró la conexión con la nube. Revisá el archivo .env con las credenciales de Supabase.'
    )
  }

  const { data, error } = await supabase
    .from('messages')
    .insert([
      {
        name: name.trim(),
        relationship: relationship?.trim() || null,
        message: message.trim(),
      },
    ])
    .select()
    .single()

  if (error) {
    throw new Error(
      'No pudimos guardar tu mensaje en este momento. Verificá tu conexión a internet e intentá nuevamente.'
    )
  }

  return data
}

/**
 * Obtiene todos los mensajes ordenados del más reciente al más antiguo.
 */
export async function getMessages() {
  if (!supabase) {
    throw new Error(
      'Falta configurar las variables de Supabase en el archivo .env para cargar los mensajes.'
    )
  }

  const { data, error } = await supabase
    .from('messages')
    .select('id, name, relationship, message, created_at')
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(
      'No pudimos conectar con Supabase para leer los mensajes. Revisá tu conexión o las políticas RLS de la tabla.'
    )
  }

  return data ?? []
}

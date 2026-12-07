-- Tabla de mensajes para la graduación de Anael
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  relationship text,
  message text not null,
  created_at timestamptz not null default now()
);

-- Habilitar Row Level Security (RLS)
alter table public.messages enable row level security;

-- Permitir que cualquier invitado pueda enviar (insertar) un mensaje
create policy "Permitir insertar mensajes"
  on public.messages
  for insert
  to anon, authenticated
  with check (true);

-- Permitir leer mensajes (para el panel /admin)
create policy "Permitir leer mensajes"
  on public.messages
  for select
  to anon, authenticated
  using (true);

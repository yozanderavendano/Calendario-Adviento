-- Ejecuta este script en el SQL Editor de tu proyecto en Supabase

create table if not exists public.calendars (
  id text primary key,
  creator_name text not null,
  partner_name text not null,
  pin_hash text not null,
  letters jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Habilitar Row Level Security (RLS)
alter table public.calendars enable row level security;

-- Politica de lectura publica por ID
create policy "Lectura publica de calendarios"
  on public.calendars
  for select
  using (true);

-- Politica de creacion publica
create policy "Creacion publica de calendarios"
  on public.calendars
  for insert
  with check (true);

-- Politica de actualizacion (validada tambien desde nuestro endpoint /api/save)
create policy "Actualizacion de calendarios"
  on public.calendars
  for update
  using (true)
  with check (true);

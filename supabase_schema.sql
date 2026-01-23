-- 1. Crear la tabla (equivalente a notes)
create table if not exists profiles (
  id uuid default gen_random_uuid() primary key,
  cedula text,
  full_name text,
  mail text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Habilitar seguridad
alter table profiles enable row level security;

-- 3. Políticas de acceso (equivalente al ejemplo de Vercel)
create policy "public can read profiles"
on public.profiles
for select to anon
using (true);

create policy "public can insert profiles"
on public.profiles
for insert to anon
with check (true);
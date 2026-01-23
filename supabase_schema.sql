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






--*****************************************
-- 1. Validaciones para la tabla Profiles
-- (Asegúrate de ejecutar esto en el SQL Editor de Supabase)

-- 1.1 Hacer obligatorios los campos (NOT NULL)
alter table profiles
  alter column full_name set not null,
  alter column cedula set not null,
  alter column mail set not null;

-- 1.2 Añadir validación de formato de Email simple
alter table profiles
  add constraint email_format_check 
  check (mail ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

-- 1.3 (Opcional) Asegurar unicidad
-- Evita que la misma cédula o mail se registren dos veces
alter table profiles
  add constraint cedula_unique unique (cedula),
  add constraint mail_unique unique (mail);
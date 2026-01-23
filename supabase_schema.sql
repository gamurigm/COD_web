-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Profiles Table (Administrative Registry)
-- Decoupled from auth.users to allow simple form submission
create table profiles (
  id uuid default uuid_generate_v4() primary key,
  cedula text,
  full_name text,
  mail text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS: Allow anyone to insert (public registration form)
alter table profiles enable row level security;

create policy "Enable insert for all users"
  on profiles for insert
  with check ( true );

create policy "Enable read access for all users"
  on profiles for select
  using ( true );

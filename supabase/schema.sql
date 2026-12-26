-- Run this in your Supabase SQL Editor to create the contact inbox table
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null,
  sender_email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- Allow public visitors to submit contact messages (insert only)
create policy "Allow public contact inserts"
  on public.contact_messages
  for insert
  to anon
  with check (true);

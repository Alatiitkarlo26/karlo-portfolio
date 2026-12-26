-- Applied to Supabase project: karlo-portfolio (ap-southeast-1)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null check (char_length(trim(sender_name)) between 1 and 120),
  sender_email text not null check (char_length(trim(sender_email)) between 3 and 254 and sender_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  subject text not null check (char_length(trim(subject)) between 1 and 200),
  message text not null check (char_length(trim(message)) between 1 and 5000),
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_created_at_idx
  on public.contact_messages (created_at desc);

alter table public.contact_messages enable row level security;

-- Insert-only public access: visitors can submit messages but cannot read or modify existing rows
revoke all on table public.contact_messages from anon, authenticated;
grant insert on table public.contact_messages to anon, authenticated;

drop policy if exists "Allow public contact inserts" on public.contact_messages;
create policy "Allow public contact inserts"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (
    char_length(trim(sender_name)) between 1 and 120
    and char_length(trim(sender_email)) between 3 and 254
    and char_length(trim(subject)) between 1 and 200
    and char_length(trim(message)) between 1 and 5000
  );

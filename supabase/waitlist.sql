-- Marioplan waitlist. Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
--
-- The site is static (GitHub Pages), so the browser writes here with the public anon / publishable key.
-- Row Level Security makes that safe: visitors can add a signup, nobody using that key can read, change or
-- delete one. Read the list from the Supabase dashboard (Table Editor), which uses your own account.
--
-- Then run waitlist-source.sql, which adds the signup source and consent columns.

create table if not exists public.waitlist (
  id         uuid primary key default gen_random_uuid(),
  email      text not null
             check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  name       text check (char_length(name) <= 100),
  role       text check (role in ('patient', 'caregiver', 'clinician', 'pharmacist', 'other')),
  created_at timestamptz not null default now()
);

-- One signup per address, whatever its capitalization.
create unique index if not exists waitlist_email_key on public.waitlist (lower(email));

alter table public.waitlist enable row level security;

-- Supabase grants anon/authenticated every privilege on new public tables by default. Take them all back,
-- then allow only an insert of the three form fields (id and created_at stay server-set).
revoke all on table public.waitlist from anon, authenticated;
grant insert (email, name, role) on table public.waitlist to anon, authenticated;

drop policy if exists "Anyone can join the waitlist" on public.waitlist;
create policy "Anyone can join the waitlist"
  on public.waitlist
  for insert
  to anon, authenticated
  with check (true);

-- No select / update / delete policy on purpose: with RLS on, those are denied for anon and authenticated.

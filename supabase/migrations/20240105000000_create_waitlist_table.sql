create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  role text not null default 'Other',
  created_at timestamptz not null default now()
);

-- Only the server (service role) writes; no public access.
alter table public.waitlist enable row level security;

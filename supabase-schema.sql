-- Run this in your Supabase SQL Editor to store client inquiries
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  wedding_date text,
  location text,
  event_type text not null,
  budget text,
  message text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

alter table public.inquiries enable row level security;

-- Only service_role (your Next.js API route) can insert/read by default
create policy "Allow service role full access"
  on public.inquiries
  for all
  to service_role
  using (true)
  with check (true);

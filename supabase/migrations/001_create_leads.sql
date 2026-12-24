-- Migration: 001_create_leads.sql
-- Purpose: Create public.leads table for storing EZ Wash contact form submissions.

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(btrim(full_name)) > 0),
  phone text not null check (char_length(regexp_replace(phone, '[^0-9]', '', 'g')) >= 9),
  interest text not null check (char_length(btrim(interest)) > 0),
  note text,
  source text not null default 'ezwash_home' check (char_length(btrim(source)) > 0),
  created_at timestamptz not null default now()
);

-- Index for querying newest leads first.
create index if not exists leads_created_at_desc_idx
  on public.leads (created_at desc);

-- Enable Row Level Security (RLS).
alter table public.leads enable row level security;

-- Defense in depth: revoke direct access from client roles; keep server-side service_role access.
revoke all on table public.leads from public, anon, authenticated;
grant select, insert, update, delete on table public.leads to service_role;

-- Explicit deny policies for anon and authenticated roles on SELECT, UPDATE, and DELETE.
drop policy if exists "Deny select on leads for client roles" on public.leads;
create policy "Deny select on leads for client roles"
  on public.leads
  for select
  to anon, authenticated
  using (false);

drop policy if exists "Deny update on leads for client roles" on public.leads;
create policy "Deny update on leads for client roles"
  on public.leads
  for update
  to anon, authenticated
  using (false)
  with check (false);

drop policy if exists "Deny delete on leads for client roles" on public.leads;
create policy "Deny delete on leads for client roles"
  on public.leads
  for delete
  to anon, authenticated
  using (false);

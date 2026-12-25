-- Migration: 002_create_site_content.sql
-- Purpose: Create public.site_content table for EZ Wash visual slide CMS content.

create table if not exists public.site_content (
  key text primary key,
  content jsonb not null,
  version integer not null default 1 check (version >= 1),
  updated_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS).
alter table public.site_content enable row level security;

-- Defense in depth: revoke direct access from client roles; keep server-side service_role access.
revoke all on table public.site_content from public, anon, authenticated;
grant select, insert, update, delete on table public.site_content to service_role;

-- Explicit deny policies for anon and authenticated roles.
drop policy if exists "Deny select on site_content for client roles" on public.site_content;
create policy "Deny select on site_content for client roles"
  on public.site_content
  for select
  to anon, authenticated
  using (false);

drop policy if exists "Deny insert on site_content for client roles" on public.site_content;
create policy "Deny insert on site_content for client roles"
  on public.site_content
  for insert
  to anon, authenticated
  with check (false);

drop policy if exists "Deny update on site_content for client roles" on public.site_content;
create policy "Deny update on site_content for client roles"
  on public.site_content
  for update
  to anon, authenticated
  using (false)
  with check (false);

drop policy if exists "Deny delete on site_content for client roles" on public.site_content;
create policy "Deny delete on site_content for client roles"
  on public.site_content
  for delete
  to anon, authenticated
  using (false);

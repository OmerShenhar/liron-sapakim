-- Suppliers table.
-- Run this in the Supabase SQL editor (Dashboard -> SQL Editor -> New query),
-- or via the Supabase CLI with `supabase db push`.

create extension if not exists pgcrypto;

create table if not exists public.suppliers (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  category      text,
  contact_name  text,
  contact_email text,
  contact_phone text,
  website       text,
  notes         text,
  created_at    timestamptz not null default now()
);

create index if not exists suppliers_name_idx on public.suppliers (name);
create index if not exists suppliers_category_idx on public.suppliers (category);

alter table public.suppliers enable row level security;

-- READ ACCESS — IMPORTANT
--
-- This policy grants SELECT to the `anon` role, which is the role the
-- publishable key uses. The key ships to the browser, so in practice this
-- makes every supplier row publicly readable by anyone who can load the site.
--
-- That is the trade-off of reading with a publishable key and no auth. It is
-- fine for the current test page and seed data. Before putting real supplier
-- contact details in here, replace this policy with the authenticated-only one
-- below and add sign-in.
drop policy if exists "Suppliers are readable by anyone" on public.suppliers;
create policy "Suppliers are readable by anyone"
  on public.suppliers
  for select
  to anon, authenticated
  using (true);

-- Swap in when authentication lands:
--
-- drop policy if exists "Suppliers are readable by anyone" on public.suppliers;
-- create policy "Suppliers are readable by signed-in users"
--   on public.suppliers
--   for select
--   to authenticated
--   using (true);

-- No insert, update or delete policy is defined, so writes are rejected for
-- both anon and authenticated. Adding suppliers is a later milestone and will
-- need its own policy.

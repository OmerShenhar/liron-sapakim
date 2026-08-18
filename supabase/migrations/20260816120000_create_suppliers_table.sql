-- Suppliers table: the domain model in src/types/supplier.ts, backed by Postgres.
--
-- Column names are snake_case here and camelCase in TypeScript; the mapping
-- lives in the data layer, not in the database.

create table public.suppliers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text,
  contact_name text,
  contact_email text,
  contact_phone text,
  website text,
  notes text,
  created_at timestamptz not null default now()
);

alter table public.suppliers enable row level security;

-- MVP access model: the app talks to Postgres with the publishable key, which
-- resolves to the `anon` role. There is no auth yet, so both policies are open.
-- They are deliberately scoped to select and insert only — no update, no delete,
-- and no policy for any other role. Tighten these to `authenticated` (and add an
-- owner column) when auth lands.
create policy "Anyone can read suppliers"
  on public.suppliers
  for select
  to anon, authenticated
  using (true);

create policy "Anyone can add suppliers"
  on public.suppliers
  for insert
  to anon, authenticated
  with check (true);

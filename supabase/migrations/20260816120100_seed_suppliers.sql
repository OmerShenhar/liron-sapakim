-- Seed suppliers so the agent has something to search before real data exists.
--
-- Only `name` is set. Category and contact details are left null rather than
-- invented — fill them in from real records.
--
-- Re-runnable: each row is skipped if a supplier with that name already exists.
-- Delete this migration before applying if you do not want demo rows.

insert into public.suppliers (name)
select v.name
from (values
  ('אלקטרה'),
  ('ניסקו'),
  ('שניידר'),
  ('סימנס'),
  ('אורבונד')
) as v(name)
where not exists (
  select 1 from public.suppliers s where s.name = v.name
);

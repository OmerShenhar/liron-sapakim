-- Sample suppliers, so the test page has something to show.
-- Safe to re-run: it does nothing if the table already has rows.

insert into public.suppliers
  (name, category, contact_name, contact_email, contact_phone, website, notes)
select *
from (
  values
    ('Nova Textiles', 'Textiles', 'Ana Roth', 'ana@nova.example', '+972-3-555-0142', 'https://nova.example', 'Upholstery and drapery fabrics. Ships within 48 hours.'),
    ('Kesem Lighting', 'Lighting', 'Doron Levi', 'doron@kesem.example', '+972-3-555-0193', 'https://kesem.example', 'Custom fixtures, 6 week lead time.'),
    ('Har Stoneworks', 'Stone & Tile', 'Maya Barak', 'maya@harstone.example', '+972-4-555-0117', 'https://harstone.example', 'Jerusalem stone, marble, terrazzo.'),
    ('Atelier Woodcraft', 'Carpentry', 'Yonatan Adler', 'yoni@atelier.example', '+972-9-555-0158', 'https://atelier.example', 'Bespoke cabinetry and joinery.'),
    ('Pack & Post', 'Packaging', 'Rina Cohen', 'rina@packpost.example', '+972-3-555-0176', 'https://packpost.example', 'Protective packaging for fragile shipments.')
) as seed (name, category, contact_name, contact_email, contact_phone, website, notes)
where not exists (select 1 from public.suppliers);

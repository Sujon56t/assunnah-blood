-- Already applied to the live project. Kept for reference.
alter table public.requests alter column district drop not null;
alter table public.requests alter column bags set default 1;
alter table public.requests add column if not exists emergency boolean not null default false;
alter table public.requests add column if not exists hemoglobin numeric(3,1) check (hemoglobin is null or hemoglobin between 3 and 25);
create index if not exists requests_status_emergency_idx on public.requests (status, emergency, created_at desc);
create or replace view public.donor_counts with (security_invoker = true) as
  select blood_group, count(*)::int as n from public.donors group by blood_group;
revoke all on public.donor_counts from anon, authenticated;

-- address instead of district (already applied)
alter table public.donors alter column district drop not null;
alter table public.donors add column if not exists address text check (address is null or char_length(address) <= 150);
alter table public.requests add column if not exists address text check (address is null or char_length(address) <= 150);
update public.donors set address = nullif(concat_ws(', ', area, district), '') where address is null;
update public.requests set address = district where address is null and district is not null;

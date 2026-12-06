-- Run this ONLY if you already created the tables with the first schema.sql
alter table requests drop constraint if exists requests_status_check;
update requests set status = 'donated' where status = 'fulfilled';
alter table requests add constraint requests_status_check check (status in ('open','donated'));
alter table requests add column if not exists donated_by_name text;
alter table requests add column if not exists donated_by_phone text;
alter table requests add column if not exists donated_at timestamptz;

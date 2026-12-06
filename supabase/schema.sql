create table donors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  blood_group text not null check (blood_group in ('A+','A-','B+','B-','O+','O-','AB+','AB-')),
  phone text not null unique,
  district text not null,
  area text,
  last_donated date,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);
create table requests (
  id uuid primary key default gen_random_uuid(),
  patient_name text not null,
  blood_group text not null check (blood_group in ('A+','A-','B+','B-','O+','O-','AB+','AB-')),
  bags int not null check (bags between 1 and 10),
  hospital text not null,
  district text not null,
  needed_by date not null,
  phone text not null,
  note text,
  status text not null default 'open' check (status in ('open','donated')),
  donated_by_name text,
  donated_by_phone text,
  donated_at timestamptz,
  created_at timestamptz not null default now()
);
create index on donors (blood_group, district) where verified;
create index on requests (status, created_at desc);
-- Deny all direct browser access. The app reads/writes only from the server with the service role key.
alter table donors enable row level security;
alter table requests enable row level security;

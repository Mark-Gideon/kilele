-- KILELE GROUP — Supabase schema
-- Run in Supabase: SQL Editor → New query → paste → Run.
-- The website talks to these tables from the server using the service-role key.
-- Row Level Security is enabled with NO public policies, so the browser can't read them directly.

create table if not exists public.orders (
  order_no text primary key,
  status text not null default 'pending',
  name text not null,
  phone text not null,
  zone_id text not null,
  slot text not null,
  location text not null,
  notes text,
  pay_method text not null check (pay_method in ('mpesa','whatsapp')),
  lines jsonb not null,
  subtotal integer not null,
  discount integer not null default 0,
  delivery_fee integer not null default 0,
  total integer not null,
  due_now integer not null,
  batch_id text,
  checkout_request_id text unique,
  mpesa_receipt text,
  payment_message text,
  created_at timestamptz not null default now()
);
create index if not exists orders_phone_idx on public.orders (phone);
create index if not exists orders_batch_idx on public.orders (batch_id);

create table if not exists public.payments (
  id bigint generated always as identity primary key,
  checkout_request_id text,
  result_code integer,
  result_desc text,
  amount numeric,
  receipt text,
  phone text,
  raw jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.club_members (
  phone text primary key,
  name text,
  neighbourhood text not null,
  referral_code text unique not null,
  referred_by text,
  source text,
  consent boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id bigint generated always as identity primary key,
  division text not null,
  name text not null,
  phone text not null,
  business text,
  project text,
  message text not null,
  created_at timestamptz not null default now()
);

-- Restricted drinks section: age-verified accounts.
-- Staff approve accounts by setting status = 'verified' after checking ID.
create table if not exists public.drinks_accounts (
  phone text primary key,
  full_name text not null,
  dob date not null,
  id_number_last4 text not null,
  pin_hash text not null,
  status text not null default 'pending' check (status in ('pending','verified','rejected')),
  created_at timestamptz not null default now()
);

-- Weekly drops / traceability (used by the admin dashboard in the next phase).
create table if not exists public.batches (
  id text primary key,
  drop_date date not null,
  goats integer not null,
  breed text not null,
  farm text not null,
  age_range text,
  vet_check_date date,
  vet_note text,
  slaughterhouse text,
  slaughter_date date,
  kg_available numeric not null,
  kg_sold numeric not null default 0,
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;
alter table public.payments enable row level security;
alter table public.club_members enable row level security;
alter table public.enquiries enable row level security;
alter table public.drinks_accounts enable row level security;
alter table public.batches enable row level security;

-- Handy view: club sign-ups by neighbourhood (helps choose the lounge location).
create or replace view public.club_by_neighbourhood as
  select neighbourhood, count(*) as members from public.club_members group by neighbourhood order by members desc;

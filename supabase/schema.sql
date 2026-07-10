-- Mdriver Operations database draft
-- Run this later in Supabase SQL Editor when we enable cloud storage.

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text,
  ico text,
  dic text,
  created_at timestamptz default now()
);

create table if not exists public.drivers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  driver_type text not null check (driver_type in ('internal','external')),
  fixed_vehicle_id uuid,
  active boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  internal_name text not null,
  client_name text not null,
  plate text not null,
  category text,
  active boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.addresses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  full_address text not null,
  usage_count int default 0,
  created_at timestamptz default now()
);

create table if not exists public.favorite_routes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  from_address text not null,
  to_address text not null,
  vehicle_category text,
  price numeric(12,2) default 0,
  created_at timestamptz default now()
);

create table if not exists public.rides (
  id uuid primary key default gen_random_uuid(),
  ride_number text unique,
  ride_date date not null,
  ride_time time not null,
  from_address text not null,
  to_address text not null,
  customer_id uuid references public.customers(id),
  passenger text,
  price numeric(12,2) default 0,
  driver_id uuid references public.drivers(id),
  vehicle_id uuid references public.vehicles(id),
  status text default 'created',
  note text,
  driver_token text unique default encode(gen_random_bytes(16), 'hex'),
  client_token text unique default encode(gen_random_bytes(16), 'hex'),
  created_at timestamptz default now()
);

create table if not exists public.ride_status_events (
  id uuid primary key default gen_random_uuid(),
  ride_id uuid references public.rides(id) on delete cascade,
  status text not null,
  latitude double precision,
  longitude double precision,
  created_at timestamptz default now()
);

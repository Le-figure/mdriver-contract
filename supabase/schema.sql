create table if not exists drivers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  type text not null check (type in ('internal','external')),
  fixed_car text,
  fixed_plate text,
  created_at timestamptz default now()
);

create table if not exists vehicles (
  id uuid primary key default gen_random_uuid(),
  internal_name text not null,
  client_name text not null,
  licence_plate text not null,
  created_at timestamptz default now()
);

create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  address text,
  ico text,
  dic text,
  created_at timestamptz default now()
);

create table if not exists rides (
  id uuid primary key default gen_random_uuid(),
  ride_date date not null,
  ride_time time,
  customer text,
  passenger text,
  pickup text,
  dropoff text,
  driver_name text,
  driver_phone text,
  car text,
  licence_plate text,
  price numeric,
  status text default 'created',
  created_at timestamptz default now()
);

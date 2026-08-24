-- Minimal schema for assistant app (core tables)
create extension if not exists "uuid-ossp";

create table if not exists safety_events (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid,
  event_type text,
  detail jsonb,
  created_at timestamptz default now()
);

create table if not exists safety_notifications (
  id uuid primary key default uuid_generate_v4(),
  event_id uuid,
  contact_id uuid,
  channel text,
  sent boolean default false,
  sent_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists finance_transactions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid,
  amount numeric,
  merchant text,
  category text,
  type text,
  occurred_at timestamptz default now(),
  created_at timestamptz default now()
);

create table if not exists memories (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid,
  title text,
  content text,
  created_at timestamptz default now()
);

create table if not exists health_metrics (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid,
  date date,
  water_ml int,
  sleep_hours numeric,
  weight_kg numeric,
  steps int,
  created_at timestamptz default now()
);

create table if not exists parent_alerts (
  id uuid primary key default uuid_generate_v4(),
  parent_user_id uuid,
  child_id uuid,
  alert_type text,
  summary text,
  created_at timestamptz default now()
);

create table if not exists rel_contacts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid,
  name text,
  phone text,
  created_at timestamptz default now()
);


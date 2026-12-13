-- ACARELIGHT STUDIO account and license foundation
-- Apply in Supabase SQL Editor. License secrets must never be exposed to clients.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.license_plans (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  duration_days integer not null check (duration_days > 0),
  max_devices integer not null default 1 check (max_devices > 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.licenses (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.license_plans(id),
  user_id uuid references auth.users(id) on delete set null,
  key_hash text not null unique,
  status text not null default 'unused' check (status in ('unused','active','expired','revoked')),
  starts_at timestamptz,
  expires_at timestamptz,
  max_devices integer not null default 1 check (max_devices > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.license_activations (
  id uuid primary key default gen_random_uuid(),
  license_id uuid not null references public.licenses(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  device_hash text not null,
  device_label text,
  activated_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  deactivated_at timestamptz,
  unique (license_id, device_hash)
);

create index if not exists licenses_user_status_idx on public.licenses(user_id, status);
create index if not exists license_activations_user_idx on public.license_activations(user_id);

alter table public.profiles enable row level security;
alter table public.license_plans enable row level security;
alter table public.licenses enable row level security;
alter table public.license_activations enable row level security;

-- Users may read/update only their own basic profile. Role is server-managed.
drop policy if exists "profile read own" on public.profiles;
create policy "profile read own" on public.profiles for select
  using (auth.uid() = id);
drop policy if exists "profile update own basic fields" on public.profiles;
create policy "profile update own basic fields" on public.profiles for update
  using (auth.uid() = id) with check (auth.uid() = id and role = 'user');

-- Authenticated users may see available plan descriptions only.
drop policy if exists "read active plans" on public.license_plans;
create policy "read active plans" on public.license_plans for select
  to authenticated using (is_active = true);

-- No direct client policies for license keys or activations.
-- Access these tables only from trusted server routes using the Supabase service role key.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', new.email))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

insert into public.license_plans (code, name, duration_days, max_devices)
values
  ('MONTHLY', 'ACARELIGHT Monthly', 30, 1),
  ('YEARLY', 'ACARELIGHT Yearly', 365, 2),
  ('LIFETIME', 'ACARELIGHT Lifetime', 36500, 3)
on conflict (code) do nothing;

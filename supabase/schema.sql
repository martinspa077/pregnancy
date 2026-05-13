-- =========================================================================
-- Luna / Bloom — initial schema
-- Run this in Supabase Studio → SQL Editor. RLS is enabled from day 1.
-- =========================================================================

create extension if not exists "uuid-ossp";

-- ---------- PROFILES ----------------------------------------------------
create table if not exists public.profiles (
  id                   uuid primary key references auth.users(id) on delete cascade,
  name                 text,
  baby_name            text,
  lmp                  date,                         -- last menstrual period
  edd                  date,                         -- expected delivery date
  mode                 text not null default 'pregnancy' check (mode in ('pregnancy', 'cycle')),
  companion_name       text not null default 'Coco',
  companion_color      text not null default '#51C0B8',
  palette              text not null default 'blush' check (palette in ('blush', 'sage', 'lilac', 'clinical')),
  dark                 boolean not null default false,
  lang                 text not null default 'es' check (lang in ('es', 'en')),
  notifications_on     boolean not null default false,
  onboarding_completed boolean not null default false,
  current_week_override integer,                     -- optional manual override
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "profiles_delete_own" on public.profiles;
create policy "profiles_delete_own" on public.profiles
  for delete using (auth.uid() = id);

-- ---------- AUTO PROFILE ROW ON SIGNUP ----------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id) values (new.id) on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- updated_at touch ------------------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at
  before update on public.profiles
  for each row execute function public.touch_updated_at();

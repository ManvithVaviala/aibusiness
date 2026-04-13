-- ═══════════════════════════════════════════════════════════
-- AI Business OS — Supabase Database Schema (Safe version)
-- Run this in: Supabase → SQL Editor → New Query
-- This version is safe to run multiple times
-- ═══════════════════════════════════════════════════════════

-- ── Profiles ─────────────────────────────────────────────────
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  company text,
  plan text default 'starter',
  avatar_url text,
  created_at timestamptz default now()
);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, new.raw_user_meta_data->>'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── Meetings ──────────────────────────────────────────────────
create table if not exists public.meetings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  client text,
  date text,
  time text,
  duration text,
  platform text default 'Google Meet',
  attendees text[],
  status text default 'upcoming',
  transcript text,
  tasks jsonb,
  follow_up_email text,
  created_at timestamptz default now()
);

-- ── Clients ───────────────────────────────────────────────────
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  name text not null,
  contact text,
  email text,
  industry text,
  score integer default 80,
  risk text default 'Low',
  revenue text,
  last_contact text,
  status text default 'Active',
  meetings integer default 0,
  contracts integer default 0,
  trend integer[],
  engagement integer[],
  created_at timestamptz default now()
);

-- ── Deals ─────────────────────────────────────────────────────
create table if not exists public.deals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  company text,
  value text,
  stage text default 'Lead',
  owner text,
  email text,
  date text,
  created_at timestamptz default now()
);

-- ── Contracts ─────────────────────────────────────────────────
create table if not exists public.contracts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  name text not null,
  client text,
  date text,
  risk integer default 0,
  risk_level text default 'Low',
  size text,
  clauses text[],
  suggestions text[],
  created_at timestamptz default now()
);

-- ── Emails ────────────────────────────────────────────────────
create table if not exists public.emails (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  from_name text,
  from_email text,
  subject text,
  preview text,
  body text,
  time text,
  read boolean default false,
  avatar text,
  label text,
  created_at timestamptz default now()
);

-- ── Tasks ─────────────────────────────────────────────────────
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  due text,
  priority text default 'Medium',
  done boolean default false,
  client text,
  meeting_id uuid references public.meetings(id) on delete set null,
  created_at timestamptz default now()
);

-- ── Enable Row Level Security ─────────────────────────────────
alter table public.profiles  enable row level security;
alter table public.meetings   enable row level security;
alter table public.clients    enable row level security;
alter table public.deals      enable row level security;
alter table public.contracts  enable row level security;
alter table public.emails     enable row level security;
alter table public.tasks      enable row level security;

-- ── Policies (drop first so re-running never errors) ──────────
drop policy if exists "Users can view own profile"   on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;
drop policy if exists "Users manage own meetings"    on public.meetings;
drop policy if exists "Users manage own clients"     on public.clients;
drop policy if exists "Users manage own deals"       on public.deals;
drop policy if exists "Users manage own contracts"   on public.contracts;
drop policy if exists "Users manage own emails"      on public.emails;
drop policy if exists "Users manage own tasks"       on public.tasks;

-- Re-create policies cleanly
create policy "Users can view own profile"   on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users manage own meetings"    on public.meetings   for all using (auth.uid() = user_id);
create policy "Users manage own clients"     on public.clients    for all using (auth.uid() = user_id);
create policy "Users manage own deals"       on public.deals      for all using (auth.uid() = user_id);
create policy "Users manage own contracts"   on public.contracts  for all using (auth.uid() = user_id);
create policy "Users manage own emails"      on public.emails     for all using (auth.uid() = user_id);
create policy "Users manage own tasks"       on public.tasks      for all using (auth.uid() = user_id);

-- ── Done! ─────────────────────────────────────────────────────
select 'Database setup complete!' as status;
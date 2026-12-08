-- Chạy script này trong Supabase -> SQL Editor để tạo bảng lưu Hồ sơ làn da & Nhật ký Theo dõi.
-- Script hỗ trợ chạy lại nhiều lần (idempotent) và bật Row Level Security (RLS) để mỗi khách hàng chỉ xem/sửa dữ liệu của chính mình.

create extension if not exists pgcrypto;

-- 1. Bảng Hồ sơ làn da (Profiles)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  skin_type text not null default 'Chưa xác định',
  allergies text[] not null default '{}',
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles
  for select
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles
  for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- 2. Bảng Nhật ký Theo dõi chăm sóc da (Track Logs)
create table if not exists public.track_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_name text not null,
  day_number integer not null default 1,
  log_date date not null default current_date,
  note text not null,
  feeling text not null check (feeling in ('tot', 'binh-thuong', 'kich-ung')),
  created_at timestamptz not null default now()
);

alter table public.track_logs enable row level security;

drop policy if exists "Users can view own track logs" on public.track_logs;
create policy "Users can view own track logs"
  on public.track_logs
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own track logs" on public.track_logs;
create policy "Users can insert own track logs"
  on public.track_logs
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete own track logs" on public.track_logs;
create policy "Users can delete own track logs"
  on public.track_logs
  for delete
  using (auth.uid() = user_id);

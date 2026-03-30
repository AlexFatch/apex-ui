-- APEX UI Database Schema for Supabase
-- Copy and paste this into the SQL Editor in Supabase dashboard
-- https://app.supabase.com/project/[YOUR_PROJECT_ID]/sql/new

-- Create users table (extends auth.users)
create table if not exists public.users (
  id uuid references auth.users on delete cascade,
  email text unique,
  full_name text,
  company text,
  created_at timestamp default now(),
  primary key (id)
);

-- Create sales_data table
create table if not exists public.sales_data (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users on delete cascade,
  date text,
  product text,
  units integer,
  revenue numeric,
  category text,
  created_at timestamp default now(),
  updated_at timestamp default now()
);

-- Create indexes for performance
create index idx_sales_data_user_id on public.sales_data(user_id);
create index idx_sales_data_date on public.sales_data(date);

-- Enable RLS (Row Level Security)
alter table public.users enable row level security;
alter table public.sales_data enable row level security;

-- Create RLS policies
-- Users can only read/write their own data
create policy "Users can view their own data"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update their own data"
  on public.users for update
  using (auth.uid() = id);

create policy "Users can view their own sales data"
  on public.sales_data for select
  using (auth.uid() = user_id);

create policy "Users can insert their own sales data"
  on public.sales_data for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own sales data"
  on public.sales_data for update
  using (auth.uid() = user_id);

create policy "Users can delete their own sales data"
  on public.sales_data for delete
  using (auth.uid() = user_id);

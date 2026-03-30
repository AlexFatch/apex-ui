-- Add user roles table
create table if not exists public.user_roles (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users on delete cascade,
  role text default 'user' check (role in ('user', 'manager', 'admin')),
  created_at timestamp default now(),
  updated_at timestamp default now(),
  unique(user_id)
);

-- Create scheduled reports table
create table if not exists public.scheduled_reports (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users on delete cascade,
  name text not null,
  frequency text check (frequency in ('daily', 'weekly', 'monthly')),
  recipients text array,
  report_type text,
  filters jsonb,
  enabled boolean default true,
  last_run timestamp,
  next_run timestamp,
  created_at timestamp default now(),
  updated_at timestamp default now()
);

-- Create audit logs table
create table if not exists public.audit_logs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users on delete cascade,
  action text not null,
  resource text,
  details jsonb,
  ip_address text,
  created_at timestamp default now()
);

-- Create RLS policies
alter table public.user_roles enable row level security;
alter table public.scheduled_reports enable row level security;
alter table public.audit_logs enable row level security;

create policy "Users can view their own role"
  on public.user_roles for select
  using (auth.uid() = user_id);

create policy "Admins can manage all roles"
  on public.user_roles for all
  using (
    (select role from public.user_roles where user_id = auth.uid()) = 'admin'
  );

create policy "Users can view their own scheduled reports"
  on public.scheduled_reports for select
  using (auth.uid() = user_id);

create policy "Users can manage their own scheduled reports"
  on public.scheduled_reports for all
  using (auth.uid() = user_id);

create policy "Users can view their own audit logs"
  on public.audit_logs for select
  using (auth.uid() = user_id);

create policy "Admins can view all audit logs"
  on public.audit_logs for select
  using (
    (select role from public.user_roles where user_id = auth.uid()) = 'admin'
  );

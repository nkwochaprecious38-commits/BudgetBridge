-- BudgetBridge schema. All objects are prefixed bb_ so they cannot collide with other apps sharing this Supabase project.
-- (It never touches existing tables, functions or triggers.) Run once in Supabase Dashboard > SQL Editor.
create extension if not exists "pgcrypto";

create table if not exists public.bb_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text, role text,
  plan text not null default 'trial' check (plan in ('trial','starter','growth','scale')),
  ai_credits_used int not null default 0,
  ai_credits_reset_at timestamptz not null default date_trunc('month', now()) + interval '1 month',
  created_at timestamptz not null default now()
);
create table if not exists public.bb_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null check (plan in ('starter','growth','scale')),
  status text not null default 'active',
  stripe_session_id text unique, stripe_customer_id text,
  amount_cents int, created_at timestamptz not null default now()
);
create table if not exists public.bb_budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, fiscal_year int not null, currency text not null default 'USD',
  status text not null default 'draft' check (status in ('draft','active','archived')),
  created_at timestamptz not null default now()
);
create table if not exists public.bb_budget_lines (
  id uuid primary key default gen_random_uuid(),
  budget_id uuid not null references public.bb_budgets(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  category text not null, department text not null default 'General',
  month int not null check (month between 1 and 12),
  amount numeric(14,2) not null default 0
);
create table if not exists public.bb_actuals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  budget_id uuid references public.bb_budgets(id) on delete cascade,
  category text not null, department text not null default 'General',
  month int not null check (month between 1 and 12),
  amount numeric(14,2) not null default 0,
  source text not null default 'manual'
);
create table if not exists public.bb_forecasts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  budget_id uuid not null references public.bb_budgets(id) on delete cascade,
  name text not null, growth_pct numeric not null default 0, cost_change_pct numeric not null default 0,
  result jsonb, created_at timestamptz not null default now()
);
create table if not exists public.bb_uploads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  file_name text not null, storage_path text not null, rows_imported int default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.bb_ai_messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user','assistant')), content text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.bb_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text, read boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.bb_demo_requests (
  id uuid primary key default gen_random_uuid(),
  name text, email text not null, company text, company_size text, interest text, message text,
  kind text not null default 'demo', created_at timestamptz not null default now()
);

-- Row Level Security
alter table public.bb_profiles enable row level security;
alter table public.bb_subscriptions enable row level security;
alter table public.bb_budgets enable row level security;
alter table public.bb_budget_lines enable row level security;
alter table public.bb_actuals enable row level security;
alter table public.bb_forecasts enable row level security;
alter table public.bb_uploads enable row level security;
alter table public.bb_ai_messages enable row level security;
alter table public.bb_notifications enable row level security;
alter table public.bb_demo_requests enable row level security;

create policy "bb profile read" on public.bb_profiles for select using (auth.uid() = id);
create policy "bb subs read" on public.bb_subscriptions for select using (auth.uid() = user_id);
-- subscriptions + plan changes are written ONLY by the verified Stripe webhook (service role).
do $$ declare t text; begin
  foreach t in array array['bb_budgets','bb_budget_lines','bb_actuals','bb_forecasts','bb_uploads','bb_ai_messages','bb_notifications'] loop
    execute format('create policy "%1$s own select" on public.%1$s for select using (auth.uid() = user_id)', t);
    execute format('create policy "%1$s own insert" on public.%1$s for insert with check (auth.uid() = user_id)', t);
    execute format('create policy "%1$s own update" on public.%1$s for update using (auth.uid() = user_id)', t);
    execute format('create policy "%1$s own delete" on public.%1$s for delete using (auth.uid() = user_id)', t);
  end loop; end $$;
create policy "bb anyone can submit a demo request" on public.bb_demo_requests for insert with check (true);

-- Auto-create profile on signup
create or replace function public.bb_handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.bb_profiles (id, email, full_name, company)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'company');
  insert into public.bb_notifications (user_id, title, body)
  values (new.id, 'Welcome to BudgetBridge', 'Create your first budget to get started.');
  return new;
end $$;
drop trigger if exists bb_on_auth_user_created on auth.users;
create trigger bb_on_auth_user_created after insert on auth.users for each row execute function public.bb_handle_new_user();

-- Storage bucket for CSV/Excel uploads, private per user folder
insert into storage.buckets (id, name, public) values ('bb-uploads','bb-uploads',false) on conflict do nothing;
create policy "bb own uploads read" on storage.objects for select using (bucket_id='bb-uploads' and auth.uid()::text = (storage.foldername(name))[1]);
create policy "bb own uploads write" on storage.objects for insert with check (bucket_id='bb-uploads' and auth.uid()::text = (storage.foldername(name))[1]);
create policy "bb own uploads delete" on storage.objects for delete using (bucket_id='bb-uploads' and auth.uid()::text = (storage.foldername(name))[1]);

-- Plan enforcement: budget count limit per plan (server-side, cannot be bypassed from the client)
create or replace function public.bb_enforce_budget_limit() returns trigger language plpgsql security definer set search_path = public as $$
declare lim int; cnt int; p text;
begin
  select plan into p from public.bb_profiles where id = new.user_id;
  lim := case coalesce(p,'trial') when 'starter' then 3 when 'growth' then 10 when 'scale' then 9999 else 1 end;
  select count(*) into cnt from public.bb_budgets where user_id = new.user_id and status <> 'archived';
  if cnt >= lim then raise exception 'Your plan allows % active budget(s). Upgrade to add more.', lim; end if;
  return new;
end $$;
drop trigger if exists bb_budgets_limit on public.bb_budgets;
create trigger bb_budgets_limit before insert on public.bb_budgets for each row execute function public.bb_enforce_budget_limit();

-- Hardening: users may only edit their descriptive profile fields. plan / AI credits are written
-- exclusively by server code (Stripe webhook + AI route) using the service role.
create policy "bb profile update" on public.bb_profiles for update using (auth.uid() = id) with check (auth.uid() = id);
revoke update on public.bb_profiles from authenticated, anon;
grant update (full_name, company, role) on public.bb_profiles to authenticated;

-- Explicit grants (this project does not grant default privileges to API roles). RLS still decides row access.
grant usage on schema public to anon, authenticated, service_role;
grant select on public.bb_profiles, public.bb_subscriptions to authenticated;
grant select, insert, update, delete on public.bb_budgets, public.bb_budget_lines, public.bb_actuals, public.bb_forecasts,
  public.bb_uploads, public.bb_ai_messages, public.bb_notifications to authenticated;
grant insert on public.bb_demo_requests to anon, authenticated;
grant all on public.bb_profiles, public.bb_subscriptions, public.bb_budgets, public.bb_budget_lines, public.bb_actuals, public.bb_forecasts,
  public.bb_uploads, public.bb_ai_messages, public.bb_notifications, public.bb_demo_requests to service_role;

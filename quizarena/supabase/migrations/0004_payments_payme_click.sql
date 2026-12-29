-- ============================================================================
-- QuizFlow — Payme & Click Payment System Migration
-- Safe to run on top of 0000_quizflow_all_migrations.sql
-- ============================================================================

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  provider text not null check (provider in ('payme', 'click')),
  transaction_id text not null unique,            -- our internal order ID (merchant_trans_id / account.order_id)
  provider_transaction_id text,                   -- Payme params.id or Click click_trans_id
  amount_uzs numeric(12,2) not null check (amount_uzs > 0),
  amount_tiyin bigint not null check (amount_tiyin > 0),
  currency text not null default 'UZS',
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'cancelled')),
  plan text not null check (plan in ('pro_monthly', 'pro_quarterly')),
  duration_days integer not null check (duration_days in (30, 90)),
  provider_state integer not null default 0,      -- Payme state: 1 created, 2 performed, -1/-2 cancelled
  provider_time_ms bigint,
  perform_time_ms bigint,
  cancel_time_ms bigint,
  cancel_reason integer,
  created_at timestamptz not null default now(),
  paid_at timestamptz,
  updated_at timestamptz not null default now()
);

create unique index if not exists idx_payments_provider_txn_unique
  on public.payments(provider, provider_transaction_id)
  where provider_transaction_id is not null;

create index if not exists idx_payments_user_id on public.payments(user_id, created_at desc);
create index if not exists idx_payments_status on public.payments(status);

drop trigger if exists trg_payments_updated_at on public.payments;
create trigger trg_payments_updated_at
  before update on public.payments
  for each row execute function public.set_updated_at();

alter table public.payments enable row level security;

drop policy if exists "payments_select_own_or_admin" on public.payments;
create policy "payments_select_own_or_admin"
  on public.payments for select
  using (auth.uid() = user_id or public.is_admin());

-- Writes to public.payments are strictly server-only via service_role.

-- Add explicit started_at / expires_at aliases on subscriptions (non-breaking)
alter table public.subscriptions
  add column if not exists started_at timestamptz,
  add column if not exists expires_at timestamptz;

-- Atomic server-only helper to activate or renew a Pro subscription
create or replace function public.activate_pro_subscription(
  p_user_id uuid,
  p_duration_days integer,
  p_provider text
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_now timestamptz := now();
  v_existing_end timestamptz;
  v_start timestamptz;
  v_end timestamptz;
begin
  select coalesce(expires_at, current_period_end)
    into v_existing_end
    from public.subscriptions
   where user_id = p_user_id
   for update;

  if v_existing_end is not null and v_existing_end > v_now then
    v_start := v_now;
    v_end := v_existing_end + make_interval(days => p_duration_days);
  else
    v_start := v_now;
    v_end := v_now + make_interval(days => p_duration_days);
  end if;

  insert into public.subscriptions (
    user_id, plan, status, provider, billing_interval,
    current_period_start, current_period_end, started_at, expires_at,
    cancel_at_period_end
  )
  values (
    p_user_id,
    'pro',
    'active',
    p_provider,
    case when p_duration_days >= 90 then 'yearly'::public.billing_interval else 'monthly'::public.billing_interval end,
    v_start, v_end, v_start, v_end,
    false
  )
  on conflict (user_id) do update set
    plan = 'pro',
    status = 'active',
    provider = excluded.provider,
    current_period_start = v_start,
    current_period_end = v_end,
    started_at = v_start,
    expires_at = v_end,
    cancel_at_period_end = false,
    updated_at = now();
end;
$$;

revoke all on function public.activate_pro_subscription(uuid, integer, text) from public;
grant execute on function public.activate_pro_subscription(uuid, integer, text) to service_role;

-- Optional helper to expire overdue Pro subscriptions in bulk (can be scheduled via pg_cron)
create or replace function public.expire_overdue_subscriptions()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
begin
  update public.subscriptions
     set plan = 'standard',
         status = 'expired',
         updated_at = now()
   where plan = 'pro'
     and status in ('active', 'trialing')
     and coalesce(expires_at, current_period_end) < now();
  get diagnostics v_count = row_count;
  return v_count;
end;
$$;

revoke all on function public.expire_overdue_subscriptions() from public;
grant execute on function public.expire_overdue_subscriptions() to service_role;

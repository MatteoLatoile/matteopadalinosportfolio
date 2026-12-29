-- Execute in a dedicated Supabase project (SQL Editor).
create table if not exists public.partner_profiles (
  user_id uuid primary key references auth.users(id) on delete restrict,
  name text not null check (char_length(name) between 2 and 100),
  email text not null,
  activity text not null check (char_length(activity) between 5 and 1200),
  code text not null unique default substring(replace(gen_random_uuid()::text,'-',''),1,16),
  status text not null default 'pending' check (status in ('pending','active','declined','suspended')),
  created_at timestamptz not null default now()
);
create table if not exists public.partner_leads (
  id uuid primary key default gen_random_uuid(),
  partner_id uuid not null references public.partner_profiles(user_id) on delete restrict,
  reference text not null unique default ('MP-' || upper(substring(replace(gen_random_uuid()::text,'-',''),1,12))),
  status text not null default 'new' check (status in ('new','qualified','proposal','won','lost')),
  label text not null default '' check (char_length(label)<=160),
  created_at timestamptz not null default now()
);
create table if not exists public.partner_payments (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.partner_leads(id) on delete restrict,
  receipt text not null unique check (char_length(receipt) between 2 and 100),
  amount_cents integer not null check (amount_cents between 1 and 100000000),
  currency text not null check (currency in ('EUR','SAR','USD')),
  commission_cents integer generated always as ((amount_cents * 15 + 50) / 100) stored,
  status text not null default 'due' check (status in ('due','paid','void')),
  created_at timestamptz not null default now(),
  paid_at timestamptz,
  check ((status='paid') = (paid_at is not null))
);
create index if not exists partner_leads_partner_idx on public.partner_leads(partner_id,created_at desc);
create index if not exists partner_payments_lead_idx on public.partner_payments(lead_id);
alter table public.partner_profiles enable row level security;
alter table public.partner_leads enable row level security;
alter table public.partner_payments enable row level security;
revoke all on public.partner_profiles,public.partner_leads,public.partner_payments from anon,authenticated;
grant select,insert,update on public.partner_profiles,public.partner_leads,public.partner_payments to service_role;
-- Public referral requests go through the server only. Locks are per partner,
-- then the exact browser request ID is checked again for idempotency.
create or replace function public.record_partner_lead(p_code text,p_id uuid)
returns text language plpgsql security invoker set search_path=public as $$
declare v_partner uuid; v_reference text;
begin
  select user_id into v_partner from public.partner_profiles where code=p_code and status='active' for update;
  if v_partner is null then return null; end if;
  select reference into v_reference from public.partner_leads where id=p_id and partner_id=v_partner;
  if v_reference is not null then return v_reference; end if;
  if (select count(*) from public.partner_leads where partner_id=v_partner and created_at>now()-interval '10 minutes')>=30 then return null; end if;
  insert into public.partner_leads(id,partner_id) values(p_id,v_partner) on conflict(id) do nothing returning reference into v_reference;
  return v_reference;
end;
$$;
revoke all on function public.record_partner_lead(text,uuid) from public,anon,authenticated;
grant execute on function public.record_partner_lead(text,uuid) to service_role;

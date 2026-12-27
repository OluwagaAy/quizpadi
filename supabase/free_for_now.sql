-- 27 Dec 2026: hosting is free and unlimited until the admin stops it (Admin page > Free for everyone). Replaces january_offer.sql's dates.
--   qz_settings.free_ended_at empty = free now. When it has a date, free hosting ended then.
--   Joined before it ended: 2,000 naira a month, kept while they keep paying (30 days to start or renew). Joined later: 15,000.
create table if not exists public.qz_settings (key text primary key, val text, updated_at timestamptz not null default now());
alter table public.qz_settings enable row level security;
revoke all on public.qz_settings from anon, authenticated;
insert into public.qz_settings(key, val) values ('free_ended_at', null) on conflict do nothing;
create or replace function public.qz_price_at(p_now timestamptz, p_created timestamptz, p_paid timestamptz) returns jsonb
language sql stable security definer set search_path to 'public' as $$
  with d as (select (select val::timestamptz from public.qz_settings where key = 'free_ended_at') z),
  f as (select z, z is null free, z is null or (p_created is not null and p_created < z and p_now < greatest(coalesce(p_paid, z), z) + interval '30 days') founder from d)
  select jsonb_build_object('free', free, 'founder', founder, 'amount', case when founder then 2000 else 15000 end, 'regular', 15000, 'days', 30,
    'yearly', case when founder then null else 150000 end, 'yearly_regular', 150000, 'yearly_days', 365,
    'deal', false, 'offer', null, 'usd', null, 'usd_yearly', null,
    'trial_sessions', case when free then 1000000 else 2 end, 'trial_players', 30) from f $$;
revoke all on function public.qz_price_at(timestamptz,timestamptz,timestamptz) from public, anon, authenticated;
create or replace function public.qz_price() returns jsonb language sql stable security definer set search_path to 'public' as $$ select public.qz_price_at(now(), null, null) $$;
create or replace function public.qz_admin_free(p_on boolean) returns jsonb language plpgsql security definer set search_path to 'public' as $$
begin
  if not public.qz_is_admin() then raise exception 'Admins only.'; end if;
  update public.qz_settings set val = case when p_on then null else now()::text end, updated_at = now() where key = 'free_ended_at';
  return public.qz_price();
end $$;
revoke all on function public.qz_admin_free(boolean) from public, anon;
grant execute on function public.qz_admin_free(boolean) to authenticated;

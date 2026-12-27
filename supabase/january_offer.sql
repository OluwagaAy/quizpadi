-- REPLACED by free_for_now.sql (27 Dec 2026): run that file after this one.
-- January 2027 offer. One rule for the site, the trial limit and the checkout.
--   January 2027: 20 free quizzes or exams (runs, not saved quizzes). Any other time: 2.
--   Joined before 1 Feb 2027: 2,000 naira a month, kept while they keep paying (30 days' grace after a plan ends).
--   Joined later: 15,000 a month or 150,000 a year.
create or replace function public.qz_price_at(p_now timestamptz, p_created timestamptz, p_paid timestamptz) returns jsonb
language sql immutable set search_path to 'public' as $$
  with d as (select '2027-01-01 00:00:00+01'::timestamptz a, '2027-02-01 00:00:00+01'::timestamptz z),
  f as (select d.*, p_now < z or (p_created is not null and p_created < z and p_now < greatest(coalesce(p_paid, z), z) + interval '30 days') founder from d)
  select jsonb_build_object(
    'founder', founder, 'offer', case when p_now < a then 'soon' when p_now < z then 'open' end,
    'amount', case when founder then 2000 else 15000 end, 'regular', 15000, 'days', 30,
    'yearly', case when founder then null else 150000 end, 'yearly_regular', 150000, 'yearly_days', 365,
    'deal', false, 'usd', null, 'usd_yearly', null,
    'trial_sessions', case when p_now >= a and p_now < z then 20 else 2 end, 'trial_players', 30) from f $$;
create or replace function public.qz_price() returns jsonb language sql stable set search_path to 'public' as $$ select public.qz_price_at(now(), null, null) $$;
create or replace function public.qz_price_for(e text) returns jsonb language sql stable security definer set search_path to 'public' as $$
  select public.qz_price_at(now(), (select created_at from public.qz_trainers where email = e), (select paid_until from public.qz_trainers where email = e)) $$;
revoke all on function public.qz_price_at(timestamptz,timestamptz,timestamptz), public.qz_price_for(text) from public, anon, authenticated;
grant execute on function public.qz_price_at(timestamptz,timestamptz,timestamptz) to anon, authenticated, service_role;
grant execute on function public.qz_price_for(text) to service_role;
-- each trainer sees their own price; a second account on one device gets no free runs, in January too
do $$ declare s text; begin
  s := pg_get_functiondef('public.qz_trainer_state(text)'::regprocedure);
  if position('pr jsonb := public.qz_price();' in s) > 0 then execute replace(s, 'pr jsonb := public.qz_price();', 'pr jsonb := public.qz_price_for(e);'); end if;
  s := pg_get_functiondef('public.qz_trainer_signup(text,text)'::regprocedure);
  if position('else (public.qz_price()->>''trial_sessions'')::int end' in s) > 0 then execute replace(s, 'else (public.qz_price()->>''trial_sessions'')::int end', 'else 20 end'); end if;
end $$;

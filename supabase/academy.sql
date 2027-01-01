-- QuizPadi Academy (draft, NOT applied to the live project yet).
-- Adds course progress, level-test attempts and trainer grants.
-- The paid final exam and certificate reuse the star-level machinery
-- (qz_packs ladder + qz_exam_start/qz_exam_submit + qz_cards), so no new
-- payment code is needed: the Foundation exam is a qz_packs row with
-- ladder = 'academy-cyber', level = 1, attempts = 2, pass_pct = 70.
-- Only new tables are created here; no existing table is altered.
-- Apply after supabase/trainer_view.sql: trainers see and help only their own learners.

create table if not exists public.qz_academy_progress (
  email        text not null,
  course_id    text not null,
  lessons      jsonb not null default '{}'::jsonb,   -- {"1-0":true,...}
  checks       jsonb not null default '{}'::jsonb,   -- {"1":{"s":7,"t":10,"ok":true},...}
  test_used    int  not null default 0,
  test_extra   int  not null default 0,
  test_best    int,
  test_passed  boolean not null default false,
  updated_at   timestamptz not null default now(),
  primary key (email, course_id)
);
alter table public.qz_academy_progress enable row level security;
drop policy if exists qa_own_read on public.qz_academy_progress;
create policy qa_own_read on public.qz_academy_progress for select
  using (email = public.qz_me() or public.qz_is_admin());

-- Writes go through the functions below only.
create or replace function public.qa_progress(c text)
returns public.qz_academy_progress language plpgsql security definer set search_path = public as $$
declare r public.qz_academy_progress;
begin
  if coalesce(public.qz_me(), '') = '' then raise exception 'SIGN_IN'; end if;
  insert into qz_academy_progress(email, course_id) values (public.qz_me(), c)
    on conflict do nothing;
  select * into r from qz_academy_progress where email = public.qz_me() and course_id = c;
  return r;
end $$;

create or replace function public.qa_lesson_done(c text, lesson text)
returns void language plpgsql security definer set search_path = public as $$
declare r public.qz_academy_progress;
begin
  if lesson !~ '^[0-9]{1,2}-[0-9]$' then raise exception 'BAD_LESSON'; end if;
  r := public.qa_progress(c);
  if r.lessons ? lesson then return; end if;
  update qz_academy_progress
     set lessons = lessons || jsonb_build_object(lesson, true), updated_at = now()
   where email = public.qz_me() and course_id = c;
  perform public.qa_point(c, 'L:' || lesson);
end $$;

-- Saves a module quick check. Pass mark: at least half right.
-- A module opens only when the module before it has a passed check,
-- and a pass, once earned, stays.
drop function if exists public.qa_check_score(text,int,int);
create or replace function public.qa_check_score(c text, module int, score int, total int, pass_pct int default 50)
returns boolean language plpgsql security definer set search_path = public as $$
declare r public.qz_academy_progress; prev jsonb; ok boolean; was boolean; best int;
begin
  if total < 1 or score < 0 or score > total then raise exception 'BAD_SCORE'; end if;
  r := public.qa_progress(c);
  if module > 1 and coalesce((r.checks -> (module - 1)::text ->> 'ok')::boolean, false) = false then
    raise exception 'MODULE_LOCKED';
  end if;
  prev := r.checks -> module::text;
  was := coalesce((prev ->> 'ok')::boolean, false);
  ok := was or score * 100 >= total * pass_pct;
  best := greatest(score, case when was then coalesce((prev ->> 's')::int, 0) else 0 end);
  update qz_academy_progress
     set checks = checks || jsonb_build_object(module::text, jsonb_build_object('s', best, 't', total, 'ok', ok)),
         updated_at = now()
   where email = public.qz_me() and course_id = c;
  -- A pass on this try counts toward today's challenge, once per module a day.
  if score * 100 >= total * pass_pct then perform public.qa_point(c, 'C:' || module); end if;
  return ok;
end $$;

-- Starts a level-test attempt; refuses when attempts are used up.
create or replace function public.qa_test_start(c text, max_tries int default 3)
returns int language plpgsql security definer set search_path = public as $$
declare r public.qz_academy_progress;
begin
  r := public.qa_progress(c);
  if r.test_passed then raise exception 'ALREADY_PASSED'; end if;
  if r.test_used >= max_tries + r.test_extra then raise exception 'NO_ATTEMPTS'; end if;
  update qz_academy_progress set test_used = test_used + 1, updated_at = now()
   where email = public.qz_me() and course_id = c;
  return max_tries + r.test_extra - r.test_used - 1;
end $$;

-- TODO before go-live: grade on the server from a quiz in qz_questions
-- instead of trusting the browser's percentage.
create or replace function public.qa_test_finish(c text, pct int, pass_pct int default 70)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  update qz_academy_progress
     set test_best = greatest(coalesce(test_best, 0), pct),
         test_passed = test_passed or pct >= pass_pct,
         updated_at = now()
   where email = public.qz_me() and course_id = c;
  return pct >= pass_pct;
end $$;

-- True for an admin, or for a trainer linked to this learner in the
-- trainer view (needs supabase/trainer_view.sql applied first).
create or replace function public.qa_can_manage(student text)
returns boolean language sql stable security definer set search_path = public as $$
  select public.qz_is_admin() or exists (
    select 1 from qz_trainer_learners
     where trainer_email = public.qz_me() and learner_email = lower(student)) $$;

-- Trainer gives a student one more level-test attempt.
create or replace function public.qa_grant_attempt(student text, c text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.qa_can_manage(student) then raise exception 'NOT_ALLOWED'; end if;
  insert into qz_academy_progress(email, course_id, test_extra) values (lower(student), c, 1)
    on conflict (email, course_id) do update set test_extra = qz_academy_progress.test_extra + 1, updated_at = now();
end $$;

-- Trainer list of students on a course.
create or replace function public.qa_students(c text)
returns setof public.qz_academy_progress language sql stable security definer set search_path = public as $$
  select * from qz_academy_progress
   where course_id = c and (public.qz_is_admin() or public.qa_can_manage(email))
   order by updated_at desc $$;

grant execute on function public.qa_progress(text), public.qa_lesson_done(text,text), public.qa_check_score(text,int,int,int,int),
  public.qa_test_start(text,int), public.qa_test_finish(text,int,int), public.qa_grant_attempt(text,text), public.qa_students(text),
  public.qa_can_manage(text)
  to authenticated;

-- Free exam access. Coach AY's rule (16 Dec 2026): only students who attended
-- the December 2026 class to the end get the final exam free; everyone else
-- pays on QuizPadi. An admin adds emails after the last class; those learners
-- skip the exam payment and get the same 2 attempts a payment gives.
create table if not exists public.qz_academy_free (
  email      text not null,
  course_id  text not null,
  reason     text not null default 'Finished the December 2026 class',
  added_at   timestamptz not null default now(),
  primary key (email, course_id)
);
alter table public.qz_academy_free enable row level security;
drop policy if exists qa_free_read on public.qz_academy_free;
create policy qa_free_read on public.qz_academy_free for select
  using (email = public.qz_me() or public.qz_is_admin());

create or replace function public.qa_add_free(emails text[], c text, why text default 'Finished the December 2026 class')
returns int language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if not public.qz_is_admin() then raise exception 'NOT_ALLOWED'; end if;
  insert into qz_academy_free(email, course_id, reason)
    select distinct lower(trim(e)), c, why from unnest(emails) e where trim(e) <> ''
    on conflict do nothing;
  get diagnostics n = row_count;
  -- Unlock the exam pack itself, with the same 2 attempts a payment gives,
  -- so the exam page on practice.html opens without asking for payment.
  insert into qz_pack_access(email, pack_id, until, source, attempts_left)
    select distinct lower(trim(e)), p.id, now() + make_interval(days => coalesce(p.access_days, 90)), 'free-class', coalesce(p.attempts, 2)
      from unnest(emails) e, qz_packs p
     where trim(e) <> '' and p.slug = 'academy-' || c
    on conflict (email, pack_id) do nothing;
  return n;
end $$;

create or replace function public.qa_is_free(c text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from qz_academy_free where email = public.qz_me() and course_id = c) $$;

-- Admin: the free list, with whether each learner has used an exam attempt.
create or replace function public.qa_free_list(c text)
returns table(email text, reason text, added_at timestamptz, tries_left int, signed_up boolean)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.qz_is_admin() then raise exception 'NOT_ALLOWED'; end if;
  return query
    select f.email, f.reason, f.added_at, a.attempts_left,
           exists (select 1 from qz_academy_progress pr where pr.email = f.email and pr.course_id = c)
      from qz_academy_free f
      left join qz_packs p on p.slug = 'academy-' || c
      left join qz_pack_access a on a.email = f.email and a.pack_id = p.id and a.source = 'free-class'
     where f.course_id = c
     order by f.email;
end $$;

-- Admin: take someone off the free list (for example, added by mistake).
-- Their free unlock goes too, unless they already used an exam attempt,
-- in which case it stays so nobody loses an exam they started.
create or replace function public.qa_remove_free(e text, c text)
returns text language plpgsql security definer set search_path = public as $$
declare full_tries int; left_tries int; pid uuid;
begin
  if not public.qz_is_admin() then raise exception 'NOT_ALLOWED'; end if;
  delete from qz_academy_free where email = lower(trim(e)) and course_id = c;
  if not found then return 'NOT_ON_LIST'; end if;
  select id, coalesce(attempts, 2) into pid, full_tries from qz_packs where slug = 'academy-' || c;
  select attempts_left into left_tries from qz_pack_access
   where email = lower(trim(e)) and pack_id = pid and source = 'free-class';
  if left_tries is null then return 'REMOVED'; end if;
  if left_tries >= full_tries then
    delete from qz_pack_access where email = lower(trim(e)) and pack_id = pid and source = 'free-class';
    return 'REMOVED';
  end if;
  return 'REMOVED_KEPT_STARTED_EXAM';
end $$;

grant execute on function public.qa_add_free(text[],text,text), public.qa_is_free(text),
  public.qa_free_list(text), public.qa_remove_free(text,text) to authenticated;

-- Exam pack: already inserted (15 Dec 2026, unpublished, admin-only) as
-- qz_packs slug 'academy-cyber-foundation', N4,500, 2 attempts, 70% pass,
-- with its own 30-question exam bank. Publish it at go-live:
-- update qz_packs set published = true where slug = 'academy-cyber-foundation';

-- ---------- Daily challenge, streak and weekly leaderboard ----------
-- Each day (Lagos time) a learner meets the daily goal by doing 3 things:
-- reading a lesson for the first time, or passing a module quick check
-- (each module counts once a day, so passed checks can be retaken as review).
-- Goals met on days in a row make a streak. Every 7 days of streak earns
-- 1 free level-test attempt while the level test is not yet passed.
-- It never gives a paid final-exam attempt.
alter table public.qz_academy_progress
  add column if not exists board_name   text,
  add column if not exists board_hide   boolean not null default false,
  add column if not exists streak       int  not null default 0,
  add column if not exists streak_best  int  not null default 0,
  add column if not exists goal_day     date,
  add column if not exists reward_tries int  not null default 0;

create table if not exists public.qz_academy_days (
  email     text not null,
  course_id text not null,
  day       date not null,                          -- Lagos date
  pts       int  not null default 0,
  keys      jsonb not null default '{}'::jsonb,     -- what already counted today
  primary key (email, course_id, day)
);
alter table public.qz_academy_days enable row level security;
drop policy if exists qa_days_read on public.qz_academy_days;
create policy qa_days_read on public.qz_academy_days for select
  using (email = public.qz_me() or public.qz_is_admin());

create or replace function public.qa_today()
returns date language sql stable as $$ select (now() at time zone 'Africa/Lagos')::date $$;

-- Internal: adds 1 point for today unless this thing already counted today.
create or replace function public.qa_point(c text, k text)
returns void language plpgsql security definer set search_path = public as $$
declare d date := public.qa_today(); n int; r public.qz_academy_progress; s int; reward int;
begin
  insert into qz_academy_days(email, course_id, day) values (public.qz_me(), c, d) on conflict do nothing;
  update qz_academy_days set pts = pts + 1, keys = keys || jsonb_build_object(k, true)
   where email = public.qz_me() and course_id = c and day = d and not keys ? k
   returning pts into n;
  if n is distinct from 3 then return; end if;          -- goal is 3 a day
  select * into r from qz_academy_progress where email = public.qz_me() and course_id = c for update;
  if r.goal_day = d then return; end if;
  s := case when r.goal_day = d - 1 then r.streak + 1 else 1 end;
  reward := case when s % 7 = 0 and not r.test_passed then 1 else 0 end;
  update qz_academy_progress
     set streak = s, streak_best = greatest(streak_best, s), goal_day = d,
         test_extra = test_extra + reward, reward_tries = reward_tries + reward, updated_at = now()
   where email = public.qz_me() and course_id = c;
end $$;
revoke execute on function public.qa_point(text, text) from public, anon, authenticated;

-- Today's challenge for the signed-in learner. A streak shows as 0 once a day is missed.
create or replace function public.qa_challenge(c text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare r public.qz_academy_progress; t public.qz_academy_days; d date := public.qa_today();
begin
  r := public.qa_progress(c);
  select * into t from qz_academy_days where email = public.qz_me() and course_id = c and day = d;
  return jsonb_build_object(
    'day', d, 'goal', 3, 'pts', coalesce(t.pts, 0), 'keys', coalesce(t.keys, '{}'::jsonb),
    'streak', case when r.goal_day >= d - 1 then r.streak else 0 end,
    'best', r.streak_best, 'goal_day', r.goal_day, 'rewards', r.reward_tries,
    'test_extra', r.test_extra, 'board_name', r.board_name, 'board_hide', r.board_hide);
end $$;

-- The name shown on the leaderboard (first name and last initial by default), or hide it.
create or replace function public.qa_set_name(c text, name text, hide boolean default false)
returns void language plpgsql security definer set search_path = public as $$
declare v text := rtrim(left(regexp_replace(trim(coalesce(name, '')), '\s+', ' ', 'g'), 24));
begin
  perform public.qa_progress(c);
  update qz_academy_progress set board_name = nullif(v, ''), board_hide = coalesce(hide, false), updated_at = now()
   where email = public.qz_me() and course_id = c;
end $$;

-- This week's top 10 (weeks start Monday, Lagos time), plus the learner's own row.
-- Anyone can see it, signed in or not (Ayomide's choice, 16 Dec 2026).
-- Never returns emails. Learners who chose to hide are left out.
create or replace function public.qa_leaderboard(c text)
returns table(rank int, name text, pts int, streak int, me boolean)
language plpgsql stable security definer set search_path = public as $$
declare d date := public.qa_today();
begin
  return query
  with w as (
    select x.email, sum(x.pts)::int pts from qz_academy_days x
     where x.course_id = c and x.day >= date_trunc('week', d)::date and x.pts > 0
     group by x.email),
  j as (
    select w.email, w.pts, p.board_name, p.board_hide,
           case when p.goal_day >= d - 1 then p.streak else 0 end s
      from w join qz_academy_progress p on p.email = w.email and p.course_id = c
     where not p.board_hide or w.email = public.qz_me()),
  k as (select j.*, rank() over (order by j.pts desc, j.s desc)::int rk from j)
  select k.rk, coalesce(nullif(k.board_name, ''), 'Learner'), k.pts, k.s, k.email = public.qz_me()
    from k where k.rk <= 10 or k.email = public.qz_me()
   order by k.rk, k.board_name limit 11;
end $$;

-- Everyone on the course and how far they are: who is going through it and who
-- has finished. Anyone can see it. Names only, never emails; hidden learners are left out.
create or replace function public.qa_class_board(c text)
returns table(name text, checks_passed int, lessons int, test_passed boolean, active_week boolean, me boolean)
language sql stable security definer set search_path = public as $$
  select coalesce(nullif(p.board_name, ''), 'Learner'),
         (select count(*) from jsonb_each(p.checks) e where (e.value ->> 'ok')::boolean)::int,
         (select count(*) from jsonb_object_keys(p.lessons))::int,
         p.test_passed,
         exists (select 1 from qz_academy_days x where x.email = p.email and x.course_id = c
                  and x.day >= public.qa_today() - 6 and x.pts > 0),
         p.email = coalesce(public.qz_me(), '')
    from qz_academy_progress p
   where p.course_id = c and (not p.board_hide or p.email = coalesce(public.qz_me(), ''))
     and (p.lessons <> '{}'::jsonb or p.checks <> '{}'::jsonb)
   order by p.test_passed desc, 2 desc, 3 desc, p.updated_at desc
   limit 100 $$;

grant execute on function public.qa_challenge(text), public.qa_set_name(text,text,boolean) to authenticated;
grant execute on function public.qa_leaderboard(text), public.qa_class_board(text) to anon, authenticated;

-- Certificate of participation (Coach AY, 1 Jan 2027: students on the free
-- list get a participation certificate as well as the free final exam).
-- An admin issues them; each learner types the name to print once; anyone can
-- check the code on v.html, the same page that checks exam certificates.
create table if not exists public.qz_academy_participation (
  id         text primary key,
  email      text not null,
  course_id  text not null,
  programme  text not null,
  held_on    date not null,
  name       text,
  issued_at  timestamptz not null default now(),
  unique (email, course_id)
);
alter table public.qz_academy_participation enable row level security;
drop policy if exists qa_part_read on public.qz_academy_participation;
create policy qa_part_read on public.qz_academy_participation for select
  using (email = public.qz_me() or public.qz_is_admin());

create or replace function public.qa_new_pcode()
returns text language plpgsql volatile security definer set search_path = public as $$
declare k text;
begin
  loop
    k := public.qz_card_code();
    exit when not exists (select 1 from qz_cards where id = k)
          and not exists (select 1 from qz_academy_participation where id = k);
  end loop;
  return k;
end $$;

create or replace function public.qa_issue_participation(emails text[], c text,
  programme text default 'December 2026 Cybersecurity Mentorship Class', held date default '2026-12-22')
returns int language plpgsql security definer set search_path = public as $$
declare e text; n int := 0;
begin
  if not public.qz_is_admin() then raise exception 'NOT_ALLOWED'; end if;
  for e in select distinct lower(trim(x)) from unnest(emails) x where trim(x) like '%@%' loop
    if not exists (select 1 from qz_academy_participation p where p.email = e and p.course_id = c) then
      insert into qz_academy_participation(id, email, course_id, programme, held_on)
        values (public.qa_new_pcode(), e, c, programme, held);
      n := n + 1;
    end if;
  end loop;
  return n;
end $$;

create or replace function public.qa_my_participation(c text)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', id, 'name', name, 'programme', programme, 'held_on', held_on, 'issued_at', issued_at)
    from qz_academy_participation where email = public.qz_me() and course_id = c and public.qz_me() <> '' $$;

-- The learner sets the printed name once; after that only an admin can change it.
create or replace function public.qa_set_participation_name(c text, nm text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v text := btrim(regexp_replace(coalesce(nm, ''), '\s+', ' ', 'g'));
begin
  if public.qz_me() = '' then raise exception 'SIGN_IN'; end if;
  if length(v) < 3 or length(v) > 60 then raise exception 'BAD_NAME'; end if;
  update qz_academy_participation set name = v
   where email = public.qz_me() and course_id = c and name is null;
  if not found then
    if exists (select 1 from qz_academy_participation where email = public.qz_me() and course_id = c)
      then raise exception 'NAME_LOCKED'; else raise exception 'NOT_ISSUED'; end if;
  end if;
  return public.qa_my_participation(c);
end $$;

create or replace function public.qa_fix_participation_name(e text, c text, nm text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.qz_is_admin() then raise exception 'NOT_ALLOWED'; end if;
  update qz_academy_participation set name = nullif(btrim(regexp_replace(coalesce(nm, ''), '\s+', ' ', 'g')), '')
   where email = lower(trim(e)) and course_id = c;
end $$;

create or replace function public.qa_participation_list(c text)
returns table(email text, id text, name text, issued_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.qz_is_admin() then raise exception 'NOT_ALLOWED'; end if;
  return query select p.email, p.id, p.name, p.issued_at from qz_academy_participation p where p.course_id = c order by p.email;
end $$;

create or replace function public.qa_revoke_participation(e text, c text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if not public.qz_is_admin() then raise exception 'NOT_ALLOWED'; end if;
  delete from qz_academy_participation where email = lower(trim(e)) and course_id = c;
  return found;
end $$;

-- Public check by code (no email shown in full, nothing before the name is set).
create or replace function public.qa_participation_get(p_id text)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', id, 'name', name, 'programme', programme, 'held_on', held_on, 'issued_at', issued_at,
    'email', regexp_replace(email, '^(.).*(@.*)$', '\1•••\2'))
    from qz_academy_participation where id = upper(trim(p_id)) and name is not null $$;

revoke all on function public.qa_new_pcode() from public, anon, authenticated;
grant execute on function public.qa_issue_participation(text[],text,text,date), public.qa_my_participation(text),
  public.qa_set_participation_name(text,text), public.qa_fix_participation_name(text,text,text),
  public.qa_participation_list(text), public.qa_revoke_participation(text,text) to authenticated;
grant execute on function public.qa_participation_get(text) to anon, authenticated;

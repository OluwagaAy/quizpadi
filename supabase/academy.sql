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
begin
  perform public.qa_progress(c);
  update qz_academy_progress
     set lessons = lessons || jsonb_build_object(lesson, true), updated_at = now()
   where email = public.qz_me() and course_id = c;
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

-- Free exam access (for example, everyone in Coach AY's December 2026 class).
-- An admin adds emails; those learners skip the exam payment and get the
-- same 2 attempts a payment gives.
create table if not exists public.qz_academy_free (
  email      text not null,
  course_id  text not null,
  reason     text not null default 'December 2026 class',
  added_at   timestamptz not null default now(),
  primary key (email, course_id)
);
alter table public.qz_academy_free enable row level security;
drop policy if exists qa_free_read on public.qz_academy_free;
create policy qa_free_read on public.qz_academy_free for select
  using (email = public.qz_me() or public.qz_is_admin());

create or replace function public.qa_add_free(emails text[], c text, why text default 'December 2026 class')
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

grant execute on function public.qa_add_free(text[],text,text), public.qa_is_free(text) to authenticated;

-- Exam pack: already inserted (15 Dec 2026, unpublished, admin-only) as
-- qz_packs slug 'academy-cyber-foundation', N4,500, 2 attempts, 70% pass,
-- with its own 30-question exam bank. Publish it at go-live:
-- update qz_packs set published = true where slug = 'academy-cyber-foundation';

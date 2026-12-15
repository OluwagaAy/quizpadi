-- QuizPadi Academy (draft, NOT applied to the live project yet).
-- Adds course progress, level-test attempts and trainer grants.
-- The paid final exam and certificate reuse the star-level machinery
-- (qz_packs ladder + qz_exam_start/qz_exam_submit + qz_cards), so no new
-- payment code is needed: the Foundation exam is a qz_packs row with
-- ladder = 'academy-cyber', level = 1, attempts = 2, pass_pct = 70.
-- Only new tables are created here; no existing table is altered.

create table if not exists public.qz_academy_progress (
  email        text not null,
  course_id    text not null,
  lessons      jsonb not null default '{}'::jsonb,   -- {"1-0":true,...}
  checks       jsonb not null default '{}'::jsonb,   -- {"1":3,...}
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
  if public.qz_me() is null then raise exception 'SIGN_IN'; end if;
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

create or replace function public.qa_check_score(c text, module int, score int)
returns void language plpgsql security definer set search_path = public as $$
begin
  perform public.qa_progress(c);
  update qz_academy_progress
     set checks = checks || jsonb_build_object(module::text, greatest(0, least(score, 3))), updated_at = now()
   where email = public.qz_me() and course_id = c;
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

-- Trainer gives a student one more level-test attempt.
create or replace function public.qa_grant_attempt(student text, c text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.qz_is_admin() then raise exception 'NOT_ALLOWED'; end if;
  insert into qz_academy_progress(email, course_id, test_extra) values (lower(student), c, 1)
    on conflict (email, course_id) do update set test_extra = qz_academy_progress.test_extra + 1, updated_at = now();
end $$;

-- Trainer list of students on a course.
create or replace function public.qa_students(c text)
returns setof public.qz_academy_progress language sql stable security definer set search_path = public as $$
  select * from qz_academy_progress where course_id = c and public.qz_is_admin() order by updated_at desc $$;

grant execute on function public.qa_progress(text), public.qa_lesson_done(text,text), public.qa_check_score(text,int,int),
  public.qa_test_start(text,int), public.qa_test_finish(text,int,int), public.qa_grant_attempt(text,text), public.qa_students(text)
  to authenticated;

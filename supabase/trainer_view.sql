-- QuizPadi trainer view: a trainer sees the practice progress of the learners linked to them, and nobody else's.
-- Learners link themselves with the trainer's invite link (practice?t=CODE), or the admin adds them by email.
-- A trainer only sees what a learner did on or after the day they were linked.
-- Safe to run more than once.

create table if not exists public.qz_trainer_codes (
  code text primary key check (code ~ '^[a-z0-9]{6,12}$'),
  trainer_email text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.qz_trainer_learners (
  trainer_email text not null,
  learner_email text not null,
  how text not null default 'invite' check (how in ('invite','admin')),
  linked_at timestamptz not null default now(),
  primary key (trainer_email, learner_email),
  check (trainer_email <> learner_email)
);
create index if not exists qz_trainer_learners_learner on public.qz_trainer_learners(learner_email);

-- Row-level access: a link row is visible only to its trainer, its learner and the admin.
-- Nobody writes these tables directly; every change goes through the functions below.
alter table public.qz_trainer_codes enable row level security;
alter table public.qz_trainer_learners enable row level security;
revoke all on public.qz_trainer_codes, public.qz_trainer_learners from anon, authenticated;
grant select on public.qz_trainer_codes, public.qz_trainer_learners to authenticated;
drop policy if exists qz_tc_read on public.qz_trainer_codes;
create policy qz_tc_read on public.qz_trainer_codes for select to authenticated
  using (trainer_email = public.qz_me() or public.qz_is_admin());
drop policy if exists qz_tl_read on public.qz_trainer_learners;
create policy qz_tl_read on public.qz_trainer_learners for select to authenticated
  using (trainer_email = public.qz_me() or learner_email = public.qz_me() or public.qz_is_admin());

-- The name a learner sees for a trainer (never the trainer's email).
create or replace function public.qz_trainer_label(e text) returns text language sql stable security definer set search_path=public as $$
  select coalesce((select coalesce(nullif(trim(t.name),''), nullif(trim(t.org),'')) from public.qz_trainers t where t.email = e), 'Your trainer') $$;

-- The trainer's invite code, made the first time it's needed.
create or replace function public.qz_trainer_code_for(e text) returns text language plpgsql security definer set search_path=public as $$
declare c text;
begin
  select code into c from public.qz_trainer_codes where trainer_email = e;
  if c is not null then return c; end if;
  loop
    c := (select string_agg(substr('abcdefghjkmnpqrstuvwxyz23456789', 1 + floor(random()*31)::int, 1), '') from generate_series(1,8));
    begin
      insert into public.qz_trainer_codes(code, trainer_email) values (c, e);
      return c;
    exception when unique_violation then
      select code into c from public.qz_trainer_codes where trainer_email = e;   -- made by a parallel call
      if c is not null then return c; end if;
    end;
  end loop;
end $$;
revoke all on function public.qz_trainer_label(text), public.qz_trainer_code_for(text) from public, anon, authenticated;

-- Which trainer a call is about: yourself, or (admin only) any trainer you name.
create or replace function public.qz_trainer_who(p_trainer text) returns text language plpgsql stable security definer set search_path=public as $$
declare e text := public.qz_me();
begin
  if e = '' then raise exception 'Please sign in.'; end if;
  if nullif(trim(coalesce(p_trainer,'')),'') is not null and lower(trim(p_trainer)) <> e then
    if not public.qz_is_admin() then raise exception 'Admins only.'; end if;
    return lower(trim(p_trainer));
  end if;
  if not (public.qz_is_teacher() or public.qz_is_admin()) then raise exception 'This page is for QuizPadi trainers.'; end if;
  return e;
end $$;
revoke all on function public.qz_trainer_who(text) from public, anon, authenticated;

/* ---------------- trainer ---------------- */

-- Trainer: get my invite link code, and optionally set the name learners see.
create or replace function public.qz_trainer_invite(p_name text default null) returns jsonb language plpgsql security definer set search_path=public as $$
declare e text := public.qz_trainer_who(null);
begin
  if nullif(trim(coalesce(p_name,'')),'') is not null then
    update public.qz_trainers set name = left(trim(p_name), 80) where email = e;
  end if;
  return jsonb_build_object('code', public.qz_trainer_code_for(e), 'name', public.qz_trainer_label(e),
    'named', exists(select 1 from public.qz_trainers t where t.email = e and coalesce(nullif(trim(t.name),''), nullif(trim(t.org),'')) is not null));
end $$;

-- Trainer (or admin for a named trainer): every linked learner with totals, this period's activity and weakest pack.
create or replace function public.qz_trainer_learners(p_trainer text default null, p_days int default 7) returns jsonb language plpgsql stable security definer set search_path=public as $$
declare tr text := public.qz_trainer_who(p_trainer); since timestamptz := now() - make_interval(days => greatest(1, least(coalesce(p_days,7), 365)));
begin
  return jsonb_build_object('trainer', tr, 'name', public.qz_trainer_label(tr), 'days', greatest(1, least(coalesce(p_days,7), 365)),
    'code', (select code from public.qz_trainer_codes where trainer_email = tr),
    'learners', coalesce((select jsonb_agg(r order by r.last_active desc nulls last, r.linked_at desc) from (
      select l.learner_email as email, (select nullif(trim(d.name),'') from public.qz_leads d where d.email = l.learner_email) as name,
        l.how, l.linked_at,
        greatest(a.last_at, xe.last_at) as last_active,
        coalesce(a.n,0) as attempts, coalesce(a.answered,0) as answered, coalesce(a.correct,0) as correct,
        case when coalesce(a.answered,0) > 0 then round(100.0 * a.correct / a.answered)::int end as pct,
        coalesce(a.mocks,0) as mocks,
        round((coalesce(a.secs,0) + coalesce(xe.secs,0)) / 60.0)::int as minutes,
        coalesce(w.n,0) as week_attempts, coalesce(w.answered,0) as week_answered,
        case when coalesce(w.answered,0) > 0 then round(100.0 * w.correct / w.answered)::int end as week_pct,
        round((coalesce(w.secs,0) + coalesce(xw.secs,0)) / 60.0)::int as week_minutes,
        coalesce(xe.taken,0) as tests, coalesce(xe.passed,0) as tests_passed, xe.best as best_test_pct,
        (select count(*) from public.qz_cards c where c.email = l.learner_email and c.issued_at >= l.linked_at) as certificates,
        (select jsonb_build_object('pack', k.title, 'pct', round(100.0 * sum(t.score) / nullif(sum(t.total),0))::int)
           from public.qz_pack_attempts t join public.qz_packs k on k.id = t.pack_id
          where t.email = l.learner_email and t.created_at >= l.linked_at
          group by k.title having sum(t.total) >= 5 order by sum(t.score)::numeric / nullif(sum(t.total),0), k.title limit 1) as weakest
      from public.qz_trainer_learners l
      left join lateral (select count(*) n, sum(total) answered, sum(score) correct, count(*) filter (where mode='mock') mocks,
                                sum(coalesce(duration_sec,0)) secs, max(created_at) last_at
                           from public.qz_pack_attempts t where t.email = l.learner_email and t.created_at >= l.linked_at) a on true
      left join lateral (select count(*) n, sum(total) answered, sum(score) correct, sum(coalesce(duration_sec,0)) secs
                           from public.qz_pack_attempts t where t.email = l.learner_email and t.created_at >= greatest(l.linked_at, since)) w on true
      left join lateral (select count(*) filter (where submitted_at is not null) taken, count(*) filter (where passed) passed, max(pct) best,
                                sum(extract(epoch from (least(submitted_at, ends_at) - started_at))) filter (where submitted_at is not null) secs,
                                max(coalesce(submitted_at, started_at)) last_at
                           from public.qz_exams e where e.email = l.learner_email and e.started_at >= l.linked_at) xe on true
      left join lateral (select sum(extract(epoch from (least(submitted_at, ends_at) - started_at))) secs
                           from public.qz_exams e where e.email = l.learner_email and e.submitted_at is not null and e.started_at >= greatest(l.linked_at, since)) xw on true
      where l.trainer_email = tr) r), '[]'::jsonb));
end $$;

-- Trainer (or admin): one learner in detail: recent attempts, star tests, accuracy per pack, most-missed questions.
create or replace function public.qz_trainer_learner(p_email text, p_trainer text default null) returns jsonb language plpgsql stable security definer set search_path=public as $$
declare tr text := public.qz_trainer_who(p_trainer); le text := lower(trim(p_email)); since timestamptz;
begin
  select linked_at into since from public.qz_trainer_learners where trainer_email = tr and learner_email = le;
  if since is null then raise exception 'This learner is not linked to you.'; end if;
  return jsonb_build_object('email', le, 'linked_at', since,
    'name', (select nullif(trim(d.name),'') from public.qz_leads d where d.email = le),
    'attempts', coalesce((select jsonb_agg(jsonb_build_object('pack', k.title, 'mode', t.mode, 'score', t.score, 'total', t.total,
                   'pct', round(100.0 * t.score / nullif(t.total,0))::int, 'secs', t.duration_sec, 'at', t.created_at) order by t.created_at desc)
                 from (select * from public.qz_pack_attempts where email = le and created_at >= since order by created_at desc limit 60) t
                 join public.qz_packs k on k.id = t.pack_id), '[]'::jsonb),
    'tests', coalesce((select jsonb_agg(jsonb_build_object('pack', k.title, 'level', k.level, 'pct', e.pct, 'passed', e.passed,
                   'secs', extract(epoch from (least(e.submitted_at, e.ends_at) - e.started_at))::int, 'at', e.submitted_at) order by e.submitted_at desc)
                 from public.qz_exams e join public.qz_packs k on k.id = e.pack_id
                where e.email = le and e.started_at >= since and e.submitted_at is not null), '[]'::jsonb),
    'packs', coalesce((select jsonb_agg(p order by p.pct, p.pack) from (
                 select k.title as pack, sum(t.total) as answered, round(100.0 * sum(t.score) / nullif(sum(t.total),0))::int as pct, count(*) as attempts
                   from public.qz_pack_attempts t join public.qz_packs k on k.id = t.pack_id
                  where t.email = le and t.created_at >= since group by k.title) p), '[]'::jsonb),
    'missed', coalesce((select jsonb_agg(m order by m.missed desc, m.seen desc) from (
                 select q.text, k.title as pack, count(*) filter (where not r.ok) as missed, count(*) as seen
                   from (select (x->>'q')::uuid as qid, (x->>'ok')::boolean as ok
                           from public.qz_pack_attempts t, jsonb_array_elements(t.results) x
                          where t.email = le and t.created_at >= since and x->>'q' ~ '^[0-9a-f-]{36}$'
                         union all
                         select (x->>'id')::uuid, case when x->>'ok' = 'true' then true when x->>'ok' ~ '^[0-9]+(\.[0-9]+)?$' then (x->>'ok')::numeric >= 1 else false end
                           from public.qz_exams e, jsonb_array_elements(coalesce(e.results,'[]'::jsonb)) x
                          where e.email = le and e.started_at >= since and e.submitted_at is not null and x->>'id' ~ '^[0-9a-f-]{36}$') r
                   join public.qz_questions q on q.id = r.qid
                   join public.qz_packs k on k.quiz_id = q.quiz_id or k.exam_quiz_id = q.quiz_id
                  group by q.id, q.text, k.title having count(*) filter (where not r.ok) > 0
                  order by 3 desc, 4 desc limit 8) m), '[]'::jsonb));
end $$;

-- Trainer: stop seeing a learner.
create or replace function public.qz_trainer_remove(p_email text) returns jsonb language plpgsql security definer set search_path=public as $$
declare tr text := public.qz_trainer_who(null);
begin
  delete from public.qz_trainer_learners where trainer_email = tr and learner_email = lower(trim(p_email));
  return jsonb_build_object('ok', found);
end $$;

/* ---------------- learner ---------------- */

-- Anyone: the trainer name behind an invite code, for the "share your progress?" screen. Never returns an email.
create or replace function public.qz_trainer_invite_get(p_code text) returns jsonb language sql stable security definer set search_path=public as $$
  select coalesce((select jsonb_build_object('code', c.code, 'name', public.qz_trainer_label(c.trainer_email))
                     from public.qz_trainer_codes c join public.qz_trainers t on t.email = c.trainer_email
                    where c.code = lower(trim(p_code)) and t.status <> 'blocked'), 'null'::jsonb) $$;

-- Signed-in learner: share my practice progress with the trainer behind this code.
create or replace function public.qz_trainer_join(p_code text) returns jsonb language plpgsql security definer set search_path=public as $$
declare e text := public.qz_me(); tr text;
begin
  if e = '' then raise exception 'Please sign in first.'; end if;
  select c.trainer_email into tr from public.qz_trainer_codes c join public.qz_trainers t on t.email = c.trainer_email
   where c.code = lower(trim(p_code)) and t.status <> 'blocked';
  if tr is null then raise exception 'This invite link is not valid. Ask your trainer for a new one.'; end if;
  if tr = e then raise exception 'This is your own invite link.'; end if;
  insert into public.qz_trainer_learners(trainer_email, learner_email, how) values (tr, e, 'invite') on conflict do nothing;
  return jsonb_build_object('ok', true, 'name', public.qz_trainer_label(tr));
end $$;

-- Signed-in learner: who can see my progress.
create or replace function public.qz_my_trainers() returns jsonb language sql volatile security definer set search_path=public as $$
  select coalesce(jsonb_agg(jsonb_build_object('key', public.qz_trainer_code_for(l.trainer_email), 'name', public.qz_trainer_label(l.trainer_email),
           'since', l.linked_at, 'how', l.how) order by l.linked_at), '[]'::jsonb)
    from public.qz_trainer_learners l where l.learner_email = public.qz_me() and public.qz_me() <> '' $$;

-- Signed-in learner: stop sharing with a trainer.
create or replace function public.qz_trainer_leave(p_key text) returns jsonb language plpgsql security definer set search_path=public as $$
declare e text := public.qz_me();
begin
  if e = '' then raise exception 'Please sign in first.'; end if;
  delete from public.qz_trainer_learners l using public.qz_trainer_codes c
   where c.code = lower(trim(p_key)) and l.trainer_email = c.trainer_email and l.learner_email = e;
  return jsonb_build_object('ok', found);
end $$;

/* ---------------- admin ---------------- */

-- Admin: add or remove learners for a trainer by email (e.g. after a trainer pays for their learners).
create or replace function public.qz_admin_trainer_learners(p_trainer text, p_emails text[], p_action text default 'add') returns jsonb language plpgsql security definer set search_path=public as $$
declare tr text := lower(trim(p_trainer)); n int := 0; bad text[] := '{}'; em text;
begin
  if not public.qz_is_admin() then raise exception 'Admins only.'; end if;
  if not exists(select 1 from public.qz_trainers where email = tr) then raise exception 'No trainer account for %. Add them as a trainer first.', tr; end if;
  foreach em in array coalesce(p_emails, '{}') loop
    em := lower(trim(em));
    continue when em = '';
    if em !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or em = tr then bad := bad || em; continue; end if;
    if p_action = 'remove' then
      delete from public.qz_trainer_learners where trainer_email = tr and learner_email = em;
    else
      insert into public.qz_trainer_learners(trainer_email, learner_email, how) values (tr, em, 'admin') on conflict do nothing;
    end if;
    if found then n := n + 1; end if;
  end loop;
  perform public.qz_trainer_code_for(tr);
  return jsonb_build_object('ok', true, 'changed', n, 'skipped', to_jsonb(bad));
end $$;

-- Admin: how many learners each trainer has (for the Admin trainers table).
create or replace function public.qz_admin_trainer_counts() returns jsonb language plpgsql stable security definer set search_path=public as $$
begin
  if not public.qz_is_admin() then raise exception 'Admins only.'; end if;
  return coalesce((select jsonb_object_agg(trainer_email, n) from (select trainer_email, count(*) n from public.qz_trainer_learners group by 1) x), '{}'::jsonb);
end $$;

revoke all on function public.qz_trainer_invite(text), public.qz_trainer_learners(text,int), public.qz_trainer_learner(text,text),
  public.qz_trainer_remove(text), public.qz_trainer_join(text), public.qz_my_trainers(), public.qz_trainer_leave(text),
  public.qz_admin_trainer_learners(text,text[],text), public.qz_admin_trainer_counts(), public.qz_trainer_invite_get(text) from public, anon;
grant execute on function public.qz_trainer_invite(text), public.qz_trainer_learners(text,int), public.qz_trainer_learner(text,text),
  public.qz_trainer_remove(text), public.qz_trainer_join(text), public.qz_my_trainers(), public.qz_trainer_leave(text),
  public.qz_admin_trainer_learners(text,text[],text), public.qz_admin_trainer_counts() to authenticated;
grant execute on function public.qz_trainer_invite_get(text) to anon, authenticated;

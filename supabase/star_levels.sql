alter table public.qz_questions drop constraint qz_questions_type_check;
alter table public.qz_questions add constraint qz_questions_type_check check (type = any (array['mcq','msq','blank','open','poll','cloud','wall','rating','qa','order','match','yesno','hotarea']));

alter table public.qz_packs add column if not exists ladder text, add column if not exists level int, add column if not exists prereq uuid references public.qz_packs(id),
  add column if not exists pass_pct int not null default 70, add column if not exists attempts int not null default 2, add column if not exists retake_ngn int not null default 1000,
  add column if not exists exam_quiz_id uuid references public.qz_quizzes(id), add column if not exists exam_size int, add column if not exists exam_minutes int, add column if not exists ladder_title text;
alter table public.qz_pack_access add column if not exists attempts_left int not null default 0;

create table if not exists public.qz_exams(
  id uuid primary key default gen_random_uuid(), email text not null, pack_id uuid not null references public.qz_packs(id) on delete cascade,
  qids uuid[] not null, started_at timestamptz not null default now(), ends_at timestamptz not null, submitted_at timestamptz,
  score numeric, total int, pct int, passed boolean, results jsonb, card_id text);
create index if not exists qz_exams_email on public.qz_exams(email, pack_id);
create table if not exists public.qz_cards(
  id text primary key, email text not null, name text not null, pack_id uuid not null references public.qz_packs(id) on delete cascade,
  exam_id uuid references public.qz_exams(id), level int, pct int, score numeric, total int, issued_at timestamptz not null default now());
create index if not exists qz_cards_email on public.qz_cards(email, pack_id);
alter table public.qz_exams enable row level security;
alter table public.qz_cards enable row level security;
revoke all on public.qz_exams, public.qz_cards from anon, authenticated;

create or replace function public.qz_grade(t text, ans jsonb, r jsonb) returns numeric language plpgsql immutable set search_path = public as $$
declare n int; ok int := 0; i int;
begin
  if r is null or ans is null or r = 'null'::jsonb then return 0; end if;
  if t in ('mcq','msq') then
    if jsonb_typeof(r) <> 'array' then return 0; end if;
    return case when (select coalesce(array_agg(x order by x),'{}') from (select (jsonb_array_elements_text(ans))::int x) a)
                   = (select coalesce(array_agg(x order by x),'{}') from (select distinct (jsonb_array_elements_text(r))::int x) b) then 1 else 0 end;
  elsif t = 'blank' then
    return case when exists(select 1 from jsonb_array_elements_text(ans) a where lower(trim(a)) = lower(trim(r #>> '{}'))) then 1 else 0 end;
  elsif t in ('order','match','yesno','hotarea') then
    if jsonb_typeof(r) <> 'array' then return 0; end if;
    n := jsonb_array_length(ans); if n = 0 then return 0; end if;
    for i in 0..n-1 loop if (r -> i) is not null and (r -> i) = (ans -> i) then ok := ok + 1; end if; end loop;
    return round(ok::numeric / n, 3);
  end if;
  return 0;
exception when others then return 0;
end $$;

create or replace function public.qz_card_code() returns text language sql volatile as $$
  select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + floor(random()*32)::int, 1), '') from generate_series(1,8) $$;

create or replace function public.qz_ladders() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(l order by l.track, l.ladder), '[]'::jsonb) from (
    select p.ladder, min(p.track) track, min(p.ladder_title) title,
      jsonb_agg(jsonb_build_object('id',p.id,'level',p.level,'title',p.title,'is_free',p.is_free,'price_ngn',p.price_ngn,'access_days',p.access_days,
        'retake_ngn',p.retake_ngn,'attempts',p.attempts,'exam_size',p.exam_size,'exam_minutes',p.exam_minutes,'pass_pct',p.pass_pct,'published',p.published,
        'until',(select a.until from qz_pack_access a where a.pack_id=p.id and a.email=qz_me() and a.until>now()),
        'attempts_left',(select a.attempts_left from qz_pack_access a where a.pack_id=p.id and a.email=qz_me() and a.until>now()),
        'card',(select jsonb_build_object('id',c.id,'pct',c.pct) from qz_cards c where c.pack_id=p.id and c.email=qz_me() order by c.pct desc, c.issued_at limit 1),
        'best',(select max(e.pct) from qz_exams e where e.pack_id=p.id and e.email=qz_me() and e.submitted_at is not null)) order by p.level) levels
    from qz_packs p where p.ladder is not null and (p.published or qz_is_admin()) group by p.ladder) l $$;

create or replace function public.qz_exam_start(p_pack uuid) returns jsonb language plpgsql security definer set search_path = public as $$
declare e text := qz_me(); k qz_packs; ex qz_exams; acc qz_pack_access; ids uuid[];
begin
  if e = '' then raise exception 'Sign in to take the star test.'; end if;
  select * into k from qz_packs where id = p_pack and (published or qz_is_admin());
  if k.id is null or k.exam_quiz_id is null then raise exception 'This test is not available.'; end if;
  if k.prereq is not null and not exists(select 1 from qz_cards where pack_id = k.prereq and email = e) and not qz_is_admin() then
    raise exception 'Pass the level before this one first.'; end if;
  select * into ex from qz_exams where email = e and pack_id = p_pack and submitted_at is null and ends_at > now() order by started_at desc limit 1;
  if ex.id is null then
    if not k.is_free and not qz_is_admin() then
      select * into acc from qz_pack_access where email = e and pack_id = p_pack for update;
      if acc.email is null or acc.until <= now() then raise exception 'Unlock this level to take the test.'; end if;
      if acc.attempts_left <= 0 then raise exception 'NO_ATTEMPTS'; end if;
      update qz_pack_access set attempts_left = attempts_left - 1, updated_at = now() where email = e and pack_id = p_pack;
    end if;
    -- every exam-style item (drag-and-drop, Yes/No, lists, order) is included first, then random multiple choice; final order is shuffled
    select array_agg(id order by random()) into ids from (select id from qz_questions where quiz_id = k.exam_quiz_id and type in ('mcq','msq','blank','order','match','yesno','hotarea')
      order by (type in ('mcq','msq','blank')), random() limit coalesce(k.exam_size, k.mock_size)) z;
    insert into qz_exams(email, pack_id, qids, ends_at) values (e, p_pack, ids, now() + make_interval(mins => coalesce(k.exam_minutes, k.mock_minutes))) returning * into ex;
  end if;
  return jsonb_build_object('exam', ex.id, 'ends_at', ex.ends_at, 'pass_pct', k.pass_pct, 'level', k.level, 'title', k.title,
    'questions', (select jsonb_agg(jsonb_build_object('id',q.id,'type',q.type,'text',q.text,'image',q.image,'options',q.options,
        'pick', case when q.type='msq' then jsonb_array_length(q.answer) end) order by array_position(ex.qids, q.id))
      from qz_questions q where q.id = any(ex.qids)));
end $$;

create or replace function public.qz_exam_submit(p_exam uuid, p_answers jsonb) returns jsonb language plpgsql security definer set search_path = public as $$
declare e text := qz_me(); ex qz_exams; k qz_packs; res jsonb; s numeric; n int; pc int; ok boolean; cid text; nm text;
begin
  select * into ex from qz_exams where id = p_exam and email = e for update;
  if ex.id is null then raise exception 'Test not found.'; end if;
  if ex.submitted_at is not null then raise exception 'This test was already submitted.'; end if;
  select * into k from qz_packs where id = ex.pack_id;
  if now() > ex.ends_at + interval '2 minutes' then p_answers := '{}'::jsonb; end if;
  p_answers := coalesce(p_answers, '{}'::jsonb);
  select jsonb_agg(jsonb_build_object('id',q.id,'type',q.type,'text',q.text,'options',q.options,'answer',q.answer,'explain',q.explain,
      'resp', p_answers -> q.id::text, 'ok', qz_grade(q.type, q.answer, p_answers -> q.id::text)) order by array_position(ex.qids, q.id)),
    sum(qz_grade(q.type, q.answer, p_answers -> q.id::text)), count(*)
    into res, s, n from qz_questions q where q.id = any(ex.qids);
  pc := case when n > 0 then floor(100 * s / n)::int else 0 end; ok := pc >= k.pass_pct;
  if ok then
    select coalesce(nullif(trim(name),''), split_part(e,'@',1)) into nm from qz_leads where email = e;
    nm := coalesce(nm, split_part(e,'@',1));
    loop cid := qz_card_code(); exit when not exists(select 1 from qz_cards where id = cid); end loop;
    insert into qz_cards(id, email, name, pack_id, exam_id, level, pct, score, total) values (cid, e, left(nm,60), k.id, ex.id, k.level, pc, s, n);
  end if;
  update qz_exams set submitted_at = now(), score = s, total = n, pct = pc, passed = ok, results = res, card_id = cid where id = ex.id;
  insert into qz_pack_attempts(email, pack_id, mode, results, score, total, duration_sec)
    values (e, k.id, 'mock', (select jsonb_agg(jsonb_build_object('q', x->>'id', 'ok', (x->>'ok')::numeric = 1)) from jsonb_array_elements(res) x), floor(s)::int, n, extract(epoch from now() - ex.started_at)::int);
  return jsonb_build_object('pct', pc, 'score', s, 'total', n, 'passed', ok, 'pass_pct', k.pass_pct, 'level', k.level, 'results', res,
    'card', case when ok then jsonb_build_object('id', cid, 'name', nm, 'issued_at', now()) end,
    'attempts_left', (select attempts_left from qz_pack_access where email = e and pack_id = k.id));
end $$;

create or replace function public.qz_card_get(p_id text) returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('id', c.id, 'name', c.name, 'level', c.level, 'pct', c.pct, 'issued_at', c.issued_at,
    'email', regexp_replace(c.email, '^(.).*(@.*)$', '\1•••\2'), 'pack', p.title, 'ladder', p.ladder, 'ladder_title', p.ladder_title)
  from qz_cards c join qz_packs p on p.id = c.pack_id where c.id = upper(trim(p_id)) $$;

create or replace function public.qz_my_cards() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id',c.id,'name',c.name,'level',c.level,'pct',c.pct,'score',c.score,'total',c.total,'issued_at',c.issued_at,
    'pack',p.title,'ladder',p.ladder,'ladder_title',p.ladder_title) order by c.issued_at desc), '[]'::jsonb)
  from qz_cards c join qz_packs p on p.id = c.pack_id where c.email = qz_me() $$;

drop function if exists public.qz_apply_pack_payment(text, text, uuid, numeric, text, text, jsonb);
create or replace function public.qz_apply_pack_payment(p_email text, p_ref text, p_pack uuid, p_amount numeric, p_currency text, p_channel text, p_raw jsonb, p_kind text default 'unlock')
returns jsonb language plpgsql security definer set search_path = public as $$
declare e text := lower(trim(p_email)); k qz_packs; cur timestamptz; en timestamptz;
begin
  if exists(select 1 from qz_pack_payments where reference = p_ref) then return jsonb_build_object('ok', true, 'already', true); end if;
  select * into k from qz_packs where id = p_pack; if k.id is null then return jsonb_build_object('ok', false, 'error', 'Pack not found.'); end if;
  select until into cur from qz_pack_access where email = e and pack_id = p_pack for update;
  if p_kind = 'retake' then
    en := greatest(coalesce(cur, now()), now() + interval '7 days');
    insert into qz_pack_payments(reference, email, pack_id, amount, currency, channel, period_end, raw) values (p_ref, e, p_pack, p_amount, coalesce(p_currency,'NGN'), p_channel, en, coalesce(p_raw,'{}'::jsonb) || jsonb_build_object('kind','retake'));
    insert into qz_pack_access(email, pack_id, until, source, updated_at, attempts_left) values (e, p_pack, en, 'paid', now(), 1)
      on conflict (email, pack_id) do update set until = excluded.until, attempts_left = qz_pack_access.attempts_left + 1, updated_at = now();
    return jsonb_build_object('ok', true, 'until', en, 'pack', k.title, 'kind', 'retake');
  end if;
  en := greatest(now(), coalesce(cur, now())) + make_interval(days => k.access_days);
  insert into qz_pack_payments(reference, email, pack_id, amount, currency, channel, period_end, raw) values (p_ref, e, p_pack, p_amount, coalesce(p_currency,'NGN'), p_channel, en, p_raw);
  insert into qz_pack_access(email, pack_id, until, source, updated_at, attempts_left) values (e, p_pack, en, 'paid', now(), k.attempts)
    on conflict (email, pack_id) do update set until = excluded.until, source = 'paid', attempts_left = qz_pack_access.attempts_left + k.attempts, updated_at = now();
  return jsonb_build_object('ok', true, 'until', en, 'pack', k.title, 'kind', 'unlock');
end $$;
revoke all on function public.qz_apply_pack_payment(text, text, uuid, numeric, text, text, jsonb, text) from public, anon, authenticated;
revoke all on function public.qz_exam_start(uuid), public.qz_exam_submit(uuid, jsonb), public.qz_my_cards(), public.qz_grade(text, jsonb, jsonb), public.qz_card_code() from public, anon;
grant execute on function public.qz_ladders(), public.qz_card_get(text) to anon, authenticated;
grant execute on function public.qz_exam_start(uuid), public.qz_exam_submit(uuid, jsonb), public.qz_my_cards() to authenticated;
create or replace function public.qz_pack_questions(p_pack uuid)
 returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
declare k public.qz_packs; has_full boolean; e text := public.qz_me();
begin
  select * into k from public.qz_packs where id = p_pack and (published or public.qz_is_admin());
  if k.id is null then raise exception 'Practice pack not found.'; end if;
  has_full := e <> '' and public.qz_pack_has(p_pack);
  return jsonb_build_object('full', has_full, 'pack', jsonb_build_object('id',k.id,'title',k.title,'emoji',k.emoji,'description',k.description,'mock_size',k.mock_size,'mock_minutes',k.mock_minutes,
      'free_count',k.free_count,'price_ngn',k.price_ngn,'access_days',k.access_days,'is_free',k.is_free,'track',k.track,
      'total',(select count(*) from public.qz_questions q where q.quiz_id = k.quiz_id and q.type in ('mcq','msq','blank','order','match','yesno','hotarea')),
      'until',(select until from public.qz_pack_access where pack_id = k.id and email = e),
      'ladder',k.ladder,'ladder_title',k.ladder_title,'level',k.level,'has_test',k.exam_quiz_id is not null,'exam_size',k.exam_size,'exam_minutes',k.exam_minutes,
      'pass_pct',k.pass_pct,'attempts',k.attempts,'retake_ngn',k.retake_ngn,'prereq_id',k.prereq,
      'attempts_left',(select attempts_left from public.qz_pack_access where pack_id = k.id and email = e and until > now()),
      'prereq_ok', k.prereq is null or exists(select 1 from public.qz_cards c where c.pack_id = k.prereq and c.email = e),
      'card',(select jsonb_build_object('id',c.id,'name',c.name,'pct',c.pct,'issued_at',c.issued_at) from public.qz_cards c where c.pack_id = k.id and c.email = e order by c.pct desc, c.issued_at limit 1)),
    'questions', (select coalesce(jsonb_agg(jsonb_build_object('id',q.id,'type',q.type,'text',q.text,'image',q.image,'options',q.options,'answer',q.answer,'explain',q.explain) order by q.position, q.id), '[]'::jsonb)
      from (select * from public.qz_questions where quiz_id = k.quiz_id and type in ('mcq','msq','blank','order','match','yesno','hotarea') order by position, id limit case when has_full then null else k.free_count end) q));
end $function$;
create or replace function public.qz_packs_list()
 returns jsonb language sql stable security definer set search_path to 'public' as $function$
  select coalesce(jsonb_agg(x order by x.is_free desc, x.track nulls last, x.title), '[]'::jsonb) from (
    select p.id, p.slug, p.title, p.description, p.emoji, p.price_ngn, p.price_usd, p.access_days, p.free_count, p.mock_size, p.mock_minutes, p.published, p.is_free, p.track, p.ladder, p.level,
      (select count(*) from public.qz_questions q where q.quiz_id = p.quiz_id and q.type in ('mcq','msq','blank','order','match','yesno','hotarea')) as questions,
      (select a.until from public.qz_pack_access a where a.pack_id = p.id and a.email = public.qz_me() and a.until > now()) as my_until,
      public.qz_is_admin() as admin_view,
      (select max(round(100.0 * t.score / nullif(t.total,0))) from public.qz_pack_attempts t where t.pack_id = p.id and t.email = public.qz_me()) as best_mock
    from public.qz_packs p where p.published or public.qz_is_admin()) x $function$;

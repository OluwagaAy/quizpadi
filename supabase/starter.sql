-- QuizPadi: a cheaper "starter" option for paid star levels.
-- A level can offer a short, cheaper unlock beside the full one: e.g. Security+ level 2 is
-- N3,000 for 30 days with 2 star-test attempts, or N1,500 for 7 days with 1 attempt.
-- Leave starter_ngn null on a pack to hide the option.
alter table public.qz_packs add column if not exists starter_ngn integer;
alter table public.qz_packs add column if not exists starter_days integer not null default 7;
alter table public.qz_packs add column if not exists starter_attempts integer not null default 1;

update public.qz_packs set starter_ngn = 1500, starter_days = 7, starter_attempts = 1
  where id = 'b239d1ca-0c4f-478a-8221-e323a3810972'; -- CompTIA Security+ level 2

create or replace function public.qz_apply_pack_payment(p_email text, p_ref text, p_pack uuid, p_amount numeric, p_currency text, p_channel text, p_raw jsonb, p_kind text default 'unlock')
 returns jsonb language plpgsql security definer set search_path to 'public'
as $function$
declare e text := lower(trim(p_email)); k qz_packs; cur timestamptz; en timestamptz; days int; tries int; kind text;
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
  if p_kind = 'starter' then kind := 'starter'; days := k.starter_days; tries := k.starter_attempts;
  else kind := 'unlock'; days := k.access_days; tries := k.attempts; end if;
  en := greatest(now(), coalesce(cur, now())) + make_interval(days => days);
  insert into qz_pack_payments(reference, email, pack_id, amount, currency, channel, period_end, raw) values (p_ref, e, p_pack, p_amount, coalesce(p_currency,'NGN'), p_channel, en, coalesce(p_raw,'{}'::jsonb) || jsonb_build_object('kind', kind));
  insert into qz_pack_access(email, pack_id, until, source, updated_at, attempts_left) values (e, p_pack, en, 'paid', now(), tries)
    on conflict (email, pack_id) do update set until = excluded.until, source = 'paid', attempts_left = qz_pack_access.attempts_left + tries, updated_at = now();
  return jsonb_build_object('ok', true, 'until', en, 'pack', k.title, 'kind', kind);
end $function$;
revoke all on function public.qz_apply_pack_payment(text, text, uuid, numeric, text, text, jsonb, text) from public, anon, authenticated;

-- Same as before, plus the starter fields so the pack page can show the cheaper button.
create or replace function public.qz_pack_questions(p_pack uuid)
 returns jsonb language plpgsql stable security definer set search_path to 'public'
as $function$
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
      'pass_pct',k.pass_pct,'scale',k.scale,'attempts',k.attempts,'retake_ngn',k.retake_ngn,'prereq_id',k.prereq,
      'starter_ngn',k.starter_ngn,'starter_days',k.starter_days,'starter_attempts',k.starter_attempts,
      'attempts_left',(select attempts_left from public.qz_pack_access where pack_id = k.id and email = e and until > now()),
      'prereq_ok', k.prereq is null or exists(select 1 from public.qz_cards c where c.pack_id = k.prereq and c.email = e),
      'card',(select jsonb_build_object('id',c.id,'name',c.name,'pct',c.pct,'issued_at',c.issued_at) from public.qz_cards c where c.pack_id = k.id and c.email = e order by c.pct desc, c.issued_at limit 1)),
    'questions', (select coalesce(jsonb_agg(jsonb_build_object('id',q.id,'type',q.type,'text',q.text,'image',q.image,'options',q.options,'answer',q.answer,'explain',q.explain) order by q.position, q.id), '[]'::jsonb)
      from (select * from public.qz_questions where quiz_id = k.quiz_id and type in ('mcq','msq','blank','order','match','yesno','hotarea') order by position, id limit case when has_full then null else k.free_count end) q));
end $function$;

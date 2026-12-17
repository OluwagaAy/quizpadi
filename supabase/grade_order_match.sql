-- Live games, homework and exams: mark order and match questions (all parts right = correct).
create or replace function public.qz_grade(q qz_questions, r jsonb)
 returns boolean language plpgsql immutable as $function$
declare a jsonb := q.answer; s text;
begin
  if q.type in ('open','poll','cloud','wall','rating','qa') or a is null then return null; end if;
  if q.type = 'mcq' then
    return r is not null and jsonb_typeof(r)='array' and jsonb_array_length(r)=1 and a @> r;
  elsif q.type = 'msq' then
    return r is not null and jsonb_typeof(r)='array' and a @> r and r @> a;
  elsif q.type = 'blank' then
    s := lower(regexp_replace(trim(coalesce(r->>0, r#>>'{}', '')), '\s+', ' ', 'g'));
    return exists(select 1 from jsonb_array_elements_text(a) x where lower(regexp_replace(trim(x), '\s+', ' ', 'g')) = s);
  elsif q.type in ('order','match') then
    return r is not null and jsonb_typeof(r)='array' and jsonb_typeof(a)='array' and r = a;
  end if;
  return null;
end $function$;

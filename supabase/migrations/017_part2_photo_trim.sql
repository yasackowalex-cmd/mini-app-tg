-- Автоочистка: когда фото в хранилище больше p_max байт, функция tg-auth (при каждом новом фото) получает
-- отсюда список старых фото до уровня p_target и удаляет их через API хранилища (напрямую из SQL Supabase
-- удалять файлы не даёт). Сначала уходят фото уже проверенных задач, от старых к новым; непроверенные — только
-- если проверенных не хватило. Возвращает пути <tg_id>/<задача>/<имя>.jpg.
create or replace function part2_photo_trim(p_max bigint, p_target bigint)
returns setof text language sql stable security definer set search_path = public, storage as $$
  with o as (
    select o.name, coalesce((o.metadata->>'size')::bigint, 0) as size, o.created_at,
      exists (select 1 from part2 p where p.tg_id::text = split_part(o.name, '/', 1)
        and regexp_replace(p.task_id, '[^\w.-]', '_', 'g') = split_part(o.name, '/', 2)
        and p.teacher_score is not null) as checked
    from storage.objects o where o.bucket_id = 'part2'
  ), t as (select sum(size) as total from o),
  r as (select o.name, o.size, sum(o.size) over (order by o.checked desc, o.created_at, o.name) as freed from o)
  select r.name from r, t
  where t.total > p_max and r.freed - r.size < t.total - p_target
$$;
revoke execute on function part2_photo_trim(bigint, bigint) from public, anon, authenticated;
grant execute on function part2_photo_trim(bigint, bigint) to service_role;

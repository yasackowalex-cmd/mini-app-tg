-- Общая доска занятия: учитель и ученики пишут на одной доске по ссылке (web/class.js, web/live.js).
-- Доска открывается по длинному случайному коду из ссылки, вход не нужен. Имена учеников и названия досок не храним.
-- Доски, к которым не обращались 90 дней, функция удаляет, когда учитель создаёт новую.
create table if not exists boards (
  id         text primary key,
  teacher_id bigint not null,
  meta       jsonb not null default '{}'::jsonb,   -- {lesson | ids, exam, blank}: из чего собран столбец
  seq        bigint not null default 0,            -- номер последнего изменения записей
  n          int not null default 0,               -- сколько всего записей (вместе со стёртыми)
  updated_at timestamptz not null default now()
);
create table if not exists board_strokes (
  board_id text not null references boards (id) on delete cascade,
  sid      text not null,          -- код записи, даёт браузер
  k        text not null,          -- блок столбца: t:<задача>, s:<раздел>, b:<…>:<n>, free
  d        jsonb,                  -- сама линия {m, c, w, p}; null — стёрта
  author   text not null,          -- t — учитель, s… — ученик (случайный код браузера)
  seq      bigint not null,
  primary key (board_id, sid)
);
create index if not exists board_strokes_seq on board_strokes (board_id, seq);

-- Записать изменения и вернуть всё, что изменилось после p_since: {seq, rows: [[sid, k, d, by], …], meta}.
-- Ученик меняет только свои записи; чужая запись, которую он пытался изменить, возвращается прежней.
create or replace function board_sync(p_id text, p_teacher boolean, p_by text, p_since bigint, p_ops jsonb, p_meta jsonb)
returns jsonb language plpgsql set search_path = public as $$
declare
  b boards; o jsonb; s board_strokes; mine text[] := '{}'; back text[] := '{}'; res jsonb;
begin
  if jsonb_array_length(p_ops) = 0 and p_meta is null then
    select * into b from boards where id = p_id;
  else
    select * into b from boards where id = p_id for update;   -- изменения одной доски идут строго по очереди
  end if;
  if b.id is null then return null; end if;
  for o in select * from jsonb_array_elements(p_ops) loop
    select * into s from board_strokes where board_id = p_id and sid = o->>'i';
    if s.sid is null then
      continue when b.n >= 20000 or jsonb_typeof(o->'d') is distinct from 'object';
      b.seq := b.seq + 1; b.n := b.n + 1;
      insert into board_strokes values (p_id, o->>'i', o->>'k', o->'d', p_by, b.seq);
      mine := mine || (o->>'i');
    elsif p_teacher or s.author = p_by then
      b.seq := b.seq + 1;
      update board_strokes set k = o->>'k', d = nullif(o->'d', 'null'::jsonb), seq = b.seq where board_id = p_id and sid = s.sid;
      mine := mine || s.sid;
    else
      back := back || s.sid;
    end if;
  end loop;
  if jsonb_array_length(p_ops) > 0 or p_meta is not null then
    update boards set seq = b.seq, n = b.n, meta = coalesce(p_meta, b.meta), updated_at = now() where id = p_id returning * into b;
  end if;
  select coalesce(jsonb_agg(jsonb_build_array(sid, k, d, author) order by seq), '[]'::jsonb) into res from board_strokes
    where board_id = p_id and (seq > p_since and not sid = any(mine) or sid = any(back));
  return jsonb_build_object('seq', b.seq, 'rows', res, 'meta', b.meta);
end $$;

-- Доступ только у функции (service_role); anon и authenticated ничего не видят
alter table boards enable row level security;
alter table board_strokes enable row level security;
grant select, insert, update, delete on boards, board_strokes to service_role;
revoke execute on function board_sync(text, boolean, text, bigint, jsonb, jsonb) from public, anon, authenticated;
grant execute on function board_sync(text, boolean, text, bigint, jsonb, jsonb) to service_role;

-- Вход на сайт по почте и привязка Телеграма (функция tg-auth: emailStart, emailClaim, tgLink).
-- Аккаунт сайта — строка web_accounts: почта и id ученика. Пока Телеграм не привязан, id отрицательный
-- (-1, -2, …: id Телеграма всегда положительные) и живёт в users, attempts и остальных таблицах как обычный tg_id.
-- При привязке всё, что ученик успел сделать на сайте, переносится на его id Телеграма (link_account),
-- и аккаунт сайта дальше указывает на этот id: весь прогресс из Телеграма сразу виден на сайте.
create sequence if not exists web_uid_seq;
create table if not exists web_accounts (
  email      text primary key,                  -- в нижнем регистре
  uid        bigint not null unique,            -- < 0 — Телеграм не привязан
  created_at timestamptz not null default now()
);
-- коды входа по почте: строка живёт 10 минут, 5 попыток; хранится хеш кода, а не он сам
create table if not exists email_codes (
  id         text primary key,                  -- sha256(nonce браузера) в hex
  email      text not null,
  code       text not null,                     -- sha256(код)
  tries      int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists email_codes_email on email_codes (email, created_at);
alter table web_accounts enable row level security;
alter table email_codes enable row level security;
grant select, insert, update, delete on web_accounts, email_codes to service_role;
grant usage, select on sequence web_uid_seq to service_role;

create or replace function web_uid() returns bigint language sql as $$ select -nextval('web_uid_seq') $$;
grant execute on function web_uid() to service_role;

-- Перенести всё ученика p_from (аккаунт сайта) на p_to (его Телеграм). Где запись уже есть у p_to
-- (избранное, ответ 2 части, пробник с тем же временем), остаётся запись Телеграма.
create or replace function link_account(p_from bigint, p_to bigint) returns void
language plpgsql set search_path = public as $$
declare t text;
begin
  if p_from >= 0 or p_to <= 0 then raise exception 'bad ids'; end if;
  if not exists (select 1 from users where tg_id = p_to) then
    insert into users select (jsonb_populate_record(null::users,
      to_jsonb(u) - 'nick' || jsonb_build_object('tg_id', p_to))).* from users u where u.tg_id = p_from;
  else
    update users d set last_name = case when d.last_name = '' then s.last_name else d.last_name end,
                       grade = case when d.grade = '' then s.grade else d.grade end
    from users s where d.tg_id = p_to and s.tg_id = p_from;
    if exists (select 1 from information_schema.columns where table_name = 'users' and column_name = 'ach') then
      execute 'update users d set ach = array(select distinct unnest(d.ach || s.ach)) from users s where d.tg_id = $1 and s.tg_id = $2'
        using p_to, p_from;
    end if;
  end if;
  -- таблицы без конфликтов: просто сменить id
  foreach t in array array['attempts', 'reveals', 'reports'] loop
    if to_regclass(t) is not null then execute format('update %I set tg_id = $1 where tg_id = $2', t) using p_to, p_from; end if;
  end loop;
  -- таблицы с ключом по ученику: перенести, где нет такой же записи у p_to
  if to_regclass('favorites') is not null then
    update favorites f set tg_id = p_to where tg_id = p_from
      and not exists (select 1 from favorites g where g.tg_id = p_to and g.task_id = f.task_id);
  end if;
  if to_regclass('part2') is not null then
    update part2 f set tg_id = p_to where tg_id = p_from
      and not exists (select 1 from part2 g where g.tg_id = p_to and g.task_id = f.task_id);
  end if;
  if to_regclass('exams') is not null then
    update exams f set tg_id = p_to where tg_id = p_from
      and not exists (select 1 from exams g where g.tg_id = p_to and g.finished_at = f.finished_at);
  end if;
  if to_regclass('homework_students') is not null then
    update homework_students f set tg_id = p_to where tg_id = p_from
      and not exists (select 1 from homework_students g where g.tg_id = p_to and g.hw_id = f.hw_id);
  end if;
  if to_regclass('my_students') is not null then
    update my_students f set tg_id = p_to where tg_id = p_from
      and not exists (select 1 from my_students g where g.tg_id = p_to and g.teacher_id = f.teacher_id);
  end if;
  -- остатки (дубли) уходят вместе со строкой ученика (on delete cascade)
  delete from users where tg_id = p_from;
  update web_accounts set uid = p_to where uid = p_from;
end $$;
revoke all on function link_account(bigint, bigint) from public;
grant execute on function link_account(bigint, bigint) to service_role;

-- Вход на сайт вне Телеграма (функция tg-auth, webLoginStart / webClaim).
-- Сайт открывает бота ссылкой start=login_<nonce>; бот пишет сюда хеш nonce, id ученика и код из 4 цифр
-- и присылает код ученику. Сайт меняет nonce и код на данные входа. Строка живёт 10 минут
-- (старше часа удаляются при следующем входе), после 5 неверных кодов вход по ней закрыт.
create table if not exists web_logins (
  id         text primary key,                    -- sha256(nonce) в hex
  tg_id      bigint not null,
  first_name text not null default '',
  code       text not null,
  tries      int not null default 0,
  created_at timestamptz not null default now()
);
alter table web_logins enable row level security;
grant select, insert, update, delete on web_logins to service_role;

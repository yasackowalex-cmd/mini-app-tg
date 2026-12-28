-- Фото решений 2 части: ученик снимает решение на бумаге и сдаёт его к задаче (web/p2photo.js),
-- учитель открывает фото в кабинете («Проверка»), делает пометки пером и ставит балл.
-- Сами фото лежат в закрытом хранилище part2 (Storage), путь <tg_id>/<задача>/<имя>.jpg; в таблице — только имена.
alter table part2 add column if not exists photos jsonb;   -- ["<имя>.jpg", …], до 4 на задачу
alter table part2 add column if not exists marks jsonb;    -- пометки учителя {"<имя>.jpg": [[цвет, толщина, [x, y, …]], …]}

-- Хранилище закрытое: ссылки на фото функция выдаёт подписанными на сутки. Не больше 3 МБ, только JPEG.
-- (Если эта строка не выполнится, функция создаст хранилище сама при первом фото.)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('part2', 'part2', false, 3145728, array['image/jpeg'])
on conflict (id) do nothing;

-- Пробники, написанные не в приложении (в школе, на курсах): учитель вносит итог в кабинете.
-- Такие строки лежат в той же таблице exams: source = 'ext', kind — экзамен (ЕГЭ или ОГЭ), title — где писали,
-- task_ids пустой. Если известен только итог, части p1 и p2 пустые, score — первичный балл.
alter table exams add column if not exists source text;   -- null — пробник в приложении, 'ext' — внесён учителем
alter table exams add column if not exists kind text;     -- 'ЕГЭ' | 'ОГЭ' (у пробников приложения — по числу заданий)
alter table exams add column if not exists title text;    -- «Пробник в школе», «Курсы» и т. п.
alter table exams add column if not exists added_by bigint; -- кто внёс (Telegram id учителя)
alter table exams alter column p1 drop not null;
alter table exams alter column p2 drop not null;
-- доступ к exams у функции (service_role) уже есть с миграции 004; anon и authenticated не даём

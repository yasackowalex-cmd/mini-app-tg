// Функция Supabase: проверяет initData из Telegram и запоминает ученика.
// Запрос: POST {"initData": "<window.Telegram.WebApp.initData>", "action": ...}.
//   action "login" (по умолчанию) — запомнить ученика, ответ {"ok": true, "user": {...}, "profile": {last_name, grade} | null};
//   action "profile", last_name, grade — анкета ученика (фамилия и класс);
//   action "hw_create" (учитель), title, task_ids — задать ДЗ, ответ {"hw": {id, ...}};
//   action "hw_open", id — ученик открыл ссылку на ДЗ; "hw_list" — ДЗ ученика (mine) и заданные учителем (given);
//   action "hw_report" (учитель), id — ученики ДЗ и отметки по задачам; "hw_delete" (учитель), id — удалить ДЗ;
//   action "teacher" (учитель) — кабинет: все его ДЗ, их ученики и результаты, итоги пробников всех учеников (exams),
//     в results по паре «ДЗ — ученик»: ok (решены верно), из них retry (после неверного ответа) и help (после подсказки или ответа), bad;
//     все ученики (students) и журнал ответов каждого (logs: {tg_id: [[task_id, 1|0, unix-время], ...]} от новых к старым)
//     и открытые подсказки и ответы каждого (rlogs: {tg_id: [[task_id, вид, unix-время], ...]}, без таблицы reveals — null);
//   action "exam_save", started, finished (мс), task_ids, p1, p2, graded — итог пробного варианта ЕГЭ.
//   action "exam_ext_add" (учитель), tg_id, date, kind, title, p1+p2 или score — пробник, написанный не в приложении (миграция 014);
//     "exam_ext_del" (учитель), tg_id, finished_at — удалить такой пробник. В exams кабинета у них source 'ext', kind, title.
// Учителя — секрет TEACHER_IDS (Telegram id через запятую).
//   action "attempt", task_id, answer, correct, at — записать попытку (at — unix-время ответа на телефоне:
//     ответ мог полежать в очереди без связи; берётся, если не старше недели);
//   action "progress" — {"ok": true, "tasks": {"<task_id>": {"n": попыток, "ok": верных}},
//     "log": [[task_id, 1|0 (верно), unix-время], ...] от новых к старым, "fav": [task_id, ...] избранное, новые первыми};
//   action "reveal", task_id, kind ("hint" | "answer"), at — ученик открыл подсказку или ответ (в progress — reveals: [[task_id, kind, unix]]);
//   action "fav_set", task_id, on — добавить задачу в избранное (on: true) или убрать (on: false).
//   action "join", code — ученик открыл личную ссылку учителя t.me/<бот>?startapp=t_<код>: он становится «его учеником»;
//   action "my_set" (учитель), tg_id, on — отметить ученика своим или убрать из своих.
//   action "p2_submit", task_id, answer, max — ответ на задачу 2 части или качественную (сбрасывает оценки);
//   action "p2_self", task_id, score — самооценка ученика по решению; "p2_grade" (учитель), tg_id, task_id, score — балл учителя
//     (он же пишется попыткой ученику: полный балл — верно, иначе неверно). В progress — p2: [[task_id, ответ, свой балл,
//     балл учителя, максимум]], в teacher — p2: {tg_id: [...]} (без таблицы part2, миграция 008, — null).
//   В progress — mine: ученик «свой» (my_students) или учитель: ему фото и проверка учителем, без самооценки.
//   action "p2_photo" (только «свои»), task_id, max, img (JPEG в base64) — фото решения к задаче 2 части (до 4 на задачу, хранилище part2,
//     миграция 016); создаёт ответ, если его не было, и снова отдаёт задачу на проверку. Ответ {photos: [[имя, ссылка], ...]}.
//     С answer (пробник: «… (пробник)») ответ записывается вместе с фото. Балл учителя за задачу пробника меняет итог
//     последнего пробника ученика с этой задачей (examAdjust). "p2_photo_del", task_id, name — убрать фото. p2_grade принимает и marks — пометки учителя пером {имя фото: [[цвет,
//     толщина, [x, y, …]], …]}, координаты 0…10000 от ширины и высоты фото. В progress у p2 шестой элемент — фото
//     [[имя, ссылка]], седьмой — пометки; в teacher — седьмой и восьмой (ссылки живут сутки).
//     Хранилище почти полно (больше 850 МБ, миграция 017) — новое фото удаляет старые до 700 МБ, сначала проверенные.
//   action "student_set" (учитель), tg_id, last_name, first_name, grade — исправить имя, фамилию и класс ученика.
//   action "hw_create" принимает и tg_ids — ученики, которым ДЗ задано сразу (без ссылки), в ответе assigned — сколько;
//     им бот присылает сообщение с кнопкой «Открыть ДЗ» (t.me/<бот>?startapp=hw_<код>), notified — скольким дошло
//     (бот может писать только тем, кто его запускал и не заблокировал);
//   action "my_group" (учитель), tg_id, grp — группа ученика (миграция 010), в teacher — groups: {tg_id: группа};
//   action "report", task_id, text, answer — ученик сообщает об ошибке в задаче (не больше 20 за сутки);
//     "report_resolve" (учитель), id, on — отметить исправленным; в teacher — reports (без таблицы reports, миграция 009, — null).
//   action "ach_sync", ids — достижения ученика (считает сайт по журналу), сервер добавляет новые к сохранённым (миграция 011);
//   action "nick_new" — другой псевдоним для рейтинга; action "rating" — общий рейтинг без ФИО, по псевдонимам:
//     week — разные задачи, решённые верно за 7 дней, all — число достижений; учителя в рейтинг не входят.
//     В progress — ach: [id, ...] (без миграции 011 — null), nick и exams: [[unix, первичный балл, вторая часть оценена, часть 1, часть 2, [task_id…]]] (новые первыми).
//   action "daily", task_id — задача дня: сколько учеников решали её сегодня (по Москве) и сколько верно с первой попытки;
//   action "remind_set", on — включить или выключить напоминания бота о серии (миграция 012; в progress — remind, без неё null).
//   action "skin_set", skin — оформление и награды ученика (считает сайт, web/skin.js; миграция 013). В progress — skin
//     (без миграции 013 ключа skin в ответе нет), в рейтинге у строки пятым и шестым элементами — значок и рамка ника.
//   action "board_key" (учитель) — ключ, с которым его браузер вне Телеграма создаёт общие доски.
//   Общая доска (миграция 015): запрос {"board": ...} без initData, доступ — по длинному случайному коду доски из ссылки.
//     board "new", key, meta — учитель создаёт доску, ответ {"id"}; board "<код>", ops, since, by, key, meta — записать свои
//     изменения и получить чужие (boardRoute); с "close": true и ключом учителя — закрыть доску и удалить её записи.
//     board "students", key — ученики для привязки доски: [[tg_id, фамилия и имя, класс, 1 — свой, группа]];
//     board "mark", key, tg_id, task_id, mark ('self' | 'help' | 'no' | null), at — итог задачи на занятии: пишется попыткой
//     с ответом «занятие: …» (прежний итог этой задачи заменяется, null — убрать). Так занятие попадает в статистику и отчёт.
//   Сообщения боту (вебхук Телеграма, заголовок X-Telegram-Bot-Api-Secret-Token): на /start — приветствие с кнопкой приложения.
//     Вебхук функция ставит сама (ensureWebhook) при запуске напоминаний и при открытии кабинета учителем.
//   Напоминания: запрос {"cron": "<секрет CRON_SECRET>"} без initData (его шлёт расписание в базе, notes/supabase/remind.sql)
//     рассылает от бота сообщение тем, у кого идёт серия дней, а сегодня задач ещё не решено.
//   Своим ученик становится и когда открывает ДЗ учителя. В кабинете (action "teacher") — mine: [tg_id] и invite: код ссылки.
// Без верной подписи initData — 401.
// Секрет BOT_TOKEN задаётся в панели Supabase (Edge Functions → Secrets).
// Один файл, чтобы его можно было вставить в редактор функций в панели Supabase.

// Проверка подписи initData из Telegram Mini App.
// https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
// secret = HMAC_SHA256(key="WebAppData", msg=bot_token);
// hash = hex(HMAC_SHA256(key=secret, msg=data_check_string)).

const enc = new TextEncoder();

async function hmac(key: Uint8Array, msg: string): Promise<Uint8Array> {
  const k = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return new Uint8Array(await crypto.subtle.sign('HMAC', k, enc.encode(msg)));
}

const hex = (b: Uint8Array) => Array.from(b, x => x.toString(16).padStart(2, '0')).join('');

export type TgUser = { id: number; first_name?: string; web?: number };

// Возвращает пользователя, если подпись верна и данные не старше maxAgeSec; иначе null.
// 7 суток, а не сутки: Телеграм держит свёрнутое мини-приложение с данными входа от момента открытия,
// и через сутки ответы ученика переставали сохраняться.
export async function verifyInitData(initData: string, botToken: string, maxAgeSec = 7 * 86400, now = Date.now() / 1000): Promise<TgUser | null> {
  const params = new URLSearchParams(initData);
  const hash = params.get('hash');
  if (!hash) return null;
  params.delete('hash');
  const dataCheck = [...params.entries()].map(([k, v]) => `${k}=${v}`).sort().join('\n');
  // вход на сайт вне Телеграма (web — время первого входа): своя подпись, живёт 30 суток от последнего
  // продления и не дольше WEB_MAX от первого входа
  const web = params.has('web') ? Number(params.get('web')) : 0;
  if (params.has('web') && !(web > 0 && now - web <= WEB_MAX)) return null;
  if (web) maxAgeSec = WEB_AGE;
  const secret = await hmac(enc.encode(web ? 'WebSite' : 'WebAppData'), botToken);
  const expected = hex(await hmac(secret, dataCheck));
  // сравнение без раннего выхода
  if (expected.length !== hash.length) return null;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) diff |= expected.charCodeAt(i) ^ hash.charCodeAt(i);
  if (diff !== 0) return null;
  const authDate = Number(params.get('auth_date'));
  if (!authDate || now - authDate > maxAgeSec) return null;
  try {
    const user = JSON.parse(params.get('user') || 'null');
    if (user && web) user.web = web;
    return user && typeof user.id === 'number' ? user : null;
  } catch {
    return null;
  }
}

// ---- Вход на сайт по почте и привязка Телеграма ----
// Вход: сайт шлёт {"web": "email_start", email} — сервер пишет на почту код из 6 цифр и отдаёт браузеру nonce;
// {"web": "email_claim", nonce, code} — сервер меняет их на данные входа того же вида, что initData Телеграма
// (user, auth_date, web, hash), только с подписью ключом WebSite. Ими сайт ходит в функцию как из Телеграма.
// Аккаунт сайта — строка web_accounts (миграция 019): почта и id. Пока Телеграм не привязан, id отрицательный.
// Привязка: сайт открывает бота ссылкой t.me/<бот>?start=link_<nonce> (nonce знает только этот браузер), бот
// пишет его с id Телеграма и кодом из 4 цифр в web_logins (миграция 018) и присылает код в Телеграм; сайт шлёт
// действие tg_link с nonce и кодом — всё сделанное на сайте переносится на id Телеграма (link_account),
// и дальше аккаунт сайта — это ученик из Телеграма со всем его прогрессом, ДЗ и звёздами.
// Код из бота нужен, чтобы нельзя было привязать чужой Телеграм: код приходит только его владельцу.
export const WEB_AGE = 30 * 86400, WEB_MAX = 120 * 86400, WEB_CODE_TTL = 600, WEB_TRIES = 5, WEB_PER_HOUR = 5, MAIL_PER_HOUR = 300;
export async function webToken(user: { id: number; first_name?: string }, first: number, botToken: string, now = Math.floor(Date.now() / 1000)): Promise<string> {
  const u = JSON.stringify({ id: user.id, first_name: String(user.first_name ?? '').slice(0, 64) });
  const params = new URLSearchParams({ user: u, auth_date: String(now), web: String(first) });
  const dataCheck = [...params.entries()].map(([k, v]) => `${k}=${v}`).sort().join('\n');
  params.set('hash', hex(await hmac(await hmac(enc.encode('WebSite'), botToken), dataCheck)));
  return params.toString();
}
const sha = async (s: string) => hex(new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s))));
const randHex = (n: number) => hex(crypto.getRandomValues(new Uint8Array(n)));
const digits = (n: number) => String(crypto.getRandomValues(new Uint32Array(1))[0] % 10 ** n).padStart(n, '0');
// /start link_<nonce> от ученика: запомнить и прислать код. Первая запись побеждает: чужой nonce не перехватить.
export async function webLoginStart(nonce: string, from: { id: number; first_name?: string }, db: any): Promise<string | null> {
  const old = new Date(Date.now() - 3600e3).toISOString();
  await db.from('web_logins').delete().lt('created_at', old);
  // не больше WEB_PER_HOUR начатых привязок в час на ученика: иначе ссылками можно засыпать его кодами
  const { count, error: cerr } = await db.from('web_logins').select('id', { count: 'exact', head: true }).eq('tg_id', from.id);
  if (cerr) return null;
  if ((count ?? 0) >= WEB_PER_HOUR) return 'limit';
  const code = digits(4);
  const { error } = await db.from('web_logins').insert({ id: await sha(nonce), tg_id: from.id, first_name: String(from.first_name ?? '').slice(0, 64), code });
  return error ? null : code;
}
export const cleanEmail = (e: unknown): string | null => {
  const s = String(e ?? '').trim().toLowerCase();
  return s.length <= 100 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s) ? s : null;
};
export type Mail = (to: string, subject: string, text: string) => Promise<boolean>;
// Письмо с кодом входа. Ответ: {ok, nonce} или {ok: false, error: bad email | limit | busy | mail}.
export async function emailStart(body: any, db: any, mail: Mail): Promise<[number, unknown]> {
  const email = cleanEmail(body?.email);
  if (!email) return [400, { ok: false, error: 'bad email' }];
  const hourAgo = new Date(Date.now() - 3600e3).toISOString();
  await db.from('email_codes').delete().lt('created_at', hourAgo);
  const { count: mine, error: e1 } = await db.from('email_codes').select('id', { count: 'exact', head: true }).eq('email', email);
  if (e1) return [500, { ok: false, error: 'db' }];
  if ((mine ?? 0) >= WEB_PER_HOUR) return [429, { ok: false, error: 'limit' }];
  // общий предел писем в час: защита от рассылки по чужим адресам за счёт учителя
  const { count: all, error: e2 } = await db.from('email_codes').select('id', { count: 'exact', head: true });
  if (e2) return [500, { ok: false, error: 'db' }];
  if ((all ?? 0) >= MAIL_PER_HOUR) return [429, { ok: false, error: 'busy' }];
  const nonce = randHex(16), code = digits(6), id = await sha(nonce);
  const { error } = await db.from('email_codes').insert({ id, email, code: await sha(code) });
  if (error) return [500, { ok: false, error: 'db' }];
  const sent = await mail(email, `Код входа: ${code}`,
    `Код для входа на сайт «Саня дай сотку»: ${code}\n\nОн действует 10 минут. Если вы не входили на сайт, просто удалите это письмо.`);
  if (!sent) { await db.from('email_codes').delete().eq('id', id); return [502, { ok: false, error: 'mail' }]; }
  return [200, { ok: true, nonce }];
}
// Код из письма → данные входа. Новый адрес — новый аккаунт с отрицательным id.
export async function emailClaim(body: any, db: any, botToken: string, now = Date.now()): Promise<[number, unknown]> {
  const nonce = String(body?.nonce || ''), code = String(body?.code || '').replace(/\D/g, '');
  if (!/^[a-f0-9]{32}$/.test(nonce) || !botToken) return [400, { ok: false, error: 'bad request' }];
  const id = await sha(nonce);
  const { data: row, error } = await db.from('email_codes').select('email, code, tries, created_at').eq('id', id).maybeSingle();
  if (error) return [500, { ok: false, error: 'db' }];
  if (!row || now - Date.parse(row.created_at) > WEB_CODE_TTL * 1000) return [200, { ok: false, error: 'expired' }];
  if (row.tries >= WEB_TRIES) return [200, { ok: false, error: 'tries' }];
  if (code.length !== 6 || await sha(code) !== row.code) { await db.from('email_codes').update({ tries: row.tries + 1 }).eq('id', id); return [200, { ok: false, error: 'code' }]; }
  await db.from('email_codes').delete().eq('id', id);
  let { data: acc, error: aerr } = await db.from('web_accounts').select('uid').eq('email', row.email).maybeSingle();
  if (aerr) return [500, { ok: false, error: 'db' }];
  if (!acc) {
    const { data: uid, error: uerr } = await db.rpc('web_uid');
    if (uerr || !uid) return [500, { ok: false, error: 'db' }];
    const { error: ierr } = await db.from('web_accounts').insert({ email: row.email, uid });
    // одновременный первый вход с того же адреса: берём уже созданный аккаунт
    if (ierr) ({ data: acc } = await db.from('web_accounts').select('uid').eq('email', row.email).maybeSingle());
    else acc = { uid };
    if (!acc) return [500, { ok: false, error: 'db' }];
  }
  const t = Math.floor(now / 1000);
  let first_name = '';
  if (Number(acc.uid) > 0) {
    const { data: u } = await db.from('users').select('first_name').eq('tg_id', acc.uid).maybeSingle();
    first_name = u?.first_name ?? '';
  }
  return [200, { ok: true, token: await webToken({ id: Number(acc.uid), first_name }, t, botToken, t), linked: Number(acc.uid) > 0 }];
}
// Привязка Телеграма к аккаунту сайта (route, действие tg_link).
export async function tgLink(body: any, user: TgUser, db: any, botToken: string, now = Date.now()): Promise<[number, unknown]> {
  if (!user.web || !botToken) return [400, { ok: false, error: 'bad request' }];
  if (user.id > 0) return [200, { ok: false, error: 'linked' }];
  const nonce = String(body?.nonce || ''), code = String(body?.code || '').replace(/\D/g, '');
  if (!/^[a-f0-9]{32}$/.test(nonce)) return [400, { ok: false, error: 'bad request' }];
  const id = await sha(nonce);
  const { data: row, error } = await db.from('web_logins').select('tg_id, first_name, code, tries, created_at').eq('id', id).maybeSingle();
  if (error) return [500, { ok: false, error: 'db' }];
  if (!row) return [200, { ok: false, error: 'pending' }];
  if (now - Date.parse(row.created_at) > WEB_CODE_TTL * 1000) { await db.from('web_logins').delete().eq('id', id); return [200, { ok: false, error: 'expired' }]; }
  if (row.tries >= WEB_TRIES) return [200, { ok: false, error: 'tries' }];
  if (!code || code !== row.code) { await db.from('web_logins').update({ tries: row.tries + 1 }).eq('id', id); return [200, { ok: false, error: 'code' }]; }
  await db.from('web_logins').delete().eq('id', id);
  const tg = Number(row.tg_id);
  // этот Телеграм уже привязан к другой почте — второй аккаунт сайта к нему не привязываем
  const { data: other, error: oerr } = await db.from('web_accounts').select('email').eq('uid', tg).maybeSingle();
  if (oerr) return [500, { ok: false, error: 'db' }];
  if (other) return [200, { ok: false, error: 'taken' }];
  const { error: lerr } = await db.rpc('link_account', { p_from: user.id, p_to: tg });
  if (lerr) return [500, { ok: false, error: 'db' }];
  const { data: u } = await db.from('users').select('first_name').eq('tg_id', tg).maybeSingle();
  return [200, { ok: true, token: await webToken({ id: tg, first_name: u?.first_name || row.first_name }, user.web, botToken) }];
}
// Письмо через Yandex Cloud Postbox (API, совместимый с Amazon SES v2; подпись — статический ключ сервисного
// аккаунта с ролью postbox.sender). Секреты: POSTBOX_KEY_ID, POSTBOX_SECRET, MAIL_FROM (подтверждённый адрес).
export const postboxMail = (keyId: string, secret: string, from: string): Mail => async (to, subject, text) => {
  if (!keyId || !secret || !from) return false;
  try {
    const { AwsClient } = await import('npm:aws4fetch@1');
    const aws = new AwsClient({ accessKeyId: keyId, secretAccessKey: secret, service: 'ses', region: 'ru-central1' });
    const r = await aws.fetch('https://postbox.cloud.yandex.net/v2/email/outbound-emails', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ FromEmailAddress: from, Destination: { ToAddresses: [to] },
        Content: { Simple: { Subject: { Data: subject, Charset: 'UTF-8' }, Body: { Text: { Data: text, Charset: 'UTF-8' } } } } }),
    });
    return r.ok;
  } catch {
    return false;
  }
};

const ORIGIN = 'https://yasackowalex-cmd.github.io';
const cors = {
  'Access-Control-Allow-Origin': ORIGIN,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

// Код ДЗ для ссылки t.me/<бот>?startapp=hw_<код>: 8 символов без похожих букв и цифр.
const HW_ABC = 'abcdefghjkmnpqrstuvwxyz23456789';
function hwCode(): string {
  const b = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(b, x => HW_ABC[x % HW_ABC.length]).join('');
}
// Время из очереди сайта (unix, секунды): ответ дан без связи и дошёл позже. Не старше недели и не из будущего, иначе — сейчас.
export const whenAt = (at: unknown, now = Date.now()): string => {
  const ms = Number(at) * 1000;
  return Number.isFinite(ms) && ms > now - 7 * 864e5 && ms <= now + 60e3 ? new Date(ms).toISOString() : new Date(now).toISOString();
};
const cleanIds = (a: unknown): string[] | null =>
  Array.isArray(a) && a.length >= 1 && a.length <= 200 && a.every(x => typeof x === 'string' && x.length > 0 && x.length <= 100)
    ? [...new Set(a as string[])] : null;

// Код личной ссылки учителя: из его Telegram id и BOT_TOKEN, поэтому хранить его не нужно, а подобрать нельзя.
async function inviteCode(teacherId: number, secret: string): Promise<string> {
  return hex(await hmac(enc.encode(secret), 'invite:' + teacherId)).slice(0, 12);
}

// ---- Общая доска ----
// Ключ учителя для браузера: «<Telegram id>.<подпись>». Подпись — из BOT_TOKEN, поэтому хранить ключ не нужно.
export async function boardKey(teacherId: number, secret: string): Promise<string> {
  return teacherId + '.' + hex(await hmac(enc.encode(secret), 'board:' + teacherId)).slice(0, 40);
}
// Telegram id учителя по ключу или 0
async function boardTeacher(key: unknown, teachers: number[], secret: string): Promise<number> {
  const id = Number(String(key ?? '').split('.')[0]);
  if (!secret || !teachers.includes(id)) return 0;
  const want = await boardKey(id, secret), got = String(key);
  let diff = want.length ^ got.length;
  for (let i = 0; i < want.length; i++) diff |= want.charCodeAt(i) ^ got.charCodeAt(i);
  return diff === 0 ? id : 0;
}
const MARKS = ['pen', 'hl', 'line', 'arrow', 'rect', 'ell', 'er'];
// линия {m, c, w, p: [x, y, нажим, …]} без лишних полей; undefined — испорчена
function cleanStroke(d: any): any {
  if (d === null) return null;
  if (!d || !MARKS.includes(d.m) || !(d.w > 0 && d.w <= 100) || !Array.isArray(d.p) || !d.p.length || d.p.length > 15000 || d.p.length % 3) return undefined;
  if (!d.p.every((x: unknown) => typeof x === 'number' && Math.abs(x) < 1e6)) return undefined;
  const c = /^#[0-9a-f]{6}$/i.test(d.c) ? d.c : undefined;
  return c || d.m === 'er' ? { m: d.m, ...(c ? { c } : {}), w: d.w, p: d.p } : undefined;
}
// meta — из чего собран столбец: урок или задачи банка, экзамен, вставленные чистые листы
function cleanMeta(m: any): any {
  if (!m || typeof m !== 'object') return null;
  const blank: Record<string, number> = {};
  for (const [k, v] of Object.entries(m.blank ?? {}).slice(0, 300)) if (k.length <= 300 && Number.isInteger(v) && (v as number) > 0) blank[k] = Math.min(v as number, 50);
  return { lesson: typeof m.lesson === 'string' ? m.lesson.slice(0, 40) : null, exam: m.exam === 'ОГЭ' ? 'ОГЭ' : 'ЕГЭ', blank,
    ids: Array.isArray(m.ids) ? m.ids.filter((x: unknown) => typeof x === 'string' && x.length <= 100).slice(0, 300) : [] };
}
export async function boardRoute(body: any, db: any, teachers: number[], secret: string): Promise<[number, unknown]> {
  const bad: [number, unknown] = [400, { ok: false, error: 'bad request' }];
  const teacher = body.key ? await boardTeacher(body.key, teachers, secret) : 0;
  if (body.key && !teacher) return [403, { ok: false, error: 'forbidden' }];
  if (body.board === 'new') {
    const meta = cleanMeta(body.meta);
    if (!teacher) return [403, { ok: false, error: 'forbidden' }];
    if (!meta) return bad;
    await db.from('boards').delete().lt('updated_at', new Date(Date.now() - 90 * 864e5).toISOString());
    const id = hex(crypto.getRandomValues(new Uint8Array(16)));
    const { error } = await db.from('boards').insert({ id, teacher_id: teacher, meta });
    return error ? [500, { ok: false, error: 'db' }] : [200, { ok: true, id }];
  }
  if (body.board === 'students' || body.board === 'mark') return teacher ? classRoute(body, db, teachers, teacher) : [403, { ok: false, error: 'forbidden' }];
  const id = String(body.board);
  if (!/^[0-9a-f]{32}$/.test(id)) return bad;
  // права учителя — только на своей доске
  if (teacher) {
    const { data, error } = await db.from('boards').select('teacher_id').eq('id', id).maybeSingle();
    if (error) return [500, { ok: false, error: 'db' }];
    if (!data) return [404, { ok: false, error: 'not found' }];
    if (Number(data.teacher_id) !== teacher) return [403, { ok: false, error: 'forbidden' }];
    if (body.close) {
      const { error: e2 } = await db.from('boards').delete().eq('id', id);
      return e2 ? [500, { ok: false, error: 'db' }] : [200, { ok: true }];
    }
  }
  const by = teacher ? 't' : String(body.by ?? ''), since = Number(body.since) || 0, raw = body.ops ?? [];
  if ((!teacher && !/^s[a-z0-9]{8,20}$/.test(by)) || !Array.isArray(raw) || raw.length > 300 || !Number.isSafeInteger(since) || since < 0) return bad;
  const ops = [];
  for (const o of raw) {
    const d = cleanStroke(o?.d);
    if (d === undefined || !/^[a-z0-9]{6,24}$/.test(o.i) || typeof o.k !== 'string' || !/^(s:|t:|b:|free$)/.test(o.k) || o.k.length > 300) return bad;
    ops.push({ i: o.i, k: o.k, d });
  }
  const { data, error } = await db.rpc('board_sync', { p_id: id, p_teacher: !!teacher, p_by: by, p_since: since, p_ops: ops,
    p_meta: teacher && body.meta ? cleanMeta(body.meta) : null });
  if (error) return [500, { ok: false, error: 'db' }];
  if (!data) return [404, { ok: false, error: 'not found' }];
  return [200, { ok: true, ...data }];
}
// Работа на занятии: учитель на доске ученика отмечает итог задачи — он идёт в журнал ответов ученика.
// «Сам» — верный ответ, «с подсказкой» — частично верный (½ в доле верных, как неполный балл), «не решил» — неверный.
export const CLASS_MARKS: Record<string, [string, boolean]> = {
  self: ['занятие: сам', true], help: ['занятие: с подсказкой', false], no: ['занятие: не решил', false],
};
// время итога: не из будущего и не старше 60 дней (итог могут поправить после занятия, дата — день занятия)
const classAt = (at: unknown, now = Date.now()): string => {
  const ms = Number(at) * 1000;
  return new Date(Number.isFinite(ms) && ms > now - 60 * 864e5 && ms <= now + 60e3 ? ms : now).toISOString();
};
async function classRoute(body: any, db: any, teachers: number[], teacher: number): Promise<[number, unknown]> {
  if (body.board === 'students') {
    const { data, error } = await db.from('users').select('tg_id, first_name, last_name, grade').limit(5000);
    if (error) return [500, { ok: false, error: 'db' }];
    // свои ученики и их группы (колонка grp — миграция 010; без неё — без групп)
    let my = await db.from('my_students').select('tg_id, grp').eq('teacher_id', teacher);
    if (my.error) my = await db.from('my_students').select('tg_id').eq('teacher_id', teacher);
    const mine = new Map<number, string>((my.error ? [] : my.data ?? []).map((r: any) => [Number(r.tg_id), r.grp || '']));
    const students = (data ?? []).filter((u: any) => !teachers.includes(Number(u.tg_id))).map((u: any) =>
      [Number(u.tg_id), [u.last_name, u.first_name].filter(Boolean).join(' ') || 'Без имени', u.grade || '', mine.has(Number(u.tg_id)) ? 1 : 0, mine.get(Number(u.tg_id)) || '']);
    return [200, { ok: true, students }];
  }
  const sid = Number(body.tg_id), task = String(body.task_id ?? ''), mark = body.mark === null ? null : CLASS_MARKS[String(body.mark)];
  if (!Number.isSafeInteger(sid) || sid <= 0 || teachers.includes(sid) || !/^[\w.-]{1,100}$/.test(task) || mark === undefined) return [400, { ok: false, error: 'bad request' }];
  const { data: u, error: ue } = await db.from('users').select('tg_id').eq('tg_id', sid).maybeSingle();
  if (ue) return [500, { ok: false, error: 'db' }];
  if (!u) return [404, { ok: false, error: 'not found' }];
  const { error: de } = await db.from('attempts').delete().eq('tg_id', sid).eq('task_id', task).like('answer', 'занятие:%');
  if (de) return [500, { ok: false, error: 'db' }];
  if (mark) {
    const { error } = await db.from('attempts').insert({ tg_id: sid, task_id: task, answer: mark[0], correct: mark[1], created_at: classAt(body.at) });
    if (error) return [500, { ok: false, error: 'db' }];
  }
  return [200, { ok: true }];
}

// Открытые ключи проекта для Realtime: браузеры обмениваются записями напрямую, не дожидаясь базы.
// Эти ключи рассчитаны на браузер, к таблицам они доступа не дают (RLS без политик).
export function publicKeys(anon = '', publishable = ''): string[] {
  let more: unknown[] = [];
  try { more = Object.values(JSON.parse(publishable || '{}')); } catch { /* старый проект: только anon */ }
  return [anon, ...more].filter((k): k is string => typeof k === 'string' && k.length > 20);
}

// Действия после проверки подписи. db — клиент Supabase с сервисным ключом.
// Supabase отдаёт не больше 1000 строк за запрос, поэтому длинные списки (попытки) читаем страницами.
// make() строит запрос заново для каждой страницы; порядок в нём должен быть однозначным (по id).
async function pages(make: () => any, max = 200000): Promise<{ data: any[] | null; error: unknown }> {
  const out: any[] = [];
  for (let from = 0; from < max; from += 1000) {
    const { data, error } = await make().range(from, from + 999);
    if (error) return { data: null, error };
    out.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }
  return { data: out, error: null };
}

// ---- Фото решений 2 части: закрытое хранилище part2 (миграция 016), путь <ученик>/<задача>/<имя>.jpg ----
// Ссылки на фото подписанные и живут сутки: кабинет и прогресс запрашивают их заново при каждом открытии.
const PHOTO_BUCKET = 'part2', PHOTO_MAX = 4, PHOTO_BYTES = 3 * 1024 * 1024;
const PHOTO_NAME = /^[a-z0-9]{6,20}\.jpg$/;
const photoPath = (tg_id: number | string, task_id: string, name: string) => `${tg_id}/${task_id.replace(/[^\w.-]/g, '_')}/${name}`;
const photoPaths = (tg_id: number | string, task_id: string, photos: unknown) =>
  Array.isArray(photos) ? photos.map(n => photoPath(tg_id, task_id, String(n))) : [];
const photoList = (tg_id: number | string, task_id: string, photos: string[], urls: Record<string, string>) =>
  photos.map(n => [n, urls[photoPath(tg_id, task_id, n)] || null]);
// JPEG из base64 (сайт сжимает фото до 1600 px); не JPEG или слишком большой — null
export function jpegBytes(b64: unknown): Uint8Array | null {
  if (typeof b64 !== 'string' || b64.length > PHOTO_BYTES * 4 / 3 + 4) return null;
  try {
    const bin = atob(b64.replace(/^data:image\/jpeg;base64,/, ''));
    if (bin.length < 100 || bin.charCodeAt(0) !== 0xff || bin.charCodeAt(1) !== 0xd8) return null;
    return Uint8Array.from(bin, c => c.charCodeAt(0));
  } catch {
    return null;
  }
}
// загрузить фото; хранилища ещё нет (миграция 016 не выполнена) — создаём его и пробуем снова
async function photoPut(db: any, path: string, bytes: Uint8Array): Promise<boolean> {
  const up = () => db.storage.from(PHOTO_BUCKET).upload(path, bytes, { contentType: 'image/jpeg', upsert: false });
  let { error } = await up();
  if (error && /not.?found/i.test(String(error.message || error.error || ''))) {
    await db.storage.createBucket(PHOTO_BUCKET, { public: false, fileSizeLimit: PHOTO_BYTES, allowedMimeTypes: ['image/jpeg'] });
    ({ error } = await up());
  }
  return !error;
}
// Автоочистка (миграция 017): фото в хранилище больше 850 МБ (бесплатно 1 ГБ) — удаляем старые до 700 МБ,
// сначала у проверенных задач. Имена убираем и из part2 (вместе с пометками), балл учителя остаётся.
// Без миграции 017 ничего не делаем. keep — только что загруженное фото, его не трогаем.
const TRIM_MAX = 850 * 1024 * 1024, TRIM_TO = 700 * 1024 * 1024;
export async function photoTrim(db: any, keep: string): Promise<number> {
  const { data, error } = await db.rpc('part2_photo_trim', { p_max: TRIM_MAX, p_target: TRIM_TO });
  if (error || !Array.isArray(data) || !data.length) return 0;
  const paths = data.map((r: any) => typeof r === 'string' ? r : r.part2_photo_trim).filter((p: unknown) => typeof p === 'string' && p !== keep);
  const byRow = new Map<string, Set<string>>();
  for (const p of paths) {
    const [tg, task, name] = p.split('/');
    if (!name) continue;
    const k = tg + '/' + task;
    (byRow.get(k) ?? byRow.set(k, new Set()).get(k)!).add(name);
  }
  for (const [k, names] of byRow) {
    const [tg, task] = k.split('/');
    const { data: rows } = await db.from('part2').select('task_id, photos, marks').eq('tg_id', Number(tg));
    for (const r of rows ?? []) {
      if (r.task_id.replace(/[^\w.-]/g, '_') !== task || !Array.isArray(r.photos)) continue;
      const photos = r.photos.filter((n: string) => !names.has(n));
      if (photos.length === r.photos.length) continue;
      const marks = r.marks && typeof r.marks === 'object' ? Object.fromEntries(Object.entries(r.marks).filter(([n]) => !names.has(n))) : null;
      await db.from('part2').update({ photos: photos.length ? photos : null, marks: marks && Object.keys(marks).length ? marks : null })
        .eq('tg_id', Number(tg)).eq('task_id', r.task_id);
    }
  }
  for (let i = 0; i < paths.length; i += 100) await db.storage.from(PHOTO_BUCKET).remove(paths.slice(i, i + 100));
  return paths.length;
}
async function photoUrls(db: any, paths: string[]): Promise<Record<string, string>> {
  const out: Record<string, string> = {};
  for (let i = 0; i < paths.length; i += 500) {
    const { data } = await db.storage.from(PHOTO_BUCKET).createSignedUrls(paths.slice(i, i + 500), 86400);
    for (const r of data ?? []) if (r && r.path && r.signedUrl) out[r.path] = r.signedUrl;
  }
  return out;
}
// пометки учителя: {имя фото: [[цвет #rrggbb, толщина 1…40, [x, y, …] целые 0…10000]]}; испорчены — undefined, пусто — null
export function cleanMarks(m: unknown): Record<string, unknown[]> | null | undefined {
  if (m === null) return null;
  if (!m || typeof m !== 'object' || Array.isArray(m) || JSON.stringify(m).length > 400000) return undefined;
  const out: Record<string, unknown[]> = {};
  for (const [name, list] of Object.entries(m as Record<string, unknown>)) {
    if (!PHOTO_NAME.test(name) || !Array.isArray(list) || list.length > 2000) return undefined;
    const ok = list.every(s => Array.isArray(s) && s.length === 3 && /^#[0-9a-f]{6}$/i.test(String(s[0])) &&
      Number.isFinite(s[1]) && s[1] >= 1 && s[1] <= 40 && Array.isArray(s[2]) && s[2].length >= 2 && s[2].length % 2 === 0 &&
      s[2].every((v: unknown) => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 10000));
    if (!ok) return undefined;
    if (list.length) out[name] = list;
  }
  return Object.keys(out).length ? out : null;
}

// «Свой» ученик: есть в my_students у какого-нибудь учителя. Им 2 часть проверяет учитель (фото, без самооценки),
// остальным фото сдавать нельзя. Без таблицы my_students (миграция 006) — все свои, как в кабинете.
async function isMine(db: any, tg_id: number, isTeacher: boolean): Promise<boolean> {
  if (isTeacher) return true;
  const { data, error } = await db.from('my_students').select('tg_id').eq('tg_id', tg_id).limit(1);
  return !!error || (Array.isArray(data) && data.length > 0);
}

// Балл учителя за задачу 2 части пробника: последний пробник ученика с этой задачей получает разницу
// с прежним баллом (самооценкой или прошлым баллом учителя). Сайт ученика при следующей записи пробника
// тоже берёт балл учителя (web/exam.js), так что итог не откатится.
export async function examAdjust(db: any, tg_id: number, task_id: string, delta: number): Promise<boolean> {
  if (!delta) return false;
  const { data: ex, error } = await db.from('exams').select('finished_at, p1, p2').eq('tg_id', tg_id)
    .contains('task_ids', [task_id]).order('finished_at', { ascending: false }).limit(1).maybeSingle();
  if (error || !ex) return false;
  const p2 = Math.max(0, Math.min(17, ex.p2 + delta));
  const { error: e2 } = await db.from('exams').update({ p2, score: ex.p1 + p2, updated_at: new Date().toISOString() })
    .eq('tg_id', tg_id).eq('finished_at', ex.finished_at);
  return !e2;
}

// teachers — Telegram id учителей из секрета TEACHER_IDS (через запятую); secret — BOT_TOKEN, ключ для кодов ссылок.
// send — отправка сообщения от бота (в тестах её нет: тогда уведомлений о ДЗ не шлём).
export type Send = (id: number, text: string, button: { text: string; url?: string; web_app?: { url: string } }) => Promise<boolean>;
export async function route(body: any, user: TgUser, db: any, teachers: number[] = [], secret = '', send?: Send): Promise<[number, unknown]> {
  const action = body.action || 'login';
  const isTeacher = teachers.includes(user.id);

  if (action === 'login') {
    // Храним только Telegram id, имя, а после анкеты фамилию и класс (минимум персональных данных).
    // Имя из Телеграма берём только при первом входе, чтобы не затирать исправленное учителем.
    const now = new Date().toISOString();
    const { data: known, error: kerr } = await db.from('users').select('tg_id').eq('tg_id', user.id).maybeSingle();
    if (kerr) return [500, { ok: false, error: 'db' }];
    const { error } = known
      ? await db.from('users').update({ last_seen_at: now }).eq('tg_id', user.id)
      : await db.from('users').insert({ tg_id: user.id, first_name: user.first_name ?? '', last_seen_at: now });
    if (error) return [500, { ok: false, error: 'db' }];
    // Фамилия и класс — анкета ученика для учителя. Если столбцов ещё нет (миграция 002 не выполнена),
    // profile: null, и сайт анкету не показывает.
    const { data: prof, error: perr } = await db.from('users').select('first_name, last_name, grade').eq('tg_id', user.id).maybeSingle();
    const profile = perr ? null : { first_name: prof?.first_name ?? '', last_name: prof?.last_name ?? '', grade: prof?.grade ?? '' };
    // на сайте (user.web) — почта аккаунта, чтобы показать её в шапке
    let email = '';
    if (user.web) {
      const { data: acc } = await db.from('web_accounts').select('email').eq('uid', user.id).maybeSingle();
      email = acc?.email ?? '';
    }
    return [200, { ok: true, user: { id: user.id, first_name: user.first_name ?? '' }, profile, teacher: isTeacher, ...(user.web ? { email } : {}) }];
  }

  // продление входа на сайт: те же данные с новым auth_date (первый вход прежний — через WEB_MAX войти заново)
  if (action === 'web_refresh') {
    if (!user.web || !secret) return [400, { ok: false, error: 'bad request' }];
    return [200, { ok: true, token: await webToken(user, user.web, secret) }];
  }
  if (action === 'tg_link') return tgLink(body, user, db, secret);

  if (action === 'profile') {
    const last_name = String(body.last_name ?? '').trim().replace(/\s+/g, ' ');
    const grade = String(body.grade ?? '').trim().replace(/\s+/g, '').toUpperCase();
    if (!last_name || last_name.length > 50 || !grade || grade.length > 10) return [400, { ok: false, error: 'bad request' }];
    // имя спрашивает только сайт (у аккаунта без Телеграма его нет)
    const first_name = String(body.first_name ?? '').trim().replace(/\s+/g, ' ');
    if (first_name.length > 50) return [400, { ok: false, error: 'bad request' }];
    const { error } = await db.from('users').update({ last_name, grade, ...(first_name ? { first_name } : {}) }).eq('tg_id', user.id);
    if (error) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true, profile: { last_name, grade } }];
  }

  if (action === 'board_key') {
    if (!isTeacher || !secret) return [403, { ok: false, error: 'forbidden' }];
    return [200, { ok: true, key: await boardKey(user.id, secret) }];
  }

  if (action === 'attempt') {
    const task_id = String(body.task_id || '').slice(0, 100);
    const answer = String(body.answer ?? '').slice(0, 200);
    if (!task_id || typeof body.correct !== 'boolean') return [400, { ok: false, error: 'bad request' }];
    const { error } = await db.from('attempts').insert({ tg_id: user.id, task_id, answer, correct: body.correct, created_at: whenAt(body.at) });
    if (error) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true }];
  }

  if (action === 'progress') {
    const { data, error } = await pages(() => db.from('attempts').select('task_id, correct, answer, created_at').eq('tg_id', user.id)
      .order('id', { ascending: false }));
    if (error) return [500, { ok: false, error: 'db' }];
    const tasks: Record<string, { n: number; ok: number }> = {};
    // у неверных ответов четвёртым элементом сам ответ: по нему сайт видит частично верные (1 балл из 2)
    const log: ([string, number, number] | [string, number, number, string])[] = [];
    for (const r of data ?? []) {
      const t = (tasks[r.task_id] ??= { n: 0, ok: 0 });
      t.n++;
      if (r.correct) t.ok++;
      const ts = Math.floor(Date.parse(r.created_at) / 1000) || 0;
      log.push(r.correct ? [r.task_id, 1, ts] : [r.task_id, 0, ts, String(r.answer ?? '').slice(0, 40)]);
    }
    // избранное; если таблицы ещё нет (не выполнен favorites.sql), прогресс отдаётся без него
    const f = await pages(() => db.from('favorites').select('task_id').eq('tg_id', user.id)
      .order('created_at', { ascending: false }).order('task_id'));
    const fav = f.error ? null : (f.data ?? []).map(r => r.task_id);
    // открытые подсказки и ответы (для звёзд за ДЗ); без таблицы reveals — null
    const rv = await pages(() => db.from('reveals').select('task_id, kind, created_at').eq('tg_id', user.id).order('id', { ascending: false }));
    const reveals = rv.error ? null : (rv.data ?? []).map(r => [r.task_id, r.kind, Math.floor(Date.parse(r.created_at) / 1000) || 0]);
    // ответы и баллы за 2 часть; без таблицы part2 (миграция 008) — null
    // фото решений и пометки учителя (миграция 016); без них — прежние пять полей
    let p2r = await pages(() => db.from('part2').select('task_id, answer, self_score, teacher_score, max_score, photos, marks').eq('tg_id', user.id));
    if (p2r.error) p2r = await pages(() => db.from('part2').select('task_id, answer, self_score, teacher_score, max_score').eq('tg_id', user.id));
    const p2urls = p2r.error ? {} : await photoUrls(db, (p2r.data ?? []).flatMap((r: any) => photoPaths(user.id, r.task_id, r.photos)));
    const p2 = p2r.error ? null : (p2r.data ?? []).map((r: any) => {
      const e = [r.task_id, r.answer, r.self_score, r.teacher_score, r.max_score];
      return Array.isArray(r.photos) && r.photos.length ? [...e, photoList(user.id, r.task_id, r.photos, p2urls), r.marks || null] : e;
    });
    // достижения и псевдоним (миграция 011; без неё — null) и итоги пробников (для достижений за пробники)
    const { data: me, error: me_e } = await db.from('users').select('ach, nick').eq('tg_id', user.id).maybeSingle();
    const ach = me_e ? null : (me?.ach ?? []), nick = me_e ? null : (me?.nick ?? null);
    // пробники, внесённые учителем (миграция 014), — с названием и экзаменом; без миграции — прежний список
    const exSel = (cols: string) => db.from('exams').select(cols).eq('tg_id', user.id).order('finished_at', { ascending: false }).limit(1000);
    let { data: exr, error: ex_e } = await exSel('finished_at, score, graded, p1, p2, task_ids, source, kind, title');
    if (ex_e) ({ data: exr, error: ex_e } = await exSel('finished_at, score, graded, p1, p2, task_ids'));
    // состав задач нужен сайту, чтобы отличить пробник ОГЭ (22 задания) от ЕГЭ и узнать номер варианта;
    // у внесённых учителем седьмой элемент — где писали, восьмой — экзамен
    const exams = ex_e ? null : (exr ?? []).map((r: any) => {
      const e = [Math.floor(Date.parse(r.finished_at) / 1000) || 0, r.score, r.graded, r.p1, r.p2, r.task_ids ?? []];
      return r.source === 'ext' ? [...e, r.title || '', r.kind || 'ЕГЭ'] : e;
    });
    // напоминания бота о серии (миграция 012); без неё — null, и сайт выключатель не показывает
    const { data: rm, error: rm_e } = await db.from('users').select('remind').eq('tg_id', user.id).maybeSingle();
    const remind = rm_e ? null : rm?.remind !== false;
    // оформление и награды (миграция 013); без неё ключа skin в ответе нет, и сайт хранит их только в браузере
    const { data: sk, error: sk_e } = await db.from('users').select('skin').eq('tg_id', user.id).maybeSingle();
    const out: Record<string, unknown> = { ok: true, tasks, log, fav, reveals, p2, ach, nick, exams, remind, mine: await isMine(db, user.id, isTeacher) };
    if (!sk_e) out.skin = sk?.skin ?? null;
    return [200, out];
  }

  if (action === 'p2_submit') {
    const task_id = String(body.task_id || '').slice(0, 100), answer = String(body.answer ?? '').trim().slice(0, 2000);
    const max = Number(body.max);
    if (!task_id || !answer || !Number.isInteger(max) || max < 1 || max > 4) return [400, { ok: false, error: 'bad request' }];
    const { error } = await db.from('part2').upsert({ tg_id: user.id, task_id, answer, max_score: max, self_score: null,
      teacher_score: null, checked_at: null, updated_at: new Date().toISOString() }, { onConflict: 'tg_id,task_id' });
    if (error) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true }];
  }

  if (action === 'p2_self') {
    const task_id = String(body.task_id || '').slice(0, 100), score = Number(body.score);
    if (!task_id || !Number.isInteger(score) || score < 0 || score > 4) return [400, { ok: false, error: 'bad request' }];
    const { data, error } = await db.from('part2').update({ self_score: score }).eq('tg_id', user.id).eq('task_id', task_id)
      .gte('max_score', score).select('task_id');
    if (error) return [500, { ok: false, error: 'db' }];
    if (!data || !data.length) return [404, { ok: false, error: 'not found' }];
    return [200, { ok: true }];
  }

  if (action === 'p2_grade') {
    if (!isTeacher) return [403, { ok: false, error: 'forbidden' }];
    const tg_id = Number(body.tg_id), task_id = String(body.task_id || '').slice(0, 100), score = Number(body.score);
    if (!Number.isSafeInteger(tg_id) || tg_id <= 0 || !task_id || !Number.isInteger(score) || score < 0 || score > 4) {
      return [400, { ok: false, error: 'bad request' }];
    }
    const upd: Record<string, unknown> = { teacher_score: score, checked_at: new Date().toISOString() };
    if (body.marks !== undefined) {
      const marks = cleanMarks(body.marks);
      if (marks === undefined) return [400, { ok: false, error: 'bad request' }];
      upd.marks = marks;
    }
    // прежние баллы и ответ: ответ пробника — балл учителя заменяет в итоге пробника прежний (свой или учителя)
    const { data: was } = await db.from('part2').select('answer, self_score, teacher_score').eq('tg_id', tg_id).eq('task_id', task_id).maybeSingle();
    const { data, error } = await db.from('part2').update(upd)
      .eq('tg_id', tg_id).eq('task_id', task_id).gte('max_score', score).select('max_score');
    if (error) return [500, { ok: false, error: 'db' }];
    if (!data || !data.length) return [404, { ok: false, error: 'not found' }];
    if (was && /\(пробник\)\s*$/.test(String(was.answer || ''))) {
      const delta = score - (was.teacher_score ?? was.self_score ?? 0);
      await examAdjust(db, tg_id, task_id, delta);
    }
    // балл учителя — последняя попытка ученика по задаче: от неё считаются освоение номера и прогноз
    const max = data[0].max_score;
    const { error: e2 } = await db.from('attempts').insert({ tg_id, task_id, answer: `учитель: балл ${score} из ${max}`, correct: score === max });
    if (e2) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true }];
  }

  if (action === 'p2_photo') {
    const task_id = String(body.task_id || '').slice(0, 100), max = Number(body.max);
    const bytes = jpegBytes(body.img);
    if (!task_id || !Number.isInteger(max) || max < 1 || max > 4) return [400, { ok: false, error: 'bad request' }];
    if (!bytes) return [400, { ok: false, error: 'image' }];
    // фото сдают только ученики учителя (отмечены «своими» или пришли по его ссылке); учителю можно для проверки
    // фото лежат по пути <tg_id>/…: у аккаунта сайта без Телеграма id сменится при привязке
    if (user.id < 0) return [403, { ok: false, error: 'link tg' }];
    if (!await isMine(db, user.id, isTeacher)) return [403, { ok: false, error: 'not mine' }];
    const { data: row, error: e1 } = await db.from('part2').select('photos').eq('tg_id', user.id).eq('task_id', task_id).maybeSingle();
    if (e1) return [500, { ok: false, error: 'db' }];
    const old: string[] = Array.isArray(row?.photos) ? row.photos : [];
    if (old.length >= PHOTO_MAX) return [400, { ok: false, error: 'too many' }];
    const name = `${Date.now().toString(36)}${hwCode().slice(0, 4)}.jpg`;
    if (!await photoPut(db, photoPath(user.id, task_id, name), bytes)) return [500, { ok: false, error: 'storage' }];
    const photos = [...old, name], now = new Date().toISOString();
    // ответ к фото (пробник присылает свой ответ с пометкой «(пробник)», чтобы учитель видел, откуда задача)
    const ans = typeof body.answer === 'string' && body.answer.trim() ? body.answer.trim().slice(0, 2000) : null;
    // новое фото — задача снова ждёт проверки; ответа ещё не было — сдаём прочерк, как при балле без ответа
    const { error } = row
      ? await db.from('part2').update({ photos, teacher_score: null, checked_at: null, updated_at: now, ...(ans ? { answer: ans } : {}) })
        .eq('tg_id', user.id).eq('task_id', task_id)
      : await db.from('part2').insert({ tg_id: user.id, task_id, answer: ans || '—', max_score: max, photos, updated_at: now });
    if (error) { await db.storage.from(PHOTO_BUCKET).remove([photoPath(user.id, task_id, name)]); return [500, { ok: false, error: 'db' }]; }
    await photoTrim(db, photoPath(user.id, task_id, name));
    const urls = await photoUrls(db, photoPaths(user.id, task_id, photos));
    return [200, { ok: true, photos: photoList(user.id, task_id, photos, urls) }];
  }

  if (action === 'p2_photo_del') {
    const task_id = String(body.task_id || '').slice(0, 100), name = String(body.name || '');
    if (!task_id || !PHOTO_NAME.test(name)) return [400, { ok: false, error: 'bad request' }];
    const { data: row, error: e1 } = await db.from('part2').select('photos, marks').eq('tg_id', user.id).eq('task_id', task_id).maybeSingle();
    if (e1) return [500, { ok: false, error: 'db' }];
    const old: string[] = Array.isArray(row?.photos) ? row.photos : [];
    if (!old.includes(name)) return [404, { ok: false, error: 'not found' }];
    const marks = row.marks && typeof row.marks === 'object' ? { ...row.marks } : null;
    if (marks) delete marks[name];
    const photos = old.filter(x => x !== name);
    const { error } = await db.from('part2').update({ photos, marks: marks && Object.keys(marks).length ? marks : null })
      .eq('tg_id', user.id).eq('task_id', task_id);
    if (error) return [500, { ok: false, error: 'db' }];
    await db.storage.from(PHOTO_BUCKET).remove([photoPath(user.id, task_id, name)]);
    return [200, { ok: true }];
  }

  if (action === 'reveal') {
    const task_id = String(body.task_id || '').slice(0, 100);
    if (!task_id || !['hint', 'answer'].includes(body.kind)) return [400, { ok: false, error: 'bad request' }];
    const { error } = await db.from('reveals').insert({ tg_id: user.id, task_id, kind: body.kind, created_at: whenAt(body.at) });
    if (error) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true }];
  }

  // ---- Ошибка в задаче: ученик сообщает, учитель видит в кабинете и отмечает «Исправлено» ----
  if (action === 'report') {
    const task_id = String(body.task_id || '').slice(0, 100), text = String(body.text || '').trim().slice(0, 1000);
    const answer = body.answer == null ? null : String(body.answer).slice(0, 200);
    if (!task_id || !text) return [400, { ok: false, error: 'bad request' }];
    // не больше 20 сообщений за сутки от одного ученика
    const day = new Date(Date.now() - 86400000).toISOString();
    const { count } = await db.from('reports').select('id', { count: 'exact', head: true }).eq('tg_id', user.id).gte('created_at', day);
    if ((count ?? 0) >= 20) return [429, { ok: false, error: 'too many' }];
    const { error } = await db.from('reports').insert({ tg_id: user.id, task_id, text, answer });
    if (error) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true }];
  }
  if (action === 'report_resolve') {
    if (!isTeacher) return [403, { ok: false, error: 'forbidden' }];
    const id = Number(body.id);
    if (!Number.isSafeInteger(id) || id <= 0 || typeof body.on !== 'boolean') return [400, { ok: false, error: 'bad request' }];
    const { error } = await db.from('reports').update({ resolved_at: body.on ? new Date().toISOString() : null }).eq('id', id);
    if (error) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true }];
  }

  if (action === 'fav_set') {
    const task_id = String(body.task_id || '').slice(0, 100);
    if (!task_id || typeof body.on !== 'boolean') return [400, { ok: false, error: 'bad request' }];
    const { error } = body.on
      ? await db.from('favorites').upsert({ tg_id: user.id, task_id }, { onConflict: 'tg_id,task_id', ignoreDuplicates: true })
      : await db.from('favorites').delete().eq('tg_id', user.id).eq('task_id', task_id);
    if (error) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true }];
  }

  // ---- Домашние задания ----
  if (action === 'hw_create') {
    if (!isTeacher) return [403, { ok: false, error: 'forbidden' }];
    const title = String(body.title ?? '').trim().slice(0, 100) || 'Домашнее задание';
    const task_ids = cleanIds(body.task_ids);
    if (!task_ids) return [400, { ok: false, error: 'bad request' }];
    // tg_ids — ученики, которым ДЗ задано сразу (без ссылки); только существующие ученики
    const want = Array.isArray(body.tg_ids) ? [...new Set(body.tg_ids.map(Number))].filter(n => Number.isSafeInteger(n) && n > 0) : [];
    if (want.length > 300) return [400, { ok: false, error: 'bad request' }];
    const id = hwCode();
    const { error } = await db.from('homework').insert({ id, title, task_ids, teacher_id: user.id });
    if (error) return [500, { ok: false, error: 'db' }];
    let assigned = 0;
    if (want.length) {
      const { data: us, error: e2 } = await db.from('users').select('tg_id').in('tg_id', want);
      if (e2) return [500, { ok: false, error: 'db' }];
      const rows = (us ?? []).map((u: any) => ({ hw_id: id, tg_id: Number(u.tg_id) }));
      if (rows.length) {
        const { error: e3 } = await db.from('homework_students').upsert(rows, { onConflict: 'hw_id,tg_id', ignoreDuplicates: true });
        if (e3) return [500, { ok: false, error: 'db' }];
      }
      assigned = rows.length;
      // уведомление в боте с кнопкой, которая открывает это ДЗ; notified — сколько сообщений дошло
      if (send && rows.length) {
        const text = `📚 Новое домашнее задание: «${title}», задач: ${task_ids.length}.`;
        const btn = { text: 'Открыть ДЗ', url: `https://t.me/${BOT}?startapp=hw_${id}` };
        const notified = await sendAll(rows.map((r: any) => r.tg_id), to => send(to, text, btn));
        return [200, { ok: true, hw: { id, title, task_ids }, assigned, notified }];
      }
    }
    return [200, { ok: true, hw: { id, title, task_ids }, assigned }];
  }

  if (action === 'hw_open') {
    // ученик открыл ссылку на ДЗ: запоминаем, что ДЗ у него есть, и он становится учеником этого учителя
    const id = String(body.id ?? '').slice(0, 20);
    const { data: hw, error } = await db.from('homework').select('id, title, task_ids, created_at, teacher_id').eq('id', id).maybeSingle();
    if (error) return [500, { ok: false, error: 'db' }];
    if (!hw) return [404, { ok: false, error: 'not found' }];
    const { error: e2 } = await db.from('homework_students').upsert({ hw_id: id, tg_id: user.id }, { onConflict: 'hw_id,tg_id' });
    if (e2) return [500, { ok: false, error: 'db' }];
    if (Number(hw.teacher_id) !== user.id) await addMine(db, Number(hw.teacher_id), user.id, 'hw');
    const { teacher_id: _, ...out } = hw;
    return [200, { ok: true, hw: out }];
  }

  if (action === 'join') {
    // личная ссылка учителя: код сверяем с каждым учителем из TEACHER_IDS
    const code = String(body.code ?? '');
    for (const t of teachers) {
      if (t === user.id || !secret || code !== await inviteCode(t, secret)) continue;
      const ok = await addMine(db, t, user.id, 'link');
      return ok ? [200, { ok: true }] : [500, { ok: false, error: 'db' }];
    }
    return [404, { ok: false, error: 'not found' }];
  }

  if (action === 'my_group') {
    // группа ученика у этого учителя (пустая — без группы); ученик с группой — «свой»
    if (!isTeacher) return [403, { ok: false, error: 'forbidden' }];
    const tg_id = Number(body.tg_id), grp = String(body.grp ?? '').trim().slice(0, 40) || null;
    if (!Number.isSafeInteger(tg_id) || tg_id <= 0) return [400, { ok: false, error: 'bad request' }];
    if (!await addMine(db, user.id, tg_id, 'manual')) return [500, { ok: false, error: 'db' }];
    const { error } = await db.from('my_students').update({ grp }).eq('teacher_id', user.id).eq('tg_id', tg_id);
    if (error) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true }];
  }
  if (action === 'my_set') {
    if (!isTeacher) return [403, { ok: false, error: 'forbidden' }];
    const tg_id = Number(body.tg_id);
    if (!Number.isSafeInteger(tg_id) || tg_id <= 0 || typeof body.on !== 'boolean') return [400, { ok: false, error: 'bad request' }];
    if (body.on) {
      if (!await addMine(db, user.id, tg_id, 'manual')) return [500, { ok: false, error: 'db' }];
    } else {
      const { error } = await db.from('my_students').delete().eq('teacher_id', user.id).eq('tg_id', tg_id);
      if (error) return [500, { ok: false, error: 'db' }];
    }
    return [200, { ok: true }];
  }

  if (action === 'student_set') {
    if (!isTeacher) return [403, { ok: false, error: 'forbidden' }];
    const tg_id = Number(body.tg_id);
    const clean = (v: unknown) => String(v ?? '').trim().replace(/\s+/g, ' ');
    const last_name = clean(body.last_name), first_name = clean(body.first_name);
    const grade = clean(body.grade).replace(/\s+/g, '').toUpperCase();
    if (!Number.isSafeInteger(tg_id) || tg_id <= 0 || !(last_name || first_name) ||
        last_name.length > 50 || first_name.length > 50 || grade.length > 10) return [400, { ok: false, error: 'bad request' }];
    const { data, error } = await db.from('users').update({ last_name, first_name, grade }).eq('tg_id', tg_id).select('tg_id');
    if (error) return [500, { ok: false, error: 'db' }];
    if (!data || !data.length) return [404, { ok: false, error: 'not found' }];
    return [200, { ok: true, student: { tg_id, last_name, first_name, grade } }];
  }

  if (action === 'exam_ext_add') {
    // учитель вносит пробник, написанный не в приложении (миграция 014): дата (ГГГГ-ММ-ДД), экзамен, где писали,
    // баллы за части (p1, p2) или только итог (score, первичный)
    if (!isTeacher) return [403, { ok: false, error: 'forbidden' }];
    const tg_id = Number(body.tg_id), kind = body.kind === 'ОГЭ' ? 'ОГЭ' : body.kind === 'ЕГЭ' ? 'ЕГЭ' : '';
    const [m1, m2] = kind === 'ОГЭ' ? [23, 16] : [28, 17];
    const int = (v: unknown, max: number) => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= max;
    const parts = body.p1 !== null && body.p1 !== undefined;
    const title = String(body.title ?? '').trim().replace(/\s+/g, ' ').slice(0, 60);
    const date = String(body.date ?? '');
    const t = Date.parse(date + 'T12:00:00Z');
    if (!Number.isSafeInteger(tg_id) || tg_id <= 0 || !kind || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !(t > Date.UTC(2020, 0, 1)) || t > Date.now() + 864e5 ||
      (parts ? !int(body.p1, m1) || !int(body.p2, m2) : !int(body.score, m1 + m2))) return [400, { ok: false, error: 'bad request' }];
    const score = parts ? (body.p1 as number) + (body.p2 as number) : body.score as number;
    // время — полдень дня пробника плюс случайные секунды: ключ (tg_id, finished_at) не совпадёт с другим пробником того же дня
    const finished_at = new Date(t + Math.floor(Math.random() * 3600) * 1000).toISOString();
    const { error } = await db.from('exams').insert({
      tg_id, finished_at, task_ids: [], p1: parts ? body.p1 : null, p2: parts ? body.p2 : null, graded: true, score,
      source: 'ext', kind, title: title || null, added_by: user.id, updated_at: new Date().toISOString(),
    });
    if (error) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true, exam: { tg_id, finished_at, task_ids: [], p1: parts ? body.p1 : null, p2: parts ? body.p2 : null,
      graded: true, score, source: 'ext', kind, title: title || null } }];
  }

  if (action === 'exam_ext_del') {
    // удалить внесённый учителем пробник (пробники приложения так не удаляются)
    if (!isTeacher) return [403, { ok: false, error: 'forbidden' }];
    const tg_id = Number(body.tg_id), fin = String(body.finished_at ?? '');
    if (!Number.isSafeInteger(tg_id) || !(Date.parse(fin) > 0)) return [400, { ok: false, error: 'bad request' }];
    const { error } = await db.from('exams').delete().eq('tg_id', tg_id).eq('finished_at', new Date(fin).toISOString()).eq('source', 'ext');
    if (error) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true }];
  }

  if (action === 'hw_list') {
    // ученику — его ДЗ, учителю — ещё и заданные им
    const { data: links, error } = await db.from('homework_students').select('hw_id').eq('tg_id', user.id);
    if (error) return [500, { ok: false, error: 'db' }];
    const ids = (links ?? []).map((r: any) => r.hw_id);
    let mine: any[] = [];
    if (ids.length) {
      const { data, error: e2 } = await db.from('homework').select('id, title, task_ids, created_at').in('id', ids);
      if (e2) return [500, { ok: false, error: 'db' }];
      mine = data ?? [];
    }
    let given: any[] = [];
    if (isTeacher) {
      const { data, error: e3 } = await db.from('homework').select('id, title, task_ids, created_at').eq('teacher_id', user.id);
      if (e3) return [500, { ok: false, error: 'db' }];
      given = data ?? [];
    }
    const byDate = (a: any, b: any) => String(b.created_at).localeCompare(String(a.created_at));
    return [200, { ok: true, mine: mine.sort(byDate), given: given.sort(byDate) }];
  }

  if (action === 'hw_report') {
    // учителю: по каждому ученику ДЗ — лучший результат по каждой задаче после выдачи ДЗ
    if (!isTeacher) return [403, { ok: false, error: 'forbidden' }];
    const id = String(body.id ?? '').slice(0, 20);
    const { data: hw, error } = await db.from('homework').select('id, title, task_ids, created_at, teacher_id').eq('id', id).maybeSingle();
    if (error) return [500, { ok: false, error: 'db' }];
    if (!hw || hw.teacher_id !== user.id) return [404, { ok: false, error: 'not found' }];
    const { data: links, error: e2 } = await db.from('homework_students').select('tg_id').eq('hw_id', id);
    if (e2) return [500, { ok: false, error: 'db' }];
    const sids = (links ?? []).map((r: any) => r.tg_id);
    if (!sids.length) return [200, { ok: true, hw: { id, title: hw.title, task_ids: hw.task_ids }, students: [] }];
    const { data: us, error: e3 } = await db.from('users').select('tg_id, first_name, last_name, grade').in('tg_id', sids);
    if (e3) return [500, { ok: false, error: 'db' }];
    const { data: at, error: e4 } = await pages(() => db.from('attempts').select('tg_id, task_id, correct')
      .in('tg_id', sids).in('task_id', hw.task_ids).gte('created_at', hw.created_at).order('id', { ascending: true }));
    if (e4) return [500, { ok: false, error: 'db' }];
    // по задаче: 1 — решена верно, 0 — были только неверные ответы; нет ключа — не решал
    const res: Record<string, Record<string, number>> = {};
    for (const a of at ?? []) {
      const r = (res[a.tg_id] ??= {});
      r[a.task_id] = Math.max(r[a.task_id] ?? 0, a.correct ? 1 : 0);
    }
    const students = (us ?? []).map((u: any) => ({
      first_name: u.first_name ?? '', last_name: u.last_name ?? '', grade: u.grade ?? '', tasks: res[u.tg_id] ?? {},
    }));
    return [200, { ok: true, hw: { id, title: hw.title, task_ids: hw.task_ids }, students }];
  }

  if (action === 'hw_delete') {
    // учитель удаляет своё ДЗ; записи учеников о нём удаляются вместе с ним (on delete cascade)
    if (!isTeacher) return [403, { ok: false, error: 'forbidden' }];
    const id = String(body.id ?? '').slice(0, 20);
    const { error } = await db.from('homework').delete().eq('id', id).eq('teacher_id', user.id);
    if (error) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true }];
  }

  if (action === 'exam_save') {
    // итог пробника; ключ — ученик и время завершения, повторная запись (ученик оценил вторую часть) обновляет его
    const fin = Number(body.finished), st = Number(body.started) || 0;
    const ids = cleanIds(body.task_ids);
    const int = (v: unknown, max: number) => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= max;
    if (!ids || !int(body.p1, 28) || !int(body.p2, 17) || typeof body.graded !== 'boolean' ||
      !(fin > Date.UTC(2026, 0, 1)) || fin > Date.now() + 864e5) return [400, { ok: false, error: 'bad request' }];
    const { error } = await db.from('exams').upsert({
      tg_id: user.id, finished_at: new Date(fin).toISOString(), started_at: st ? new Date(st).toISOString() : null,
      task_ids: ids, p1: body.p1, p2: body.p2, graded: body.graded, score: (body.p1 as number) + (body.p2 as number),
      updated_at: new Date().toISOString(),
    }, { onConflict: 'tg_id,finished_at' });
    if (error) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true }];
  }

  if (action === 'ach_sync') {
    // достижения не отнимаются: новые добавляются к сохранённым
    const ids = Array.isArray(body.ids) && body.ids.length <= 300 && body.ids.every((x: unknown) => typeof x === 'string' && /^[a-z0-9-]{1,40}$/.test(x))
      ? body.ids as string[] : null;
    if (!ids) return [400, { ok: false, error: 'bad request' }];
    const { data: me, error } = await db.from('users').select('ach').eq('tg_id', user.id).maybeSingle();
    if (error) return [500, { ok: false, error: 'db' }];
    const ach = [...new Set([...(me?.ach ?? []), ...ids])].slice(0, 500);
    const { error: e2 } = await db.from('users').update({ ach }).eq('tg_id', user.id);
    if (e2) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true, ach }];
  }

  if (action === 'skin_set') {
    const skin = body.skin;
    if (!skin || typeof skin !== 'object' || Array.isArray(skin) || JSON.stringify(skin).length > 8000) return [400, { ok: false, error: 'bad request' }];
    const { error } = await db.from('users').update({ skin }).eq('tg_id', user.id);
    if (error) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true }];
  }

  if (action === 'remind_set') {
    if (typeof body.on !== 'boolean') return [400, { ok: false, error: 'bad request' }];
    const { error } = await db.from('users').update({ remind: body.on }).eq('tg_id', user.id);
    if (error) return [500, { ok: false, error: 'db' }];
    return [200, { ok: true, remind: body.on }];
  }

  if (action === 'daily') {
    // задачу дня выбирает сайт (одна на всех по дате); здесь только сколько учеников решали её сегодня по Москве
    // и у скольких первый сегодняшний ответ верный
    const task_id = String(body.task_id || '').slice(0, 100);
    if (!task_id) return [400, { ok: false, error: 'bad request' }];
    const since = new Date(mskDay(Date.now() / 1000) * 86400e3 - MSK * 1000).toISOString();
    const { data, error } = await pages(() => db.from('attempts').select('id, tg_id, correct').eq('task_id', task_id)
      .gte('created_at', since).order('id', { ascending: true }));
    if (error) return [500, { ok: false, error: 'db' }];
    const first = new Map<string, boolean>();
    for (const r of data ?? []) if (!teachers.includes(Number(r.tg_id)) && !first.has(String(r.tg_id))) first.set(String(r.tg_id), !!r.correct);
    return [200, { ok: true, n: first.size, right: [...first.values()].filter(Boolean).length }];
  }

  if (action === 'nick_new') {
    const nick = await newNick(db, user.id);
    return nick ? [200, { ok: true, nick }] : [500, { ok: false, error: 'db' }];
  }

  if (action === 'rating') {
    // общий рейтинг без ФИО: только псевдонимы; у кого псевдонима ещё нет, получает его при первом показе в рейтинге
    const { data: us, error } = await db.from('users').select('tg_id, nick, ach').limit(5000);
    if (error) return [500, { ok: false, error: 'db' }];
    const people = (us ?? []).filter((u: any) => !teachers.includes(Number(u.tg_id)));
    const since = new Date(Date.now() - 7 * 86400e3).toISOString();
    const { data: at, error: e2 } = await pages(() => db.from('attempts').select('id, tg_id, task_id').eq('correct', true)
      .gte('created_at', since).order('id', { ascending: true }));
    if (e2) return [500, { ok: false, error: 'db' }];
    const week: Record<string, Set<string>> = {};
    for (const r of at ?? []) (week[r.tg_id] ??= new Set()).add(r.task_id);
    const TOP = 30;
    // значок и рамка ника (миграция 013); без неё строки рейтинга без них
    const skins: Record<string, any> = {};
    const sk = await db.from('users').select('tg_id, skin').not('skin', 'is', null).limit(5000);
    if (!sk.error) for (const u of sk.data ?? []) skins[u.tg_id] = (u.skin as any)?.e ?? {};
    const table = async (val: (u: any) => number) => {
      const rows = people.map((u: any) => ({ u, v: val(u) })).filter(x => x.v > 0)
        .sort((a, b) => b.v - a.v || Number(a.u.tg_id) - Number(b.u.tg_id));
      // место с учётом равных: у равных одно место
      let place = 0, prev = -1;
      rows.forEach((x: any, i) => { if (x.v !== prev) { place = i + 1; prev = x.v; } x.place = place; });
      const meI = rows.findIndex(x => Number(x.u.tg_id) === user.id);
      const shown = rows.slice(0, TOP).concat(meI >= TOP ? [rows[meI]] : []);
      for (const x of shown) if (!x.u.nick) x.u.nick = await newNick(db, Number(x.u.tg_id));
      return shown.map((x: any) => {
        const e = skins[x.u.tg_id] || {};
        return [x.place, x.u.nick || 'Ученик', x.v, Number(x.u.tg_id) === user.id ? 1 : 0,
          typeof e.badge === 'string' ? e.badge.slice(0, 40) : null, typeof e.frame === 'string' ? e.frame.slice(0, 40) : null];
      });
    };
    const weekT = await table(u => (week[u.tg_id] ?? new Set()).size);
    const allT = await table(u => (u.ach ?? []).length);
    const meU = people.find((u: any) => Number(u.tg_id) === user.id);
    const nick = meU ? (meU.nick || await newNick(db, user.id)) : null;
    return [200, { ok: true, week: weekT, all: allT, nick, total: people.length }];
  }

  if (action === 'teacher') {
    // кабинет учителя одним запросом: его ДЗ, ученики этих ДЗ и по каждой паре «ДЗ — ученик»
    // верно решённые (ok) и решённые только неверно (bad) задачи, ответы после выдачи ДЗ
    if (!isTeacher) return [403, { ok: false, error: 'forbidden' }];
    const { data: hws, error } = await db.from('homework').select('id, title, task_ids, created_at').eq('teacher_id', user.id);
    if (error) return [500, { ok: false, error: 'db' }];
    const homework = (hws ?? []).sort((a: any, b: any) => String(b.created_at).localeCompare(String(a.created_at)));
    // пробники всех учеников, новые первыми; без таблицы exams (миграция 004 не выполнена) — пустой список
    // с миграцией 014 — и внесённые учителем (source 'ext', kind, title)
    const exAll = (cols: string) => db.from('exams').select(cols).order('finished_at', { ascending: false }).limit(5000);
    let { data: ex, error: exE } = await exAll('tg_id, finished_at, started_at, task_ids, p1, p2, graded, score, source, kind, title');
    if (exE) ({ data: ex } = await exAll('tg_id, finished_at, started_at, task_ids, p1, p2, graded, score'));
    const exams = ex ?? [];
    let links: any[] = [];
    if (homework.length) {
      const { data, error: e2 } = await db.from('homework_students').select('hw_id, tg_id').in('hw_id', homework.map((h: any) => h.id));
      if (e2) return [500, { ok: false, error: 'db' }];
      links = data ?? [];
    }
    const sids = [...new Set(links.map((r: any) => r.tg_id))];
    // все ученики (кроме учителей) и все их ответы — для вида «Прогресс»
    // псевдоним и достижения (миграция 011); без них — прежний список
    let { data: us, error: e3 } = await db.from('users').select('tg_id, first_name, last_name, grade, last_seen_at, nick, ach').limit(5000);
    if (e3) ({ data: us, error: e3 } = await db.from('users').select('tg_id, first_name, last_name, grade, last_seen_at').limit(5000));
    if (e3) return [500, { ok: false, error: 'db' }];
    const students = (us ?? []).filter((u: any) => !teachers.includes(Number(u.tg_id)));
    const { data: all, error: e5 } = await pages(() => db.from('attempts').select('tg_id, task_id, correct, answer, created_at')
      .order('id', { ascending: false }));
    if (e5) return [500, { ok: false, error: 'db' }];
    // у неверных ответов четвёртым элементом сам ответ (частично верные в 1 части)
    const logs: Record<string, any[][]> = {};
    for (const r of all ?? []) {
      const ts = Math.floor(Date.parse(r.created_at) / 1000) || 0;
      // верный итог занятия — с пометкой «занятие: сам», чтобы отчёт показал его отдельно
      (logs[r.tg_id] ??= []).push(r.correct ? (String(r.answer ?? '').startsWith('занятие:') ? [r.task_id, 1, ts, r.answer] : [r.task_id, 1, ts])
        : [r.task_id, 0, ts, String(r.answer ?? '').slice(0, 40)]);
    }
    // все открытые подсказки и ответы учеников — для ДЗ уроков; без таблицы reveals (миграция 007) — null
    const ra = await pages(() => db.from('reveals').select('tg_id, task_id, kind, created_at').order('id', { ascending: false }));
    let rlogs: Record<string, [string, string, number][]> | null = null;
    if (!ra.error) {
      rlogs = {};
      for (const r of ra.data ?? []) (rlogs[r.tg_id] ??= []).push([r.task_id, r.kind, Math.floor(Date.parse(r.created_at) / 1000) || 0]);
    }
    let at: any[] = [], rv: any[] = [];
    if (sids.length) {
      const tasks = [...new Set(homework.flatMap((h: any) => h.task_ids))];
      const since = homework[homework.length - 1].created_at;
      const { data, error: e4 } = await pages(() => db.from('attempts').select('tg_id, task_id, correct, created_at')
        .in('tg_id', sids).in('task_id', tasks).gte('created_at', since).order('id', { ascending: true }));
      if (e4) return [500, { ok: false, error: 'db' }];
      at = data ?? [];
      // подсказки и ответы, открытые после выдачи ДЗ; без таблицы reveals (миграция 007) — без них
      const r = await pages(() => db.from('reveals').select('tg_id, task_id, created_at')
        .in('tg_id', sids).in('task_id', tasks).gte('created_at', since).order('id', { ascending: true }));
      if (!r.error) rv = r.data ?? [];
    }
    const byHw = Object.fromEntries(homework.map((h: any) => [h.id, h]));
    // по задаче ДЗ: решена ли верно и что было до первого верного ответа — неверные ответы (retry)
    // или открытая подсказка/ответ (help); учитываются только события после выдачи ДЗ
    const results: Record<string, Record<string, { ok: string[]; bad: string[]; retry: string[]; help: string[] }>> = {};
    for (const l of links) {
      const h = byHw[l.hw_id], first = new Map<string, string>(), tried = new Set<string>(), wrong = new Set<string>();
      const mine = (x: any) => x.tg_id === l.tg_id && x.created_at >= h.created_at && h.task_ids.includes(x.task_id);
      for (const a of at) {
        if (!mine(a)) continue;
        tried.add(a.task_id);
        if (a.correct && !first.has(a.task_id)) first.set(a.task_id, a.created_at);
        if (!a.correct && !first.has(a.task_id)) wrong.add(a.task_id);
      }
      const ok = [...first.keys()];
      const help = ok.filter(t => rv.some(r => mine(r) && r.task_id === t && r.created_at <= first.get(t)!));
      (results[l.hw_id] ??= {})[l.tg_id] = {
        ok, bad: [...tried].filter(t => !first.has(t)), help, retry: ok.filter(t => wrong.has(t) && !help.includes(t)),
      };
    }
    // свои ученики; без таблицы my_students (миграция 006 не выполнена) — null, и кабинет показывает всех
    // группы своих учеников {tg_id: группа}; без колонки grp (миграция 010) — null
    let { data: my, error: e6 } = await db.from('my_students').select('tg_id, grp').eq('teacher_id', user.id).limit(5000);
    let groups: Record<string, string> | null = {};
    if (e6) {
      groups = null;
      ({ data: my, error: e6 } = await db.from('my_students').select('tg_id').eq('teacher_id', user.id).limit(5000));
    }
    const mine = e6 ? null : (my ?? []).map((r: any) => Number(r.tg_id));
    if (groups && !e6) for (const r of my ?? []) if (r.grp) groups[r.tg_id] = r.grp;
    const invite = secret ? await inviteCode(user.id, secret) : null;
    // ответы на 2 часть всех учеников; без таблицы part2 (миграция 008) — null
    const p2sel = (cols: string) => pages(() => db.from('part2').select('tg_id, task_id, answer, self_score, teacher_score, max_score, updated_at' + cols)
      .order('updated_at', { ascending: false }));
    let pa = await p2sel(', photos, marks');   // фото решений (миграция 016); без неё — без фото
    if (pa.error) pa = await p2sel('');
    let p2: Record<string, any[]> | null = null;
    if (!pa.error) {
      p2 = {};
      const urls = await photoUrls(db, (pa.data ?? []).flatMap((r: any) => photoPaths(r.tg_id, r.task_id, r.photos)));
      for (const r of pa.data ?? []) {
        const e = [r.task_id, r.answer, r.self_score, r.teacher_score, r.max_score, Math.floor(Date.parse(r.updated_at) / 1000) || 0];
        (p2[r.tg_id] ??= []).push(Array.isArray(r.photos) && r.photos.length ? [...e, photoList(r.tg_id, r.task_id, r.photos, urls), r.marks || null] : e);
      }
    }
    // сообщения об ошибках в задачах: все неисправленные и 50 последних исправленных; без таблицы reports (миграция 009) — null
    const { data: rpOpen, error: e7 } = await db.from('reports').select('id, tg_id, task_id, text, answer, created_at, resolved_at')
      .is('resolved_at', null).order('id', { ascending: false }).limit(1000);
    const { data: rpDone } = e7 ? { data: null } : await db.from('reports').select('id, tg_id, task_id, text, answer, created_at, resolved_at')
      .not('resolved_at', 'is', null).order('id', { ascending: false }).limit(50);
    const reports = e7 ? null : [...(rpOpen ?? []), ...(rpDone ?? [])];
    return [200, { ok: true, homework, students, results, exams, logs, rlogs, mine, groups, invite, p2, reports }];
  }

  return [400, { ok: false, error: 'action' }];
}

// Псевдоним для рейтинга из физических слов («Упругий фотон»): ФИО в рейтинге не показываем.
// Псевдоним уникален (индекс в миграции 011); если все попытки заняты, добавляем число.
const NICK_ADJ = ['Упругий', 'Быстрый', 'Заряженный', 'Свободный', 'Тяжёлый', 'Лёгкий', 'Яркий', 'Тёплый', 'Холодный', 'Звонкий',
  'Квантовый', 'Магнитный', 'Стремительный', 'Упорный', 'Смелый', 'Точный', 'Хитрый', 'Сверхпроводящий', 'Возбуждённый',
  'Невесомый', 'Идеальный', 'Резонансный', 'Устойчивый', 'Сияющий', 'Космический', 'Мощный', 'Звёздный', 'Неутомимый',
  'Электрический', 'Тепловой', 'Спокойный', 'Отважный'];
const NICK_NOUN = ['фотон', 'нейтрон', 'протон', 'электрон', 'кварк', 'мюон', 'бозон', 'глюон', 'позитрон', 'ион', 'атом',
  'магнит', 'резистор', 'конденсатор', 'маятник', 'импульс', 'вектор', 'рычаг', 'поршень', 'луч', 'кристалл', 'лазер',
  'квант', 'спутник', 'диод', 'транзистор', 'гироскоп', 'камертон', 'термометр', 'барометр', 'генератор', 'трансформатор'];
async function newNick(db: any, tg_id: number): Promise<string | null> {
  const r = () => crypto.getRandomValues(new Uint32Array(1))[0];
  for (let i = 0; i < 12; i++) {
    const nick = NICK_ADJ[r() % NICK_ADJ.length] + ' ' + NICK_NOUN[r() % NICK_NOUN.length] + (i >= 6 ? ' ' + (r() % 90 + 10) : '');
    const { error } = await db.from('users').update({ nick }).eq('tg_id', tg_id);
    if (!error) return nick;
  }
  return null;
}

// ---- Напоминания бота о серии ----
// День считаем по Москве. Серия — дни подряд с верно решённой задачей; один пропущенный день её не обрывает,
// если прошлый такой пропуск был не меньше 7 дней назад (то же правило, что на сайте, web/ach.js).
const MSK = 3 * 3600;
const mskDay = (ts: number) => Math.floor((ts + MSK) / 86400);
export function streakOf(days: number[], today: number): { cur: number; today: boolean } {
  const ds = [...new Set(days)].sort((a, b) => a - b);
  let cur = 0, prev: number | null = null, skip = -1e9;
  for (const d of ds) {
    if (prev !== null && d - prev === 1) cur++;
    else if (prev !== null && d - prev === 2 && d - 1 - skip >= 7) { cur++; skip = d - 1; }
    else { cur = 1; skip = -1e9; }
    prev = d;
  }
  const alive = prev !== null && (today - prev <= 1 || (today - prev === 2 && today - 1 - skip >= 7));
  return { cur: alive ? cur : 0, today: prev === today };
}
const daysWord = (n: number) => n % 10 === 1 && n % 100 !== 11 ? 'день' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'дня' : 'дней';
const APP_URL = ORIGIN + '/mini-app-tg/';
const BOT = 'physics_is_phun_bot';
// send(tg_id, текст) отправляет сообщение от бота; возвращает число отправленных
export async function remind(db: any, teachers: number[], send: (id: number, text: string) => Promise<boolean>, now = Date.now() / 1000): Promise<[number, unknown]> {
  const { data: us, error } = await db.from('users').select('tg_id, remind').limit(5000);
  if (error) return [500, { ok: false, error: 'db' }];
  const since = new Date((now - 60 * 86400) * 1000).toISOString();
  const { data: at, error: e2 } = await pages(() => db.from('attempts').select('id, tg_id, created_at').eq('correct', true)
    .gte('created_at', since).order('id', { ascending: true }));
  if (e2) return [500, { ok: false, error: 'db' }];
  const days: Record<string, number[]> = {};
  for (const r of at ?? []) (days[r.tg_id] ??= []).push(mskDay(Date.parse(r.created_at) / 1000));
  const today = mskDay(now);
  let sent = 0, due = 0;
  for (const u of us ?? []) {
    if (u.remind === false || teachers.includes(Number(u.tg_id))) continue;
    const s = streakOf(days[u.tg_id] ?? [], today);
    if (!s.cur || s.today) continue;
    due++;
    const text = s.cur >= 2
      ? `🔥 Серия ${s.cur} ${daysWord(s.cur)} подряд! Сегодня ещё нет решённой задачи. Решите одну, и серия продолжится.`
      : '🔥 Серия началась. Решите сегодня хотя бы одну задачу, чтобы её продолжить.';
    if (await send(Number(u.tg_id), text)) sent++;
  }
  // due − sent — те, кому бот написать не смог (не нажимали «Запустить» в боте или заблокировали его)
  return [200, { ok: true, due, sent }];
}

// Рассылка пачками по 20 (Телеграм пропускает около 30 сообщений в секунду); ответ — сколько сообщений дошло.
export async function sendAll(ids: number[], one: (id: number) => Promise<boolean>): Promise<number> {
  let ok = 0;
  for (let i = 0; i < ids.length; i += 20) {
    const res = await Promise.all(ids.slice(i, i + 20).map(id => one(id).catch(() => false)));
    ok += res.filter(Boolean).length;
    if (i + 20 < ids.length) await new Promise(r => setTimeout(r, 1000));
  }
  return ok;
}

// Сообщение от бота с одной кнопкой под ним. Кто не запускал бота или заблокировал его, Телеграм отвечает 403 — тогда false.
const botSend = (token: string): Send => (id, text, button) => !token ? Promise.resolve(false) :
  fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: id, text, reply_markup: { inline_keyboard: [[button]] } }),
  }).then(r => r.ok).catch(() => false);

// ---- Бот: приветствие на /start ----
// Телеграм присылает сообщения боту сюда же (вебхук). Свой ли это запрос, видно по заголовку
// X-Telegram-Bot-Api-Secret-Token: его значение выводится из BOT_TOKEN, отдельный секрет не нужен.
// Адрес функции в панели — clever-responder (функция tg-auth создана с этим адресом).
export const FN_URL = 'https://jbvcqegszgggvlbyccwk.supabase.co/functions/v1/clever-responder';
export const hookSecret = async (token: string) => hex(await hmac(enc.encode(token), 'webhook')).slice(0, 40);
export const WELCOME = (name?: string) => `Привет${name ? ', ' + name : ''}! 👋

Это бот для подготовки к ЕГЭ и ОГЭ по физике.

В приложении:
• задачи из сборников с решениями и подсказками;
• уроки по темам с конспектами и видео;
• домашние задания от учителя;
• пробные варианты с баллами;
• прогресс по номерам, серия дней и достижения.

Нажмите «Открыть приложение» ниже или кнопку меню рядом с полем ввода.
Бот будет присылать новые ДЗ и напоминать о серии.`;
// Ответ на сообщение боту: на /start (и любое другое сообщение в личке) — приветствие с кнопкой приложения.
export async function onUpdate(upd: any, send: Send, db?: any): Promise<boolean> {
  const m = upd?.message;
  if (!m || m.chat?.type !== 'private' || !m.from?.id) return false;
  const text = String(m.text || '');
  if (!text.startsWith('/start') && !text.startsWith('/help')) return false;
  const wl = text.match(/^\/start link_([a-f0-9]{32})$/);
  if (wl && db) {
    const code = await webLoginStart(wl[1], m.from, db);
    return send(Number(m.chat.id), code === 'limit' ? 'Слишком много попыток привязки. Попробуйте через час.'
      : code
      ? `Код для привязки Телеграма к сайту: ${code}\n\nВведите его на сайте, где вы сами нажали «Привязать Телеграм». Код действует 10 минут. Никому его не сообщайте, даже учителю: с ним ваш прогресс переходит в чужой аккаунт.`
      : 'Не получилось начать привязку. Нажмите «Привязать Телеграм» на сайте ещё раз.', { text: 'Открыть приложение', web_app: { url: APP_URL } });
  }
  return send(Number(m.chat.id), WELCOME(m.from.first_name), { text: 'Открыть приложение', web_app: { url: APP_URL } });
}
// Вебхук ставится сам: при запуске напоминаний и при открытии кабинета учителем (раз на экземпляр функции).
let hookChecked = false;
export async function ensureWebhook(token: string): Promise<string> {
  if (!token || hookChecked) return 'skip';
  try {
    const info = await fetch(`https://api.telegram.org/bot${token}/getWebhookInfo`).then(r => r.json());
    if (info?.result?.url === FN_URL) { hookChecked = true; return 'ok'; }
    const r = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: FN_URL, secret_token: await hookSecret(token), allowed_updates: ['message'] }),
    }).then(r => r.json());
    hookChecked = !!r?.ok;
    return r?.ok ? 'set' : 'error';
  } catch {
    return 'error';
  }
}

// Ученик становится «своим» для учителя. Повторная запись ничего не меняет (источник остаётся первым).
async function addMine(db: any, teacher_id: number, tg_id: number, source: string): Promise<boolean> {
  const { error } = await db.from('my_students').upsert({ teacher_id, tg_id, source },
    { onConflict: 'teacher_id,tg_id', ignoreDuplicates: true });
  return !error;
}

// В Node (тесты) Deno нет: там файл только отдаёт verifyInitData и route.
const D = (globalThis as any).Deno;
if (D) D.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return json({ ok: false, error: 'method' }, 405);

  let body: any;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: 'bad request' }, 400);
  }
  // сообщение боту от Телеграма (вебхук): отвечаем всегда 200, иначе Телеграм будет повторять
  const hook = req.headers.get('x-telegram-bot-api-secret-token');
  if (hook) {
    const token = D.env.get('BOT_TOKEN') ?? '';
    if (token && hook === await hookSecret(token)) {
      const { createClient } = await import('npm:@supabase/supabase-js@2');
      await onUpdate(body, botSend(token), createClient(D.env.get('SUPABASE_URL')!, D.env.get('SUPABASE_SERVICE_ROLE_KEY')!));
    }
    return new Response('ok');
  }
  // расписание в базе (напоминания о серии): вместо initData — секрет CRON_SECRET
  if (body?.cron) {
    const key = D.env.get('CRON_SECRET') ?? '', token = D.env.get('BOT_TOKEN') ?? '';
    if (!key || key.length < 16 || body.cron !== key) return json({ ok: false, error: 'unauthorized' }, 401);
    const { createClient } = await import('npm:@supabase/supabase-js@2');
    const db = createClient(D.env.get('SUPABASE_URL')!, D.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const teachers = String(D.env.get('TEACHER_IDS') ?? '').split(',').map(Number).filter(Boolean);
    // кнопка под сообщением открывает приложение; кто не запускал бота или заблокировал его — пропускаем
    const bs = botSend(token);
    const send = (id: number, text: string) => bs(id, text, { text: 'Решить задачу', web_app: { url: APP_URL } });
    const webhook = await ensureWebhook(token);
    const [status, res] = await remind(db, teachers, send);
    return json({ ...(res as object), webhook }, status);
  }
  // вход на сайт по почте: письмо с кодом, потом код меняется на данные входа
  if (body?.web === 'email_start' || body?.web === 'email_claim') {
    const { createClient } = await import('npm:@supabase/supabase-js@2');
    const db = createClient(D.env.get('SUPABASE_URL')!, D.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const [status, res] = body.web === 'email_start'
      ? await emailStart(body, db, postboxMail(D.env.get('POSTBOX_KEY_ID') ?? '', D.env.get('POSTBOX_SECRET') ?? '', D.env.get('MAIL_FROM') ?? ''))
      : await emailClaim(body, db, D.env.get('BOT_TOKEN') ?? '');
    return json(res, status);
  }
  // общая доска: ученик открывает её по ссылке в любом браузере, поэтому без initData
  if (body?.board) {
    const { createClient } = await import('npm:@supabase/supabase-js@2');
    const db = createClient(D.env.get('SUPABASE_URL')!, D.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const teachers = String(D.env.get('TEACHER_IDS') ?? '').split(',').map(Number).filter(Boolean);
    const [status, res] = await boardRoute(body, db, teachers, D.env.get('BOT_TOKEN') ?? '');
    const rt = status === 200 && !Number(body.since) ? { rt: publicKeys(D.env.get('SUPABASE_ANON_KEY'), D.env.get('SUPABASE_PUBLISHABLE_KEYS')) } : {};
    return json({ ...(res as object), ...rt }, status);
  }
  const initData = String(body?.initData || '');
  const user = await verifyInitData(initData, D.env.get('BOT_TOKEN') ?? '');
  if (!user) return json({ ok: false, error: 'unauthorized' }, 401);
  // данные входа принимаются до 7 суток, но права учителя — только по данным не старше суток
  const fresh = Date.now() / 1000 - Number(new URLSearchParams(initData).get('auth_date')) <= 86400;

  const { createClient } = await import('npm:@supabase/supabase-js@2');
  const db = createClient(D.env.get('SUPABASE_URL')!, D.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const teachers = fresh ? String(D.env.get('TEACHER_IDS') ?? '').split(',').map(Number).filter(Boolean) : [];
  if (body.action === 'teacher' && teachers.includes(user.id)) await ensureWebhook(D.env.get('BOT_TOKEN') ?? '');
  const [status, res] = await route(body, user, db, teachers, D.env.get('BOT_TOKEN') ?? '', botSend(D.env.get('BOT_TOKEN') ?? ''));
  return json(res, status);
});

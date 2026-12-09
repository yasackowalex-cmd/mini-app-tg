// Запуск внутри Telegram Mini App: сообщить Телеграму, что страница готова,
// развернуть на весь экран, покрасить шапку в цвет бренда и поздороваться по имени.
// В обычном браузере initData пустой, и файл ничего не делает.
(function () {
  // Функция tg-auth в панели Supabase создана с адресом clever-responder.
  const AUTH_URL = 'https://jbvcqegszgggvlbyccwk.supabase.co/functions/v1/clever-responder';
  const tg = window.Telegram && window.Telegram.WebApp;
  if (!tg || !tg.initData) return;
  document.documentElement.classList.add('in-tg');
  tg.ready();
  tg.expand();
  // ссылка учителя на урок (t.me/<бот>?startapp=l_3-1-7_<код>, урок ОГЭ — l_oge-1-1-2_<код>) сразу открывает урок
  const lsp = ((tg.initDataUnsafe || {}).start_param || '').match(/^l_((?:oge-)?)(\d+(?:-\d+)*)(?:_[a-f0-9]{12})?$/);
  if (lsp) location.hash = '#lesson=' + lsp[1] + lsp[2].replace(/-/g, '.');
  // Тёмную тему Телеграма не берём: чертежи нарисованы чёрным по белому. Цвета шапки — из оформления ученика (skin.js).
  const cs = getComputedStyle(document.documentElement);
  if (tg.setHeaderColor) tg.setHeaderColor(cs.getPropertyValue('--dark').trim() || '#1B1F3B');
  if (tg.setBackgroundColor) tg.setBackgroundColor(cs.getPropertyValue('--bg').trim() || '#F4F5F8');
  // Имя из initDataUnsafe не проверено подписью; годится только для приветствия.
  const user = tg.initDataUnsafe && tg.initDataUnsafe.user;
  const el = document.getElementById('hello');
  if (user && user.first_name && el) {
    el.textContent = `Привет, ${user.first_name}!`;
    el.hidden = false;
  }
  // Запрос к серверу: каждый раз с initData, сервер проверяет подпись. Ответ или null.
  const api = (action, extra) =>
    fetch(AUTH_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ initData: tg.initData, action, ...extra }) })
      .then(r => r.ok ? r.json() : null)
      .then(res => res && res.ok ? res : null)
      .catch(() => null);

  // Очередь записей ученика (ответы, подсказки, 2 часть, итоги пробников): запись сначала ложится
  // в localStorage, потом уходит на сервер. Если сети нет, вход ещё не завершён или сервер не ответил,
  // запись остаётся и уходит позже (повторы с паузой 5 с … 1 мин, при появлении сети, при возврате
  // в приложение, при следующем открытии). Пока что-то не отправлено, в шапке видна плашка «⏳ Не отправлено: N».
  // Неудачная запись не задерживает остальные (раньше одна запись с ошибкой сервера держала всю очередь).
  const uid = (tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.id) || 0;
  const QKEY = 'tgOutbox:' + uid;
  const qGet = () => { try { const v = JSON.parse(localStorage.getItem(QKEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return null; } };
  // Хранилище перечитываем перед каждой правкой: его могла изменить другая страница (index.html / exam.html).
  let mem = (qGet() || []).map(x => (x.k ? x : { ...x, k: Math.random().toString(36).slice(2) }));
  const qEdit = fn => {
    const cur = qGet();
    mem = fn(cur || mem).slice(-1000);
    try { localStorage.setItem(QKEY, JSON.stringify(mem)); } catch (e) { /* хранилище недоступно: держим в памяти */ }
  };
  qEdit(v => v.map(x => (x.k ? x : { ...x, k: Math.random().toString(36).slice(2) })));
  let flushing = false, stale = false, timer = null, ready = false, fails = 0;   // ready: прогресс загружен (иначе ответ мог бы посчитаться дважды)
  // ответ сервера: код HTTP; 0 — нет связи или сервер не ответил за 20 с
  const send = (action, extra) => {
    const ac = window.AbortController ? new AbortController() : null;
    const to = ac && setTimeout(() => ac.abort(), 20000);
    return fetch(AUTH_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ac ? ac.signal : undefined,
      body: JSON.stringify({ initData: tg.initData, action, ...extra }) })
      .then(r => r.status).catch(() => 0).then(st => { if (to) clearTimeout(to); return st; });
  };
  const later = () => {
    if (timer) return;
    const wait = Math.min(60000, 5000 * 2 ** Math.min(fails, 4));   // 5, 10, 20, 40, 60 с
    timer = setTimeout(() => { timer = null; flush(); }, wait);
  };
  // Отправить всё по порядку. Связи нет — ждём и пробуем снова. Сервер ответил ошибкой — запись остаётся
  // в очереди, а следующие идут дальше (кроме записей той же задачи: «сдать ответ» должен дойти раньше балла).
  async function flush() {
    if (flushing || stale || !ready || !window.tgApi) { showQ(); return; }
    flushing = true;
    const skip = new Set();
    let ok = true;
    for (const it of mem.slice()) {
      const id = it.p && it.p.task_id;
      if (id && skip.has(id)) continue;
      const st = await send(it.a, { ...it.p, at: it.t });
      // 2xx — записано; 400 — запись испорчена, 404 — нечего обновлять: повторять бесполезно
      if ((st >= 200 && st < 300) || st === 400 || st === 404) { qEdit(v => v.filter(x => x.k !== it.k)); continue; }
      ok = false;
      // 401: данные входа Телеграма устарели (приложение больше недели не перезапускали) — нужен перезапуск
      if (st === 401) { stale = true; break; }
      if (st === 0) break;   // нет связи: остальные тоже не дойдут
      // ошибка сервера: пробуем позже; запись старше двух недель с ошибкой сервера уже не спасти
      if (it.t && Date.now() / 1000 - it.t > 14 * 86400) { qEdit(v => v.filter(x => x.k !== it.k)); continue; }
      if (id) skip.add(id);
    }
    flushing = false;
    fails = ok ? 0 : fails + 1;
    if (!ok && !stale) later();
    showQ();
  }
  // Плашка в шапке: сколько записей ещё не дошло до сервера. Нажатие — отправить сейчас.
  let qEl = null, shown = 0;
  function showQ() {
    const n = mem.length;
    if (!n) { if (qEl) qEl.hidden = true; shown = 0; return; }
    // свежую запись не показываем: обычно она доходит за доли секунды
    const old = mem.some(x => Date.now() / 1000 - (x.t || 0) > 8);
    if (!old && !stale) { if (!shown) setTimeout(showQ, 9000); shown = 1; return; }
    if (!qEl) {
      const head = document.querySelector('.head-text');
      if (!head) return;
      qEl = document.createElement('button');
      qEl.type = 'button';
      qEl.className = 'q-pending';
      qEl.addEventListener('click', () => {
        if (stale) { alertQ(); return; }
        if (!window.tgApi) { startLogin(); return; }
        clearTimeout(timer); timer = null; fails = 0; flush();
      });
      head.appendChild(qEl);
    }
    qEl.hidden = false;
    qEl.textContent = stale ? `⚠ Не отправлено: ${n}. Перезапустите приложение` : `⏳ Не отправлено: ${n} · отправить`;
  }
  function alertQ() {
    if (!el) return;
    el.innerHTML = 'Телеграм передал устаревшие данные входа. Закройте мини-приложение полностью (не сворачивая) и откройте снова из бота: ответы хранятся на телефоне и отправятся сами.';
    el.classList.add('login-fail');
    el.hidden = false;
  }
  window.tgQueue = (a, p) => {
    qEdit(v => v.concat({ a, p, t: Math.floor(Date.now() / 1000), k: Math.random().toString(36).slice(2) }));
    flush();
  };
  // ещё не отправленные записи: при загрузке прогресса их добавляем к ответу сервера
  window.tgPending = () => mem.slice();
  window.addEventListener('online', () => { fails = 0; if (!window.tgApi) startLogin(); else { clearTimeout(timer); timer = null; flush(); } });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (!window.tgApi) startLogin(); else flush(); } });

  // Вход: проверенный ученик в window.tgUser, его попытки в window.tgProgress
  // ({task_id: {n, ok}}) и журнал ответов в window.tgLog ([task_id, 1|0, время], новые первыми),
  // избранное с сервера в window.tgFav (null, если сервер его не хранит);
  // о загрузке app.js узнаёт по событию tg-progress.
  // Если сервер недоступен, банк работает как раньше, без сохранения.
  // Вход с разбором ошибки: если сервер не пустил, ученик видит, что делать, а код причины помогает учителю.
  const login = () => fetch(AUTH_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ initData: tg.initData, action: 'login' }) })
    .then(r => r.json().catch(() => ({})).then(b => (r.ok && b && b.ok ? b : { fail: (b && b.error) || 'http ' + r.status })))
    .catch(() => ({ fail: 'network' }));
  function loginFailed(code) {
    if (!el) return;
    const age = Math.round(Date.now() / 1000 - Number((tg.initDataUnsafe || {}).auth_date || 0));
    const why = code === 'unauthorized'
      ? 'Телеграм передал устаревшие данные входа. Закройте мини-приложение полностью (не сворачивая) и откройте его снова из бота. Если не поможет, обновите Телеграм.'
      : code === 'network' ? 'Нет связи с сервером. Пробуем снова, ответы пока хранятся на телефоне.'
      : 'Сервер не ответил. Пробуем снова, ответы пока хранятся на телефоне.';
    el.innerHTML = `Не получилось войти. ${why} <span class="small">(код: ${code}, ${tg.platform || '?'} ${tg.version || '?'}, вход ${age} с назад)</span>`;
    el.classList.add('login-fail');
    el.hidden = false;
  }
  // Вход с повторами: если связи нет или сервер не ответил, пробуем снова (5 с, 10 с, … до минуты),
  // при появлении сети и при возврате в приложение; ответы тем временем копятся в очереди.
  let logging = false, loginTimer = null, loginFails = 0;
  function startLogin() {
    if (logging || window.tgApi) return;
    logging = true;
    clearTimeout(loginTimer);
    login().then(res => {
      logging = false;
      if (res.fail) {
        loginFails++;
        if (loginFails > 1 || res.fail === 'unauthorized') loginFailed(res.fail);
        if (res.fail !== 'unauthorized') loginTimer = setTimeout(startLogin, Math.min(60000, 5000 * 2 ** Math.min(loginFails - 1, 4)));
        showQ();
        return;
      }
      if (loginFails && el) { el.classList.remove('login-fail'); el.hidden = true; }
      afterLogin(res);
    });
  }
  function afterLogin(res) {
    Promise.resolve(res).then(res => {
    window.tgUser = res.user;
    window.tgApi = api;
    window.tgTeacher = !!res.teacher;
    if (res.profile && !res.profile.last_name) askProfile();
    if (res.profile && ogeByGrade(res.profile.grade)) return null;
    loadHomework();
    return api('progress');
  }).then(res => {
    // прогресс не загрузился — очередь всё равно отправляем (считать дважды нечего)
    if (!res) { if (window.tgApi) { ready = true; flush(); } return; }
    window.tgProgress = res.tasks || {};
    window.tgLog = Array.isArray(res.log) ? res.log : null;
    window.tgFav = Array.isArray(res.fav) ? res.fav : null;
    window.tgReveals = Array.isArray(res.reveals) ? res.reveals : [];
    // ответы и подсказки, которые ещё в очереди (не дошли до сервера), — как будто уже записаны
    for (const it of mem) {
      const id = it.p && it.p.task_id;
      if (!id) continue;
      if (it.a === 'attempt') {
        const p = window.tgProgress[id] || (window.tgProgress[id] = { n: 0, ok: 0 });
        p.n++;
        if (it.p.correct) p.ok++;
        if (window.tgLog) window.tgLog.unshift(it.p.correct ? [id, 1, it.t] : [id, 0, it.t, String(it.p.answer || '').slice(0, 40)]);
      } else if (it.a === 'reveal') window.tgReveals.unshift([id, it.p.kind, it.t]);
    }
    if (window.tgLog) window.tgLog.sort((x, y) => y[2] - x[2]);
    window.tgReveals.sort((x, y) => y[2] - x[2]);
    ready = true;
    flush();
    // ответы на 2 часть: {task_id: {a: ответ, self, teacher, max}}; null — сервер их не хранит (нет таблицы part2)
    window.tgP2 = Array.isArray(res.p2)
      ? Object.fromEntries(res.p2.map(([id, a, self, teacher, max]) => [id, { a, self, teacher, max }])) : null;
    // достижения, сохранённые на сервере (null — сервер их не хранит, миграция 011), псевдоним в рейтинге и итоги пробников
    window.tgAch = Array.isArray(res.ach) ? res.ach : null;
    window.tgNick = res.nick || null;
    window.tgExams = Array.isArray(res.exams) ? res.exams : null;
    // напоминания бота о серии: true/false, null — сервер их не умеет (миграция 012)
    window.tgRemind = typeof res.remind === 'boolean' ? res.remind : null;
    // оформление и награды ученика (skin.js): объект, null — ещё ничего нет, undefined — сервер их не хранит (миграция 013)
    window.tgSkin = 'skin' in res ? res.skin : undefined;
    document.dispatchEvent(new CustomEvent('tg-progress'));
    });
  }
  startLogin();

  // ДЗ: ссылка t.me/<бот>?startapp=hw_<код> приходит сюда как start_param.
  // Сначала ученик записывается в это ДЗ, потом загружается список его ДЗ (и заданных, если это учитель).
  function loadHomework() {
    const sp = tg.initDataUnsafe && tg.initDataUnsafe.start_param;
    const hwId = sp && /^hw_[a-z0-9]{4,20}$/.test(sp) ? sp.slice(3) : null;
    // личная ссылка учителя t.me/<бот>?startapp=t_<код>: ученик попадает в его «Мои ученики»
    if (sp && /^t_[a-f0-9]{12}$/.test(sp)) api('join', { code: sp.slice(2) });
    // ссылка учителя на урок t.me/<бот>?startapp=l_3-1-7_<код>: ученик попадает в «Мои ученики» и открывает урок
    const ls = sp && sp.match(/^l_((?:oge-)?\d+(?:-\d+)*)(?:_([a-f0-9]{12}))?$/);
    if (ls && ls[2]) api('join', { code: ls[2] });
    (hwId ? api('hw_open', { id: hwId }) : Promise.resolve(null)).then(o => {
      window.tgHwOpen = o && o.hw ? o.hw.id : null;
      return api('hw_list');
    }).then(l => {
      // ДЗ не загрузились — пустой список, чтобы «План на сегодня» собрался без них
      if (!l) { if (!window.tgHw) { window.tgHw = { mine: [], given: [] }; document.dispatchEvent(new CustomEvent('tg-hw')); } return; }
      window.tgHw = { mine: l.mine || [], given: l.given || [] };
      document.dispatchEvent(new CustomEvent('tg-hw'));
    });
  }
  window.tgReloadHw = () => api('hw_list').then(l => {
    if (!l) return;
    window.tgHw = { mine: l.mine || [], given: l.given || [] };
    document.dispatchEvent(new CustomEvent('tg-hw'));
  });

  // Ученик 9 класса готовится к ОГЭ: если он сам ещё не выбирал экзамен
  // переключателем, сайт открывается в режиме ОГЭ (банк, прогресс по 22 заданиям, пробники ОГЭ).
  // true — страница перезагружается уже в режиме ОГЭ.
  function ogeByGrade(grade) {
    if (!/^\s*9(?!\d)/.test(grade || '')) return false;   // то же правило, что gradeExam в render.js
    try {
      if (localStorage.getItem('examKind')) return false;
      localStorage.setItem('examKind', 'ОГЭ');
    } catch (e) { return false; }
    if (window.EXAM === 'ОГЭ') return false;
    location.reload();
    return true;
  }

  // Анкета при первом входе: фамилия и класс, чтобы учитель видел, кто решает ДЗ.
  function askProfile() {
    const f = document.getElementById('profile');
    if (!f) return;
    f.hidden = false;
    f.addEventListener('submit', e => {
      e.preventDefault();
      const last_name = f.elements.last_name.value.trim(), grade = f.elements.grade.value.trim();
      const msg = f.querySelector('.msg');
      if (!last_name || !grade) { msg.textContent = 'Заполните фамилию и класс.'; return; }
      f.elements.save.disabled = true;
      api('profile', { last_name, grade }).then(res => {
        f.elements.save.disabled = false;
        if (!res) { msg.textContent = 'Не получилось сохранить, попробуйте ещё раз.'; return; }
        f.hidden = true;
        ogeByGrade(grade);
      });
    });
  }
})();

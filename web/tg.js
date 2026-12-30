// Запуск внутри Telegram Mini App: сообщить Телеграму, что страница готова,
// развернуть на весь экран, покрасить шапку в цвет бренда и поздороваться по имени.
// В обычном браузере — вход на сайт по почте (код в письме); сервер отдаёт данные входа того же вида,
// что initData Телеграма (localStorage webAuth), и дальше всё работает как в Телеграме. Аккаунт без
// Телеграма (id < 0) можно привязать к Телеграму кодом из бота — прогресс из Телеграма переходит на сайт.
(function () {
  // Функция tg-auth в панели Supabase создана с адресом clever-responder.
  const AUTH_URL = 'https://jbvcqegszgggvlbyccwk.supabase.co/functions/v1/clever-responder';
  const BOT = 'physics_is_phun_bot';
  // Кнопка «Войти» на сайте появится, когда подключена почта (Postbox): тогда WEB_LOGIN = true.
  // До этого её видит только браузер, где открыт адрес с #weblogin (для проверки; снимается #weblogin=0).
  const WEB_LOGIN = false;
  try {
    if (/#weblogin=0\b/.test(location.hash)) localStorage.removeItem('webLoginTest');
    else if (/#weblogin\b/.test(location.hash)) localStorage.setItem('webLoginTest', '1');
  } catch (e) { /* хранилище недоступно */ }
  const loginOn = () => { try { return WEB_LOGIN || localStorage.getItem('webLoginTest') === '1'; } catch (e) { return WEB_LOGIN; } };
  let tg = window.Telegram && window.Telegram.WebApp;
  const isWeb = !(tg && tg.initData) && !/tgWebAppData/.test(location.hash);
  if (isWeb) {
    tg = webTg();
    if (!tg) { if (loginOn()) webLoginUi(); return; }
  }
  if (!tg || !tg.initData) return;
  if (!isWeb) document.documentElement.classList.add('in-tg');
  tg.ready();
  tg.expand();
  // ссылка учителя на урок (t.me/<бот>?startapp=l_3-1-7_<код>, урок ОГЭ — l_oge-1-1-2_<код>) сразу открывает урок
  const lsp = ((tg.initDataUnsafe || {}).start_param || '').match(/^l_((?:oge-)?)(\d+(?:-\d+)*)(?:_[a-f0-9]{12})?$/);
  if (lsp) location.hash = '#lesson=' + lsp[1] + lsp[2].replace(/-/g, '.');
  // ссылка на общую доску занятия (t.me/<бот>?startapp=b_<код доски>)
  const bsp = ((tg.initDataUnsafe || {}).start_param || '').match(/^b_([a-f0-9]{32})$/);
  if (bsp) {
    location.hash = '#live=' + bsp[1];
    if (tg.disableVerticalSwipes) try { tg.disableVerticalSwipes(); } catch (e) { /* старый Телеграм */ }   // линия вниз не должна сворачивать приложение
  }
  // Тёмную тему Телеграма не берём: чертежи нарисованы чёрным по белому. Цвета шапки — из оформления ученика (skin.js).
  const cs = getComputedStyle(document.documentElement);
  if (tg.setHeaderColor) tg.setHeaderColor(cs.getPropertyValue('--dark').trim() || '#1B1F3B');
  if (tg.setBackgroundColor) tg.setBackgroundColor(cs.getPropertyValue('--bg').trim() || '#F4F5F8');
  // Имя из initDataUnsafe не проверено подписью; годится только для приветствия.
  const user = tg.initDataUnsafe && tg.initDataUnsafe.user;
  // подпись у курсора на общей доске (class.js): пока вход не закончен — имя из Телеграма, потом из профиля
  window.tgName = [user && user.first_name, user && user.last_name].filter(Boolean).join(' ').slice(0, 30);
  const el = document.getElementById('hello');
  if (user && user.first_name && el) {
    el.textContent = `Привет, ${user.first_name}!`;
    el.hidden = false;
  }
  if (isWeb && el) {
    if (user.id < 0) {
      const ln = document.createElement('button');
      ln.type = 'button';
      ln.className = 'web-out';
      ln.textContent = 'Привязать Телеграм';
      ln.onclick = webLinkUi;
      el.appendChild(ln);
    }
    const out = document.createElement('button');
    out.type = 'button';
    out.className = 'web-out';
    out.textContent = 'Выйти';
    out.onclick = webLogout;
    el.appendChild(out);
    el.hidden = false;
  }
  // Запрос к серверу: каждый раз с initData, сервер проверяет подпись. Ответ или null.
  const api = (action, extra) =>
    fetch(AUTH_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ initData: tg.initData, action, ...extra }) })
      .then(r => r.ok ? r.json() : null)
      .then(res => res && res.ok ? res : null)
      .catch(() => null);

  // Очередь ответов и подсказок (attempt, reveal): запись сначала ложится в localStorage, потом уходит
  // на сервер. Если сети нет, вход ещё не завершён или сервер не ответил, запись остаётся и уходит
  // при следующей возможности (повтор раз в 20 с, при возврате в приложение, при следующем открытии).
  // Раньше ответ, данный до окончания входа или при обрыве связи, терялся молча.
  const uid = (tg.initDataUnsafe && tg.initDataUnsafe.user && tg.initDataUnsafe.user.id) || 0;
  const QKEY = 'tgOutbox:' + uid;
  const qGet = () => { try { const v = JSON.parse(localStorage.getItem(QKEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
  const qSet = v => { try { localStorage.setItem(QKEY, JSON.stringify(v.slice(-500))); } catch (e) { /* хранилище недоступно */ } };
  let mem = qGet(), flushing = false, stale = false, timer = null, ready = false;   // ready: прогресс загружен (иначе ответ мог бы посчитаться дважды)
  // keepalive: запрос доходит, даже если ученик закрыл приложение сразу после ответа;
  // таймаут: на плохой сети fetch может висеть минутами, и очередь стояла бы всё это время
  const send = (action, extra) => {
    const ctl = window.AbortController ? new AbortController() : null;
    const to = ctl && setTimeout(() => ctl.abort(), 15000);
    const body = JSON.stringify({ initData: tg.initData, action, ...extra });
    return fetch(AUTH_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body,
      keepalive: body.length < 60000, signal: ctl ? ctl.signal : undefined })
      .then(r => r.status).catch(() => 0).finally(() => clearTimeout(to));
  };
  // Записи уходят по одной, по порядку. Неудача одной записи не держит остальные (раньше одна
  // «застрявшая» запись останавливала всю очередь); порядок соблюдается только внутри одной задачи
  // (балл 2 части уходит после сданного ответа).
  async function flush() {
    if (flushing || stale || !ready || !window.tgApi || !mem.length) { showQ(); return; }
    flushing = true;
    const blocked = new Set();
    let failed = false;
    for (const it of mem.slice()) {
      const key = it.p && it.p.task_id;
      if (key && blocked.has(key)) continue;
      const st = await send(it.a, { ...it.p, at: it.t });
      // 2xx — записано; 400/403/404 — запись испорчена или уже не нужна, повторять бесполезно
      if ((st >= 200 && st < 300) || st === 400 || st === 403 || st === 404) { mem = mem.filter(x => x !== it); qSet(mem); continue; }
      // 401: данные входа Телеграма устарели (приложение долго было открыто) — нужен перезапуск
      if (st === 401) { stale = true; staleNote(); break; }
      failed = true;
      if (key) blocked.add(key);
    }
    flushing = false;
    showQ();
    if (stale) return;
    if (failed) { if (!timer) timer = setTimeout(() => { timer = null; flush(); }, 20000); }
    else if (mem.length) flush();   // пока шла отправка, добавились новые записи
  }
  function staleNote() {
    if (!el) return;
    if (isWeb) {
      el.innerHTML = 'Вход на сайт устарел, ответы пока хранятся в браузере. <button type="button" class="btn">Войти снова</button>';
      el.classList.add('login-fail');
      el.hidden = false;
      el.querySelector('button').onclick = webLogout;
      return;
    }
    el.innerHTML = 'Ответы сейчас не сохраняются: приложение открыто слишком давно. Закройте его полностью и откройте снова из бота, ответы не пропадут и сохранятся при следующем входе. <button type="button" class="btn">Закрыть приложение</button>';
    el.classList.add('login-fail');
    el.hidden = false;
    const b = el.querySelector('button');
    if (b) b.onclick = () => tg.close();
  }
  // Плашка в шапке «⏳ Не отправлено: N»: записи, которые не дошли до сервера за 8 с. Нажатие — отправить сейчас.
  let qEl = null, qWait = false;
  function showQ() {
    const n = mem.length;
    if (!n) { if (qEl) qEl.hidden = true; return; }
    if (!stale && !mem.some(x => Date.now() / 1000 - (x.t || 0) > 8)) {
      if (!qWait) { qWait = true; setTimeout(() => { qWait = false; showQ(); }, 9000); }
      return;
    }
    if (!qEl) {
      const head = document.querySelector('.head-text');
      if (!head) return;
      qEl = document.createElement('button');
      qEl.type = 'button';
      qEl.className = 'q-pending';
      qEl.addEventListener('click', () => {
        if (stale) { staleNote(); return; }
        if (!window.tgApi) { startLogin(); return; }
        clearTimeout(timer); timer = null; flush();
      });
      head.appendChild(qEl);
    }
    qEl.hidden = false;
    qEl.textContent = stale ? `⚠ Не отправлено: ${n}. Перезапустите приложение` : `⏳ Не отправлено: ${n} · отправить`;
  }
  window.tgQueue = (a, p) => { mem.push({ a, p, t: Math.floor(Date.now() / 1000) }); qSet(mem); flush(); };
  // ещё не отправленные записи: при загрузке прогресса их добавляем к ответу сервера
  window.tgPending = () => mem.slice();
  // сеть появилась или ученик вернулся в приложение: войти, если вход не удался, иначе отправить очередь
  const wake = () => { if (!window.tgApi) startLogin(); else { clearTimeout(timer); timer = null; flush(); } };
  window.addEventListener('online', wake);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });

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
    if (isWeb && code === 'unauthorized') { webLogout(); return; }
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
  // Вход с повторами: нет связи или сервер не ответил — пробуем снова (5 с, 10 с, … до минуты),
  // а также при появлении сети и при возврате в приложение. Раньше после двух неудач вход не повторялся,
  // и за весь сеанс ни один ответ не уходил на сервер.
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
      if (loginFails > 1 && el) { el.classList.remove('login-fail'); el.hidden = true; }
      afterLogin(res);
    });
  }
  startLogin();
  // Бот может писать (ДЗ, напоминания о серии) только тем, кто нажимал «Запустить» в чате с ботом.
  // Кто открыл приложение по ссылке и бота не запускал, у того allows_write_to_pm нет: один раз просим разрешение.
  function askWrite() {
    const u = tg.initDataUnsafe && tg.initDataUnsafe.user;
    if (!u || u.allows_write_to_pm || !tg.requestWriteAccess || !(tg.isVersionAtLeast && tg.isVersionAtLeast('6.9'))) return;
    try { if (localStorage.getItem('tgWriteAsked')) return; localStorage.setItem('tgWriteAsked', '1'); } catch (e) { return; }
    try { tg.requestWriteAccess(); } catch (e) { /* старый Телеграм */ }
  }
  function afterLogin(res) {
    Promise.resolve(res).then(res => {
    window.tgUser = res.user;
    window.tgApi = api;
    window.tgTeacher = !!res.teacher;
    if (res.profile && res.profile.last_name) {
      window.tgName = [res.profile.last_name, res.profile.first_name || (user && user.first_name)].filter(Boolean).join(' ').slice(0, 30);
      document.dispatchEvent(new CustomEvent('tg-name'));
    }
    // вход на сайт продлеваем раз в сутки (живёт 30 суток от продления; права учителя — по входу не старше суток)
    if (isWeb && Date.now() / 1000 - Number(tg.initDataUnsafe.auth_date) > 43200) api('web_refresh').then(r => {
      if (!r || !r.token) return;
      tg.initData = r.token;
      try { localStorage.setItem('webAuth', r.token); } catch (e) { /* хранилище недоступно */ }
    });
    if (res.profile && !res.profile.last_name) askProfile();
    else askWrite();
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
    // ученик учителя (или сам учитель): 2 часть проверяет учитель, фото можно, самооценки нет
    window.tgMine = res.mine === true;
    window.tgP2 = Array.isArray(res.p2)
      ? Object.fromEntries(res.p2.map(([id, a, self, teacher, max, ph, mk]) => [id, { a, self, teacher, max, ph: ph || [], mk: mk || null }])) : null;
    if (window.tgP2) for (const it of mem) {
      const id = it.p && it.p.task_id;
      if (it.a === 'p2_submit') window.tgP2[id] = { a: String(it.p.answer || '').trim().slice(0, 2000), self: null, teacher: null, max: it.p.max,
        ph: (window.tgP2[id] || {}).ph || [], mk: (window.tgP2[id] || {}).mk || null };
      else if (it.a === 'p2_self' && window.tgP2[id]) window.tgP2[id].self = it.p.score;
    }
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
    // на сайте без Телеграма имени нет — спрашиваем и его
    const fn = f.elements.first_name, needName = isWeb && fn && !(user && user.first_name);
    if (needName) { fn.closest('label').hidden = false; fn.required = true; }
    f.addEventListener('submit', e => {
      e.preventDefault();
      const last_name = f.elements.last_name.value.trim(), grade = f.elements.grade.value.trim();
      const first_name = needName ? fn.value.trim() : '';
      const msg = f.querySelector('.msg');
      if (!last_name || !grade || (needName && !first_name)) { msg.textContent = needName ? 'Заполните имя, фамилию и класс.' : 'Заполните фамилию и класс.'; return; }
      f.elements.save.disabled = true;
      api('profile', { last_name, grade, ...(first_name ? { first_name } : {}) }).then(res => {
        f.elements.save.disabled = false;
        if (!res) { msg.textContent = 'Не получилось сохранить, попробуйте ещё раз.'; return; }
        f.hidden = true;
        ogeByGrade(grade);
        askWrite();
      });
    });
  }

  // ---- Вход на сайт вне Телеграма ----
  function webTg() {
    let tok = '';
    try { tok = localStorage.getItem('webAuth') || ''; } catch (e) { return null; }
    const p = new URLSearchParams(tok);
    let user = null;
    try { user = JSON.parse(p.get('user') || 'null'); } catch (e) { /* испорчено */ }
    if (!user || !user.id || !p.get('hash')) return null;
    return { initData: tok, initDataUnsafe: { user, auth_date: p.get('auth_date') }, platform: 'web', version: '',
      ready() {}, expand() {}, close: webLogout };
  }
  function webLogout() {
    try { localStorage.removeItem('webAuth'); } catch (e) { /* хранилище недоступно */ }
    location.reload();
  }
  // форма в начале страницы (вид как у анкеты): один экземпляр на id, повторное нажатие прячет
  function webForm(id, html) {
    let f = document.getElementById(id);
    if (f) { f.hidden = !f.hidden; return null; }
    const main = document.querySelector('main');
    if (!main) return null;
    f = document.createElement('form');
    f.id = id;
    f.className = 'profile web-login';
    f.innerHTML = html;
    main.prepend(f);
    return f;
  }
  function post(body) {
    return fetch(AUTH_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(r => r.json()).catch(() => ({ error: 'network' }));
  }
  function webSave(token) {
    try { localStorage.setItem('webAuth', token); } catch (e) { return false; }
    location.reload();
    return true;
  }
  // Вход по почте: адрес → письмо с кодом из 6 цифр → код. nonce от сервера связывает код с этим браузером.
  function webLoginUi() {
    const hello = document.getElementById('hello');
    if (!hello || !document.querySelector('main')) return;
    hello.innerHTML = '<button type="button" class="web-in">Войти</button>';
    hello.hidden = false;
    hello.querySelector('button').onclick = () => {
      const f = webForm('web-login', `<h2>Вход</h2>
        <div class="row"><label>Почта <input name="email" type="email" autocomplete="email" maxlength="100" required></label>
        <label hidden>Код из письма <input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6"></label></div>
        <button name="go" class="btn solid" type="submit">Получить код</button><span class="msg"></span>`);
      if (!f) return;
      const msg = f.querySelector('.msg'), codeIn = f.elements.code;
      let nonce = '';
      f.elements.email.focus();
      f.addEventListener('submit', e => {
        e.preventDefault();
        msg.textContent = '';
        f.elements.go.disabled = true;
        const done = () => { f.elements.go.disabled = false; };
        if (!nonce) {
          post({ web: 'email_start', email: f.elements.email.value }).then(r => {
            done();
            if (!r || !r.ok) {
              msg.textContent = r && r.error === 'bad email' ? 'Проверьте адрес.' : r && (r.error === 'limit' || r.error === 'busy')
                ? 'Слишком много писем, попробуйте через час.' : 'Не получилось отправить письмо, попробуйте ещё раз.';
              return;
            }
            nonce = r.nonce;
            f.elements.email.readOnly = true;
            codeIn.closest('label').hidden = false;
            codeIn.required = true;
            codeIn.focus();
            f.elements.go.textContent = 'Войти';
            msg.textContent = 'Код отправлен на почту.';
          });
          return;
        }
        post({ web: 'email_claim', nonce, code: codeIn.value.trim() }).then(r => {
          done();
          if (r && r.ok && r.token) { if (!webSave(r.token)) msg.textContent = 'Браузер не даёт сохранить вход.'; return; }
          const err = r && r.error;
          if (err === 'expired' || err === 'tries') {   // начать заново: новое письмо
            nonce = '';
            f.elements.email.readOnly = false;
            codeIn.value = '';
            f.elements.go.textContent = 'Получить код';
          }
          msg.textContent = err === 'code' ? 'Неверный код.' : err === 'expired' || err === 'tries' ? 'Код устарел, получите новый.'
            : 'Нет связи с сервером, попробуйте ещё раз.';
        });
      });
    };
  }
  // Привязка Телеграма: бот по ссылке start=link_<nonce> присылает код из 4 цифр. nonce знает только этот браузер.
  function webLinkUi() {
    const rnd = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), x => x.toString(16).padStart(2, '0')).join('');
    let n = rnd();
    const f = webForm('web-link', `<h2>Привязать Телеграм</h2>
      <p class="muted">Прогресс, ДЗ и звёзды из Телеграма появятся здесь.</p>
      <div class="row"><a class="btn" target="_blank" rel="noopener" href="https://t.me/${BOT}?start=link_${n}">Открыть бота</a>
      <label>Код из бота <input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="4" required></label></div>
      <button name="go" class="btn solid" type="submit">Привязать</button><span class="msg"></span>`);
    if (!f) return;
    const msg = f.querySelector('.msg');
    f.addEventListener('submit', e => {
      e.preventDefault();
      f.elements.go.disabled = true;
      msg.textContent = '';
      post({ initData: tg.initData, action: 'tg_link', nonce: n, code: f.elements.code.value.trim() }).then(r => {
        f.elements.go.disabled = false;
        if (r && r.ok && r.token) {
          // неотправленные ответы — на новый id (иначе очередь осталась бы под старым)
          try {
            const to = JSON.parse(new URLSearchParams(r.token).get('user')).id;
            const old = JSON.parse(localStorage.getItem(QKEY) || '[]'), cur = JSON.parse(localStorage.getItem('tgOutbox:' + to) || '[]');
            if (old.length) localStorage.setItem('tgOutbox:' + to, JSON.stringify(cur.concat(old)));
            localStorage.removeItem(QKEY);
          } catch (e) { /* не страшно: ответы останутся в браузере */ }
          if (!webSave(r.token)) msg.textContent = 'Браузер не даёт сохранить вход.';
          return;
        }
        const err = r && r.error;
        if (err === 'expired' || err === 'tries') { n = rnd(); f.querySelector('a').href = `https://t.me/${BOT}?start=link_${n}`; }
        msg.textContent = err === 'pending' ? 'Сначала откройте бота и нажмите «Запустить».'
          : err === 'code' ? 'Неверный код.'
          : err === 'taken' ? 'Этот Телеграм уже привязан к другой почте.'
          : err === 'linked' ? 'Телеграм уже привязан.'
          : err === 'expired' || err === 'tries' ? 'Код устарел. Откройте бота ещё раз.'
          : 'Нет связи с сервером, попробуйте ещё раз.';
      });
    });
  }
})();

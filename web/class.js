// Режим занятия: учитель ведёт урок без презентации. На доске один столбец сверху вниз: разделы конспекта урока,
// потом задачи занятия (поле class урока, задачи банка, не из ДЗ); записи — поверх, справа и под каждой задачей,
// ответ и решение по кнопке. Та же доска открывается без урока: с задачами из подборки или пустая.
// Устройство доски — как в привычных онлайн-досках: инструменты слева, переходы внизу, масштаб справа внизу;
// колесо мыши листает столбец, Ctrl + колесо — масштаб к курсору, правая кнопка / пробел / «Рука» — двигать доску.
// На доске ученика каждое занятие (блок с датой) — свой столбец, новые добавляются справа.
// Записи хранятся по блокам столбца в координатах блока (карточка шириной W стоит в точке 0,0). Место блока в столбце
// считает layout(), поэтому записи не съезжают относительно текста, если соседние блоки стали длиннее или добавились.
// Экран — окно {x, y, z} на доску. Записи лежат в этом браузере (localStorage, ключ cm:<урок или доска>).
// Общая доска (кнопка «Ученикам»): ученики открывают её по ссылке #live=<код>, видят записи и пишут сами (web/live.js).
// Открывается адресом #class=<урок> или #board=<доска> (lesson.js) — window.classMode.open(L, tasks, theory).
(function () {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const W = 1100;               // ширина карточки задачи на доске
  const COLORS = ['#1B1F3B', '#0066FF', '#E53935', '#1E8E3E', '#FF6B35'];
  // вид доски (в этом браузере, cmView): фон — точки, клетка или без фона; тема — светлая или тёмная.
  // В тёмной теме карточки показываются в обратных цветах, а тёмные чернила — светлыми; записи и PDF не меняются.
  const BGS = { dots: 'Точки', grid: 'Клетка', none: 'Без фона' };
  let view = (() => { try { return { bg: 'dots', dark: false, ...JSON.parse(localStorage.getItem('cmView')) }; } catch (e) { return { bg: 'dots', dark: false }; } })();
  const inkOn = c => view.dark && c === COLORS[0] ? '#E8EAF2' : c;
  const THICK = { pen: [1, 24, 4], hl: [6, 60, 24], shape: [1, 24, 4] };   // толщина линии: от, до, сначала; у каждого инструмента своя
  const ZMIN = 0.15, ZMAX = 5;
  let LEFT = 132, TOPBAR = 72;   // место на экране под инструменты с их цветами и под верхние панели (на телефоне — меньше, см. resize)
  const ROOM_R = 300, ROOM_L = 100;   // между столбцами занятий: место для записей справа от одного и слева от следующего
  // место для записей под карточкой: у задачи, у раздела теории; если записи подходят к краю, оно растёт само
  const ROOM_T = 360, ROOM_S = 90, GROW = 160, SHEET = 600;
  const SHAPES = { line: 'Отрезок', arrow: 'Стрелка', rect: 'Прямоугольник', ell: 'Эллипс' };

  const svg = (d, extra = '') => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</svg>`;
  const I = {
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    sel: '<path d="M6 3.5l12.5 8-5.6 1.2-2.9 5.2z"/>',
    hand: '<path d="M8 12V6.2a1.4 1.4 0 012.8 0V11M10.8 11V4.8a1.4 1.4 0 012.8 0V11M13.6 11V6.2a1.4 1.4 0 012.8 0V13M8 13l-1.5-1.8a1.4 1.4 0 00-2.2 1.7l3.5 5.3A5 5 0 0012 20.5h.8a3.6 3.6 0 003.6-3.6V13"/>',
    pen: '<path d="M4 20l1-4.5L16.2 4.3a1.8 1.8 0 012.5 0l1 1a1.8 1.8 0 010 2.5L8.5 19z"/><path d="M14.3 6.2l3.5 3.5"/>',
    hl: '<path d="M9 14l-2.5 2.5L9 19l2.5-2.5M9 14l7.5-9.5 4 4L11.5 16.500zM4 21h7"/>',
    er: '<path d="M4.3 14.700l9.5-9.500a1.5 1.5 0 012.1 0l4 4a1.5 1.5 0 010 2.100L12.7 18.500H8zM9 10l5.8 5.800M8 20.500h12"/>',
    shape: '<rect x="3.5" y="9.5" width="11" height="11" rx="1"/><circle cx="15.5" cy="8.5" r="5"/>',
    line: '<path d="M5 19L19 5"/>',
    arrow: '<path d="M5 19L19 5M11 5h8v8"/>',
    rect: '<rect x="4" y="6" width="16" height="12" rx="1"/>',
    ell: '<ellipse cx="12" cy="12" rx="8.5" ry="6.5"/>',
    undo: '<path d="M8 5L4 9l4 4M4 9h10a5 5 0 010 10h-3"/>',
    redo: '<path d="M16 5l4 4-4 4M20 9H10a5 5 0 000 10h3"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    prev: '<path d="M14 6l-6 6 6 6"/>',
    next: '<path d="M10 6l6 6-6 6"/>',
    full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7h7M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01"/>',
    minus: '<path d="M6 12h12"/>',
    plus: '<path d="M6 12h12M12 6v12"/>',
  };

  let L = null, tasks = [], theory = [], lastIn = {}, blocks = [], cur = 0, store = null;
  let tool = 'pen', shape = 'arrow', color = COLORS[0];
  // свой цвет: последний выбранный на цветовом круге (localStorage cmColor)
  let mine = '#A020F0';
  try { const c = localStorage.getItem('cmColor'); if (/^#[0-9A-F]{6}$/.test(c)) mine = c; } catch (e) { /* цвет по умолчанию */ }
  const thick = Object.fromEntries(Object.entries(THICK).map(([k, v]) => [k, v[2]]));
  try { const t = JSON.parse(localStorage.getItem('cmThick')) || {}; Object.entries(THICK).forEach(([k, v]) => { if (t[k] >= v[0] && t[k] <= v[1]) thick[k] = t[k]; }); } catch (e) { /* толщина по умолчанию */ }
  let root, board, col, cv, live, cursor, ctx, lctx, V = { x: 0, y: 0, z: 1 }, vw = 0, vh = 0;
  let nums = new Map(), openNo = 0;
  let net = null;   // общая доска, см. «общая доска» ниже
  let past = [], future = [], sel = new Set(), fitted = true, els = new Map(), cardSize;

  // ---- хранилище: вставленные чистые листы и записи по блокам ----
  // Записи лежат в IndexedDB этого браузера: доска ученика копится месяцами, а в localStorage всего около 5 МБ.
  // Записи прежних версий (localStorage) переезжают при первом сохранении. Нет IndexedDB — пишем в localStorage.
  let dbP = null;
  const db = () => dbP || (dbP = new Promise((ok, no) => {
    const r = indexedDB.open('cm', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('ink');
    r.onsuccess = () => ok(r.result);
    r.onerror = r.onblocked = () => no(r.error);
  }));
  const idb = (mode, f) => db().then(d => new Promise((ok, no) => {
    const t = d.transaction('ink', mode), r = f(t.objectStore('ink'));
    t.oncomplete = () => ok(r.result);
    t.onerror = t.onabort = () => no(t.error);
  }));
  const key = id => 'cm:' + id;
  async function readStore(id) {
    let s = null;
    // копия в localStorage бывает, только если она свежее: после удачного сохранения в IndexedDB её убираем
    try { s = JSON.parse(localStorage.getItem(key(id))); } catch (e) { /* ниже — IndexedDB */ }
    if (!s) try { s = await idb('readonly', o => o.get(key(id))); } catch (e) { /* записей нет */ }
    s = s || {};
    return { blank: s.blank || {},     // id задачи или раздела теории → число чистых листов после неё
      ink: s.ink || {} };              // ключ блока → [штрих]
  }
  let writeNo = 0;
  function writeStore(id, s, leaving) {
    const no = ++writeNo;
    // страницу закрывают: IndexedDB может не успеть, а localStorage пишет сразу
    if (leaving) try { localStorage.setItem(key(id), JSON.stringify(s)); } catch (e) { /* не поместилось — надежда на IndexedDB */ }
    idb('readwrite', o => o.put(s, key(id))).then(() => { if (no === writeNo) try { localStorage.removeItem(key(id)); } catch (e) { /* и не было */ } }, () => {
      try { localStorage.setItem(key(id), JSON.stringify(s)); }
      catch (e) { flash('Не хватает места в браузере: последние записи не сохранились. Скачайте PDF и удалите старые доски.'); }
    });
  }
  // удалить записи доски (lesson.js, список досок)
  function forget(id) {
    try { localStorage.removeItem(key(id)); } catch (e) { /* без хранилища записей и нет */ }
    return idb('readwrite', o => o.delete(key(id))).catch(() => {});
  }
  let saveTimer = 0;
  function saveNow(leaving) {
    clearTimeout(saveTimer);
    saveTimer = 0;
    if (!L || student()) return;   // записи общей доски у ученика хранит только сервер
    Object.keys(store.ink).forEach(k => { if (!store.ink[k].length) delete store.ink[k]; });
    writeStore(L.id, store, leaving === true);
  }
  function save() { publish(); if (net && net.key) net.conn.setAt(); clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 500); }

  // ---- общая доска ----
  // net — {id, key (у учителя), by, known: код линии → {k, st} (что уже отправлено или получено), sent — отправленный состав доски, conn, follow, at, late}.
  // Линии неизменяемы, поэтому своё изменение находим сравнением записей с known; у линии код i и автор b.
  const student = () => !!(net && !net.key);
  // ученик стирает и двигает только свои записи
  const canEdit = st => !student() || !st.b || st.b === net.by;
  const newId = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), x => (x % 36).toString(36)).join('');
  function publish() {
    if (!net || !net.ready) return;
    const ops = [], seen = new Set();
    Object.entries(store.ink).forEach(([k, list]) => list.forEach(st => {
      if (!st.i) { st.i = newId(12); st.b = net.by; }
      seen.add(st.i);
      const was = net.known.get(st.i);
      if (was && was.st === st && was.k === k) return;
      net.known.set(st.i, { k, st });
      ops.push({ i: st.i, k, b: st.b, d: { m: st.m, c: st.c, w: st.w, p: st.p } });
    }));
    for (const [i, was] of net.known) if (!seen.has(i)) { net.known.delete(i); ops.push({ i, k: was.k, b: was.st.b, d: null }); }
    if (ops.length) net.conn.push(ops);
    const now = JSON.stringify(netMeta());
    if (net.key && now !== net.sent) { net.sent = now; net.conn.setMeta(netMeta()); }
  }
  const netMeta = () => ({ lesson: L.board ? null : L.id, ids: L.board ? L.ids : [], exam: L.exam, blank: store.blank });
  // линию прислал другой браузер: рисуем, только если в ней всё на месте
  const good = d => d && (SHAPES[d.m] || ['pen', 'hl', 'er'].includes(d.m)) && d.w > 0 && d.w <= 100 && (d.m === 'er' || /^#[0-9a-f]{6}$/i.test(d.c))
    && Array.isArray(d.p) && d.p.length >= 3 && d.p.length % 3 === 0 && d.p.every(Number.isFinite);
  function receive(ops, first) {
    if (!net) return;
    const map = new Map();
    ops.forEach(o => {
      if (typeof o.i !== 'string' || typeof o.k !== 'string' || (o.d && !good(o.d))) return;
      const was = net.known.get(o.i);
      if (was && o.d && was.k === o.k && JSON.stringify(was.st.p) === JSON.stringify(o.d.p)) return;
      if (!was && !o.d && !first) return;
      map.set(o.i, { k: o.k, st: o.d ? { ...o.d, i: o.i, b: o.b } : null });
    });
    if (map.size) {
      // то же изменение — и в шаги отмены: своя отмена не должна убирать чужие записи. Общие массивы шагов остаются общими.
      const memo = new Map(), fresh = {};
      map.forEach(({ k, st }) => { if (st) (fresh[k] = fresh[k] || []).push(st); });
      const patch = ink => {
        const out = {};
        new Set([...Object.keys(ink), ...Object.keys(fresh)]).forEach(k => {
          const list = ink[k] || NONE;
          let m = memo.get(list);
          if (!m) memo.set(list, m = {});
          if (!m[k]) {
            const add = new Set(fresh[k] || []);
            let same = !add.size;
            const next = [];
            list.forEach(st => {
              const r = st.i && map.get(st.i);
              if (!r) { next.push(st); return; }
              same = false;
              if (r.st && add.delete(r.st)) next.push(r.st);   // на прежнем месте: порядок линий не меняется
            });
            m[k] = same ? list : [...next, ...add];
          }
          if (m[k].length || ink[k]) out[k] = m[k];
        });
        return out;
      };
      store.ink = patch(store.ink);
      [...past, ...future].forEach(s => { s.ink = patch(s.ink); });
      if (drag && drag.before) drag.before.ink = patch(drag.before.ink);
      map.forEach(({ k, st }, i) => { if (st) net.known.set(i, { k, st }); else net.known.delete(i); });
      sel = new Set([...sel].map(st => (map.has(st.i) ? map.get(st.i).st : st)).filter(Boolean));
      clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 300);
    }
    if (first) { net.ready = true; publish(); }
    if (!map.size) return;
    if (store.ink.free && !blocks.some(b => b.free) && !drag) buildBlocks();
    // во время рисования столбец не двигаем
    if (drag) { net.late = true; paint(); } else layout();
  }
  const NONE = [];
  function settle() {
    if (!net || drag) return;
    if (net.late) { net.late = false; layout(); }
    if (net.wait) { net.wait = false; if (net.follow) goAt(); }
  }
  // ученик: учитель вставил или убрал чистый лист
  function takeMeta(m) {
    if (!net || !m) return;
    if (net.meta && JSON.stringify([m.lesson, m.ids]) !== net.meta) { location.reload(); return; }   // учитель добавил задачи
    net.meta = JSON.stringify([m.lesson, m.ids]);
    const blank = JSON.stringify(m.blank || {});
    if (blank === JSON.stringify(store.blank) || drag) return;
    store.blank = JSON.parse(blank);
    [...past, ...future].forEach(s => { s.blank = { ...store.blank }; });
    buildBlocks();
    layout();
    if (net.follow) goAt();   // учитель мог уже перейти на новый лист
  }
  // ученик идёт за учителем, пока не пролистает сам; кнопка «За учителем» возвращает
  function takeAt(at) {
    if (!net || typeof at.k !== 'string' || !Number.isFinite(at.y)) return;
    const called = net.at && at.c !== undefined && at.c !== net.at.c;   // учитель нажал «Все ко мне»
    net.at = at;
    clearTimeout(sameTimer);
    sameTimer = setTimeout(sameLook, 4000);
    if (called && !net.follow) { net.follow = true; ui(); }
    if (net.follow && drag) net.wait = true;
    else if (net.follow) goAt();
  }
  // карточка у ученика другой высоты, чем у учителя (браузер сам увеличил шрифт) — записи не совпадут с текстом, говорим об этом
  let sameTimer = 0;
  function sameLook() {
    const b = net && !net.told && net.at && net.at.h > 0 && blocks.find(x => x.key === net.at.k);
    if (!b || b.blank || Math.abs(b.el.offsetHeight - net.at.h) <= 8) return;
    net.told = true;
    flash('Браузер показывает текст другого размера, записи могут не совпасть с условием. Откройте ссылку в Chrome или Safari.', true);
    const el = root.querySelector('.cm-flash'), text = el.textContent;
    setTimeout(() => { if (el.textContent === text) flash(''); }, 15000);
  }
  function goAt() {
    const b = net.at && blocks.find(x => x.key === net.at.k);
    if (!b) return;
    const a = net.at;
    if (a.x1 > a.x0 && a.y1 > a.y) {
      // всё окно учителя — в окно ученика; у высокого окна допускаем, что низ не поместится, иначе текст стал бы мелким
      const zw = (vw - LEFT - (vw < 700 ? 8 : 24)) / (a.x1 - a.x0), zh = (vh - TOPBAR) / (a.y1 - a.y);
      const z = Math.max(ZMIN, Math.min(ZMAX, zw, Math.max(zh, zw * 0.6), Math.max(1.1, a.z || 0)));
      V = { x: LEFT - (b.x + a.x0) * z, y: 0, z };
      fitted = a.x0 === 0 && a.x1 === W && Math.abs(z - fitZ()) < 0.001;
    } else aimX(b);
    V.y = TOPBAR - (b.y + a.y) * V.z;
    setCur(blocks.indexOf(blocks.find(x => x.key === a.s) || b));   // тот же блок, что у учителя
    apply();
  }
  // окно учителя для учеников: {k: блок, s: текущий блок (бывает и заголовком), x0, y, x1, y1 — видимая часть доски в координатах блока, z — масштаб, h — высота карточки, c — номер вызова «Все ко мне»}.
  // Пустое место по бокам от карточек и записей не считаем: на телефоне из-за него всё было бы мельче.
  function teacherAt() {
    if (!net || !net.key || !blocks.length) return null;
    const b = blocks.slice(cur).find(q => !q.head) || S();   // заголовки занятий сервер блоками не считает
    const w = { x0: (LEFT - V.x) / V.z, y0: (TOPBAR - V.y) / V.z, x1: (vw - V.x) / V.z, y1: (vh - V.y) / V.z };
    let a = Infinity, z = -Infinity;
    const add = (l, t, r, d) => { if (l < w.x1 && r > w.x0 && t < w.y1 && d > w.y0) { a = Math.min(a, l); z = Math.max(z, r); } };
    blocks.forEach(q => {
      add(q.x, q.y, q.x + W, q.y1);
      // край записей — с шагом 200: иначе от каждой линии у края масштаб у учеников менялся бы
      inkOf(q).forEach(st => { const f = boxOf(st), l = f[0] < 0 ? Math.floor(f[0] / 200) * 200 : 0, r = f[2] > W ? W + Math.ceil((f[2] - W) / 200) * 200 : W; add(q.x + l, q.y + f[1], q.x + r, q.y + f[3]); });
    });
    const x0 = Math.max(w.x0, a), x1 = Math.min(w.x1, z), ok = x1 - x0 > 100;
    return { k: b.key, s: S().key, x0: Math.round((ok ? x0 : w.x0) - b.x), y: Math.round(w.y0 - b.y), x1: Math.round((ok ? x1 : w.x1) - b.x), y1: Math.round(w.y1 - b.y),
      z: Math.round(V.z * 100) / 100, h: b.blank ? 0 : b.h, c: net.call };
  }
  function callAll() {
    net.call = Math.floor(Date.now() / 1000) % 1e6;
    net.conn.setAt();
    flash('Ученики переходят к вашему окну.');
  }
  const loose = () => { if (student() && net.follow) { net.follow = false; ui(); } };
  // нажатие всегда ведёт к учителю; отстать от него — просто пролистать
  function followNow() { net.follow = true; if (net.at) goAt(); else flash('Жду связи с учителем.'); ui(); }
  function join(o) {
    net = { id: o.id, key: o.key || null, by: o.key ? 't' : o.by, known: new Map(), sent: '', follow: true, at: null, wait: false, call: 0, ready: false, peers: 0, ok: true };
    const my = net, on = f => (...a) => { if (net === my) f(...a); };
    net.conn = window.boardLive.connect({
      id: o.id, key: o.key, by: o.by, meta: o.key ? netMeta() : null,
      onOps: on(receive), onMeta: on(takeMeta), onAt: on(takeAt), getAt: () => (net === my ? teacherAt() : null), onCur: on(takeCur),
      name: myName, onAsk: on(() => askName(false)),
      onHi: on(n => { if (!n && !onlyName()) net.conn.ask(); }),
      onPeers: on(n => { net.peers = n; ui(); }),
      onState: on(ok => { if (ok !== net.ok) { net.ok = ok; flash(ok ? 'Связь восстановлена.' : 'Нет связи. Записи отправятся, когда она появится.', !ok); } }),
      onGone: on(() => { const was = student(); leaveNet(); if (L.share) L.share.forget(); shareBox(); ui(); flash(was ? 'Учитель закрыл эту доску.' : 'Доска для учеников больше не открывается. Создайте новую ссылку.', true); }),
    });
    if (o.key) net.sent = JSON.stringify(netMeta());
  }
  function leaveNet() { if (net) { net.conn.stop(); net = null; [...curs.keys()].forEach(dropCur); } }

  // ---- имена на курсорах. Главное — имя, которое пришло от ученика: из приложения (tgName) или введённое в браузере (cmMe);
  // оно идёт участникам напрямую вместе с курсором, в базу не пишется. Имени нет, а ученик на доске один и учитель
  // привязал её к ученику из кабинета — подставляем его (не покидает браузер учителя), иначе спрашиваем у ученика.
  // Название доски учитель пишет для себя, на курсор его не ставим ----
  function onlyName() {
    if (!net || net.peers > 1) return '';
    const kids = L.who ? L.who.kids() : [];
    return kids.length === 1 ? kids[0][1] : '';
  }
  let meMem = '';
  // в приложении — имя из профиля
  const myName = () => { if (window.tgName) return window.tgName; try { return localStorage.getItem('cmMe') || meMem; } catch (e) { return meMem; } };
  document.addEventListener('tg-name', () => { if (student()) net.conn.rename(); });
  function askName(again) {
    const box = root.querySelector('.cm-mebox');
    if (!box.hidden || (!again && (myName() || net.asked))) return;
    net.asked = true;
    closeBoxes(box);
    box.innerHTML = `<form><p>Как вас зовут? Имя увидят рядом с вашим курсором учитель и другие ученики на этой доске.</p><input maxlength="30" autocomplete="off" aria-label="Ваше имя" placeholder="Имя и фамилия">
      <div class="cm-share-b"><button class="cm-b cm-t cm-main" type="submit">Готово</button><button class="cm-b cm-t" type="button" data-c="noname">Не сейчас</button></div></form>`;
    box.querySelector('input').value = myName();
    box.hidden = false;
    box.querySelector('form').addEventListener('submit', e => {
      e.preventDefault();
      meMem = box.querySelector('input').value.trim();
      try { localStorage.setItem('cmMe', meMem); } catch (x) { /* до закрытия страницы */ }
      box.hidden = true;
      if (net) net.conn.rename();
    });
  }

  // ---- курсоры друг друга: место — в координатах блока, поэтому масштаб и окно у каждого могут быть свои ----
  const curs = new Map();   // код участника → {el, k, x, y, timer}
  let myPtr = null, mySent = '';
  function sendCur() {
    if (!net) return;
    let c = null;
    if (myPtr && blocks.length) {
      const [x, y] = world(myPtr), b = blocks[blockAt(x, y)];
      c = { k: b.key, x: Math.round(x - b.x), y: Math.round(y - b.y) };
    }
    const s = JSON.stringify(c);
    if (s !== mySent) { mySent = s; net.conn.setCur(c); }
  }
  function trackCur(e) {
    const on = e.target === live && e.type !== 'pointerleave' && !(e.pointerType === 'touch' && /up|cancel/.test(e.type));
    myPtr = on ? { clientX: e.clientX, clientY: e.clientY } : null;
    sendCur();
  }
  function dropCur(id) { const c = curs.get(id); if (c) { clearTimeout(c.timer); c.el.remove(); curs.delete(id); } }
  function takeCur(id, p, name) {
    if (!p) { dropCur(id); return; }
    if (typeof p.k !== 'string' || !Number.isFinite(p.x) || !Number.isFinite(p.y)) return;
    let c = curs.get(id);
    if (!c) {
      if (curs.size >= 8) return;
      const used = [...curs.values()].map(x => x.color), color = id === 't' ? '#0052CC' : ['#E4572E', '#1E8E3E', '#8E24AA', '#B26A00'].find(x => !used.includes(x)) || '#E4572E';
      const el = document.createElement('div');
      el.className = 'cm-peer';
      el.innerHTML = `<svg width="24" height="26" viewBox="0 0 24 26"><path d="M3 2v18l4.8-4.4 3.2 7.4 3.2-1.4-3.2-7.200H18z" fill="${color}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg><span style="background:${color}"></span>`;
      board.appendChild(el);
      curs.set(id, c = { el, color });
    }
    c.el.querySelector('span').textContent = id === 't' ? 'Учитель' : name || onlyName() || 'Ученик';
    const jump = c.k !== p.k;
    Object.assign(c, { k: p.k, x: p.x, y: p.y });
    c.el.classList.toggle('glide', !jump);
    placeCur(c);
    clearTimeout(c.timer);
    c.timer = setTimeout(() => dropCur(id), 30000);   // давно не двигался
  }
  function placeCur(c) {
    const b = blocks.find(x => x.key === c.k);
    c.el.hidden = !b;
    if (b) c.el.style.transform = `translate(${V.x + (b.x + c.x) * V.z}px,${V.y + (b.y + c.y) * V.z}px)`;
  }
  // окно «Ученикам» у учителя: ссылка, сколько учеников на доске, закрыть доступ. L.share даёт lesson.js
  function shareBox(text) {
    const box = root.querySelector('.cm-share');
    if (box.hidden) return;
    const s = L.share, url = net && s.url(net.id);
    box.innerHTML = text ? `<p>${text}</p>` : !s.key() ? '<p>Чтобы открыть доску ученикам, браузер должен узнать вас. Откройте банк в Телеграме и нажмите там «Доски» или «На доску»: откроется этот сайт, и кнопка заработает. Это нужно один раз на каждом компьютере.</p>'
      : net ? `<p>Через Телеграм: имя из приложения</p><div class="cm-link"><input readonly data-u="tg" value="${esc(s.tg(net.id))}" aria-label="Ссылка через Телеграм"><button class="cm-b cm-t cm-main" type="button" data-c="copy">Скопировать</button></div>
        <p>В браузере: без входа, имя вводит ученик</p><div class="cm-link"><input readonly data-u="web" value="${esc(url)}" aria-label="Ссылка для браузера"><button class="cm-b cm-t" type="button" data-c="copy">Скопировать</button></div>
        <div class="cm-share-b"><button class="cm-b cm-t" type="button" data-c="unshare">Закрыть доступ</button></div>`
      : '<p>Ученик откроет эту доску по ссылке, увидит ваши записи и сможет писать сам.</p><div class="cm-share-b"><button class="cm-b cm-t cm-main" type="button" data-c="mkshare">Создать ссылку</button></div>';
  }
  // ---- работа на занятии: доска связана с учениками из приложения (L.who, lesson.js; на занятии в группе — несколько),
  // у задачи — итог каждого: «Сам», «С подсказкой», «Не решил». Итоги уходят в журнал ответов ученика (сервер board "mark"),
  // оттуда — в статистику и отчёт ----
  let whoList = null, pendMark = null;
  const MK = { self: '✓ Сам', help: 'С подсказкой', no: '✗ Не решил' };
  function closeBoxes(but) { root.querySelectorAll('.cm-whobox, .cm-markbox, .cm-lookbox, .cm-mebox').forEach(x => { if (x !== but) x.hidden = true; }); }
  function toggleWho() { const box = root.querySelector('.cm-whobox'); closeBoxes(box); box.hidden = !box.hidden; if (!box.hidden) whoBox(); ui(); }
  function whoBox(text) {
    const box = root.querySelector('.cm-whobox'), w = L.who;
    if (box.hidden) return;
    if (text || !w.key()) {
      box.innerHTML = `<p>${text || 'Чтобы связать доску с учениками, браузер должен узнать вас. Откройте банк в Телеграме и нажмите там «Доски» или «На доску». Это нужно один раз на каждом компьютере.'}</p>`;
      return;
    }
    if (!whoList) {
      box.innerHTML = '<p>Загружаю учеников…</p>';
      const lesson = L;
      window.boardLive.req({ board: 'students', key: w.key() }).then(r => {
        if (L !== lesson) return;
        if (!r.students) { whoBox(r.fail === 400 || r.fail === 401 ? 'Сервер ещё не обновлён: обновите код функции в Supabase.' : r.fail === 403 ? 'Сервер вас не узнал. Откройте «Доски» из Телеграма ещё раз.' : 'Не получилось загрузить учеников. Проверьте интернет.'); return; }
        whoList = r.students;
        whoBox();
      });
      return;
    }
    // сначала отмеченные, похожие на название доски, потом свои, потом остальные; группы из кабинета — кнопками
    const on = new Set(w.kids().map(k => k[0]));
    const t = (L.title || '').toLowerCase().split(/\s+/).filter(x => x.length > 2), hit = n => t.some(x => n.toLowerCase().includes(x)) ? 1 : 0;
    const list = [...whoList].sort((a, b) => (on.has(b[0]) - on.has(a[0])) || hit(b[1]) - hit(a[1]) || b[3] - a[3] || a[1].localeCompare(b[1], 'ru'));
    const groups = [...new Set(whoList.map(x => x[4]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru', { numeric: true }));
    box.innerHTML = `<p>Кто на занятии?</p>
      ${groups.length ? `<div class="cm-who-g">${groups.map(g => `<button class="cm-b cm-t" type="button" data-grp="${esc(g)}">👥 ${esc(g)}</button>`).join('')}</div>` : ''}
      <input class="cm-who-q" placeholder="Поиск по фамилии" autocomplete="off" aria-label="Поиск ученика">
      <div class="cm-who-l">${list.map(([id, n, g]) => `<button class="cm-b cm-t" type="button" data-sid="${id}" data-n="${esc(n.toLowerCase())}" aria-pressed="${on.has(id)}">${esc(n)}${g ? ` <small>${esc(g)}</small>` : ''}</button>`).join('')}</div>
      <div class="cm-share-b"><button class="cm-b cm-t cm-main" type="button" data-c="whook">Готово</button></div>`;
    const q = box.querySelector('.cm-who-q');
    q.addEventListener('input', () => { const v = q.value.trim().toLowerCase(); box.querySelectorAll('[data-sid]').forEach(b => { b.hidden = !!v && !b.dataset.n.includes(v); }); });
  }
  // отметки в окне меняются сразу, сохраняются по «Готово»
  function pickSid(b) { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); }
  function pickGroup(g) {
    const ids = whoList.filter(x => x[4] === g).map(x => String(x[0])), bs = [...root.querySelectorAll('.cm-whobox [data-sid]')].filter(b => ids.includes(b.dataset.sid));
    const all = bs.every(b => b.getAttribute('aria-pressed') === 'true');
    bs.forEach(b => b.setAttribute('aria-pressed', String(!all)));
  }
  async function whoOk() {
    const box = root.querySelector('.cm-whobox');
    const kids = [...box.querySelectorAll('[data-sid][aria-pressed="true"]')].map(b => { const id = +b.dataset.sid; return [id, (whoList.find(x => x[0] === id) || [])[1] || '']; });
    whoBox('Сохраняю…');
    const ok = await L.who.link(kids);
    box.hidden = true;
    paintMarks();
    if (!ok) flash('Не все итоги задач дошли до сервера. Они отправятся, когда доска откроется снова.');
    else if (pendMark && kids.length) { const p = pendMark; pendMark = null; if (kids.length === 1) setMark(p.m, kids[0][0], p.i); else toggleMarks(); }
    pendMark = null;
    ui();
  }
  // итог задачи у ученика sid (на доске одного ученика — у него); повторное нажатие снимает итог
  async function setMark(m, sid, i = cur) {
    const b = blocks[i], kids = L.who ? L.who.kids() : [];
    if (!b || !b.t || !L.who) return;
    if (!kids.length) { pendMark = { m, i }; const box = root.querySelector('.cm-whobox'); closeBoxes(box); box.hidden = false; whoBox(); ui(); return; }
    sid = sid || kids[0][0];
    const was = ((L.who.marks()[b.t.id] || {})[sid] || {}).m, now = was === m ? null : m;
    const day = blocks.slice(0, i + 1).reverse().find(x => x.head === 'day');
    const p = L.who.mark(b.t.id, sid, now, day ? day.tok.slice(4) : '');
    paintMarks();
    markBox();
    ui();
    if (!(await p)) flash('Итог сохранён на этом компьютере, но не дошёл до сервера. Отправится, когда доска откроется снова.');
  }
  // на занятии в группе: окно с итогами каждого ученика по текущей задаче
  function toggleMarks() { const box = root.querySelector('.cm-markbox'); closeBoxes(box); box.hidden = !box.hidden; markBox(); ui(); }
  function markBox() {
    const box = root.querySelector('.cm-markbox'), s = S();
    if (box.hidden) return;
    if (!s.t) { box.hidden = true; return; }
    const mk = L.who.marks()[s.t.id] || {};
    box.innerHTML = `<p>Задача ${taskNo(s.t) || ''}: итоги</p>${L.who.kids().map(([id, n]) => `<div class="cm-mk-row"><span>${esc(n)}</span>${Object.entries(MK).map(([m, t]) =>
      `<button class="cm-b cm-t cm-mk-${m}" type="button" data-mark="${m}" data-for="${id}" aria-pressed="${(mk[id] || {}).m === m}">${t}</button>`).join('')}</div>`).join('')}`;
  }
  // метка на карточке: у одного ученика — его итог, у группы — сколько сам / с подсказкой / не решил
  function paintMarks() {
    const all = L.who ? L.who.marks() : {}, kids = L.who ? L.who.kids() : [];
    blocks.forEach(b => {
      if (!b.t) return;
      const mk = all[b.t.id] || {}, ms = kids.map(k => (mk[k[0]] || {}).m).filter(Boolean);
      const n = m => ms.filter(x => x === m).length;
      const [cls, text] = !ms.length ? ['', ''] : kids.length === 1 ? [ms[0], MK[ms[0]]] : ['mix', `✓ ${n('self')} · ½ ${n('help')} · ✗ ${n('no')}`];
      if (cls) { b.el.dataset.mark = cls; b.el.dataset.mt = text; } else { delete b.el.dataset.mark; delete b.el.dataset.mt; }
    });
  }

  // ---- вид доски ----
  function toggleLook() { const box = root.querySelector('.cm-lookbox'); closeBoxes(box); box.hidden = !box.hidden; lookBox(); ui(); }
  function lookBox() {
    const box = root.querySelector('.cm-lookbox');
    if (box.hidden) return;
    const b = (attr, t, on) => `<button class="cm-b cm-t" type="button" ${attr} aria-pressed="${on}">${t}</button>`;
    box.innerHTML = `<p>Фон</p><div class="cm-share-b">${Object.entries(BGS).map(([k, t]) => b(`data-bg="${k}"`, t, view.bg === k)).join('')}</div>
      <p class="cm-look-h">Тема</p><div class="cm-share-b">${b('data-dark="0"', 'Светлая', !view.dark)}${b('data-dark="1"', 'Тёмная', view.dark)}</div>${student() && !window.tgName ? `<p class="cm-look-h">Имя у курсора</p><button class="cm-b cm-t" type="button" data-c="myname">${esc(myName() || 'Подписаться')}</button>` : ''}`;
  }
  function setView(v) {
    view = { ...view, ...v };
    try { localStorage.setItem('cmView', JSON.stringify(view)); } catch (e) { /* до закрытия страницы */ }
    showView();
    lookBox();
    apply();
  }
  function showView() {
    root.classList.toggle('cm-dark', view.dark);
    root.dataset.bg = view.bg;
    curKind = '';
  }

  function toggleShare() { const box = root.querySelector('.cm-share'); box.hidden = !box.hidden; shareBox(); ui(); }
  function makeShare() {
    const lesson = L;
    shareBox('Создаю…');
    window.boardLive.create(L.share.key(), netMeta()).then(r => {
      if (L !== lesson) return;
      if (!r.id) {
        shareBox(r.fail === 401 ? 'Сервер ещё не обновлён: общей доски в нём нет.' : r.fail === 403 ? 'Сервер вас не узнал. Откройте «Доски» из Телеграма ещё раз.' : 'Не получилось создать ссылку. Проверьте интернет и попробуйте ещё раз.');
        return;
      }
      L.share.remember(r.id);
      join({ id: r.id, key: L.share.key() });
      shareBox();
      ui();
    });
  }
  function copyShare(b) {
    const done = () => { b.textContent = 'Скопировано'; setTimeout(() => { b.textContent = 'Скопировать'; }, 1500); };
    const i = b.parentNode.querySelector('input');
    if (navigator.clipboard) navigator.clipboard.writeText(i.value).then(done, () => i.select()); else i.select();
  }
  function unShare(b) {
    if (!armed(b, 'Нажмите ещё раз: ссылка перестанет открываться, а на этом компьютере все записи останутся.')) return;
    const lesson = L, id = net.id;
    window.boardLive.close(net.key, id).then(r => {
      if (L !== lesson || !net || net.id !== id) return;
      if (r.fail !== undefined && r.fail !== 404) { flash('Не получилось закрыть доступ. Проверьте интернет и попробуйте ещё раз.'); return; }
      leaveNet();
      L.share.forget();
      shareBox();
      ui();
    });
  }

  // блоки столбца: {key, id, part, th | t | blank, el, y — где стоит карточка, y0…y1 — вся полоса блока, h}
  function buildBlocks() {
    const list = [];
    const add = (s, id, part) => {
      list.push({ ...s, id, part });
      for (let i = 1; i <= (store.blank[id] || 0); i++) list.push({ key: `b:${id}:${i}`, blank: true, after: id, i, part });
    };
    // раздел узнаём по названию: конспект могут дополнить, а записи должны остаться у своего раздела
    // доска без урока: items по порядку — {key, tok, t | th, head: 'day' | 'lesson', name}; на ней бывают несколько занятий
    if (L.items) {
      if (!L.items.length || (store.ink.free || []).length) add({ key: 'free', blank: true, free: true }, 'free', 'tasks');   // писали, пока доска была пустой
      L.items.forEach(x => add(x, x.t ? x.t.id : x.key, 'tasks'));
    }
    theory.forEach(th => add({ key: 's:' + th.title, th }, 's:' + th.title, 'theory'));
    if (!L.items) tasks.forEach(t => add({ key: 't:' + t.id, t }, t.id, 'tasks'));
    if (!list.length) add({ key: 'free', blank: true, free: true }, 'free', 'tasks');
    // задачи нумеруются заново в каждом занятии
    let n = 0;
    nums = new Map();
    list.forEach(b => { if (b.head === 'day') n = 0; if (b.t) nums.set(b.t, ++n); });
    // готовые карточки не пересоздаём: в них уже загружены рисунки и анимации
    list.forEach(b => {
      b.el = els.get(b.key);
      if (b.el) return;
      b.el = document.createElement('div');
      b.el.className = 'cm-card cm-page cond' + (b.free ? ' cm-free' : '');
      els.set(b.key, b.el);
      if (!b.blank) { fillCard(b.el, b); cardSize.observe(b.el); }
    });
    blocks = list;
    col.replaceChildren(...list.map(b => b.el));
    cur = Math.min(cur, list.length - 1);
    paintMarks();
  }
  // занятие, к которому относится текущий блок: блоки от заголовка с датой до следующего
  function lessonPart() {
    let a = cur, z = cur + 1;
    while (a > 0 && blocks[a].head !== 'day') a--;
    while (z < blocks.length && blocks[z].head !== 'day') z++;
    return blocks.slice(a, z);
  }
  const S = () => blocks[cur];
  const inkOf = b => store.ink[b.key] || [];
  const hasInk = b => inkOf(b).some(st => st.m !== 'er');

  // Любое изменение — новые массивы штрихов (сами штрихи не меняются), поэтому для отмены хватает копии оглавления.
  const snapshot = () => ({ ink: { ...store.ink }, blank: { ...store.blank } });
  function remember(snap) { past.push(snap); if (past.length > 300) past.shift(); future = []; }
  // patch — {ключ блока: новый массив штрихов}
  function change(patch) {
    remember(snapshot());
    Object.assign(store.ink, patch);
    save();
    layout();
  }
  function step(from, to) {
    if (!from.length || drag) return;
    to.push(snapshot());
    const snap = from.pop(), was = store.ink;
    store.ink = { ...snap.ink };
    const n = JSON.stringify(store.blank) !== JSON.stringify(snap.blank);
    store.blank = { ...snap.blank };
    sel.clear();
    save();
    if (n) buildBlocks();
    layout();
    // изменение не на экране — показываем его
    const list = blocks.filter(b => (was[b.key] || []).length !== inkOf(b).length || inkOf(b).some((st, i) => st !== was[b.key][i]));
    if (list.length && !list.some(b => b.y1 * V.z + V.y > TOPBAR && b.y0 * V.z + V.y < vh - 60 && (b.x + W) * V.z + V.x > LEFT && b.x * V.z + V.x < vw - 60)) goTo(blocks.indexOf(list[0]));
  }

  // ---- разметка ----
  const btn = (attr, icon, title, cls = '') => `<button class="cm-b ${cls}" type="button" ${attr} title="${title}" aria-label="${title}">${svg(I[icon])}</button>`;
  function build() {
    root = document.createElement('div');
    root.id = 'cm';
    root.className = 'cm';
    root.innerHTML = `
      <div class="cm-board"><div class="cm-stack"></div><canvas class="cm-cv"></canvas><canvas class="cm-live"></canvas></div>
      <div class="cm-p cm-top">${btn('data-c="close"', 'close', 'Закрыть (Esc)')}<span class="cm-ttl"></span><input class="cm-name" maxlength="80" aria-label="Название доски" title="Название доски: можно изменить" autocomplete="off" hidden></div>
      <div class="cm-p cm-right">
        <button class="cm-b cm-t" type="button" data-c="who" title="Ученик в приложении: итоги задач пойдут в его статистику и отчёт" hidden></button>
        <button class="cm-b cm-t" type="button" data-c="share" title="Открыть доску ученикам по ссылке" hidden></button>
        <button class="cm-b cm-t" type="button" data-c="follow" title="Перейти к окну учителя и листать вслед за ним" hidden>За учителем</button>
        <button class="cm-b cm-t" type="button" data-c="callall" title="Перевести всех учеников к вашему окну" hidden>Все ко мне</button>
        <button class="cm-b cm-t" type="button" data-c="ans" title="Ответ (A)">Ответ</button>
        <button class="cm-b cm-t" type="button" data-c="sol" title="Решение (S)">Решение</button>
        <button class="cm-b cm-t" type="button" data-c="pdf" title="Скачать занятие с записями">PDF</button>
        <button class="cm-b cm-t" type="button" data-c="ref" title="Справочные данные (R)">Справка</button>
        <button class="cm-b cm-t" type="button" data-c="look" title="Фон и тема доски">Вид</button>
        ${btn('data-c="full"', 'full', 'Во весь экран (F)')}
      </div>
      <div class="cm-ans cm-p" hidden></div>
      <div class="cm-share cm-p" hidden></div>
      <div class="cm-share cm-whobox cm-p" hidden></div>
      <div class="cm-share cm-markbox cm-p" hidden></div>
      <div class="cm-share cm-lookbox cm-p" hidden></div>
      <div class="cm-share cm-mebox cm-p" hidden></div>
      <div class="cm-toc cm-p" hidden></div>
      <div class="cm-left">
        <div class="cm-p">
          ${btn('data-tool="sel"', 'sel', 'Выделить и передвинуть (V)')}
          ${btn('data-tool="hand"', 'hand', 'Рука: двигать доску (H, пробел или правая кнопка)')}
          ${btn('data-tool="pen"', 'pen', 'Перо (P)')}
          ${btn('data-tool="hl"', 'hl', 'Маркер (M)')}
          ${btn('data-tool="shape"', 'shape', 'Фигуры (L)')}
          ${btn('data-tool="er"', 'er', 'Ластик: стирает линию целиком (E)')}
        </div>
        <div class="cm-p">
          ${btn('data-c="undo"', 'undo', 'Отменить (Ctrl+Z)')}
          ${btn('data-c="redo"', 'redo', 'Вернуть (Ctrl+Y)')}
          ${btn('data-c="clear"', 'trash', 'Стереть все записи у этой задачи')}
        </div>
        <div class="cm-p">${btn('data-c="calc"', 'calc', 'Калькулятор (K)')}</div>
      </div>
      <div class="cm-p cm-opt">
        <div class="cm-o-sh">${Object.entries(SHAPES).map(([k, v]) => btn(`data-shape="${k}"`, k, v)).join('')}</div>
        <div class="cm-o-sz"><span><i></i></span><input type="range" step="1" aria-label="Толщина линии" title="Толщина линии"></div>
        <div class="cm-o-col">${COLORS.map((c, i) => `<button class="cm-b cm-col" type="button" data-color="${c}" title="Цвет (${i + 1})"><i style="background:${c}"></i></button>`).join('')}<button class="cm-b cm-col cm-mycol" type="button" data-c="mycol" title="Свой цвет (6)"><i><u></u></i></button></div>
      </div>
      <div class="cm-p cm-wheel" hidden><div class="cm-wh" title="Цвет"><i></i><b></b></div><input type="range" min="15" max="100" aria-label="Яркость" title="Яркость"></div>
      <div class="cm-p cm-pages">
        <span class="cm-parts"><button class="cm-b cm-t" type="button" data-part="theory" title="Конспект урока">Теория</button><button class="cm-b cm-t" type="button" data-part="tasks" title="Задачи занятия">Задачи</button></span>
        ${btn('data-c="prev"', 'prev', 'Предыдущая задача (←)')}<button class="cm-b cm-t cm-cnt" type="button" data-c="toc" title="Занятия и уроки этой доски"></button>${btn('data-c="next"', 'next', 'Следующая задача (→)')}
        <button class="cm-b cm-t cm-mk-grp" type="button" data-c="marks" title="Итоги учеников по этой задаче" hidden></button><span class="cm-marks" hidden><button class="cm-b cm-t cm-mk-self" type="button" data-mark="self" title="Решил сам (1 в статистике)">✓ Сам</button><button class="cm-b cm-t cm-mk-help" type="button" data-mark="help" title="Решил с подсказкой (½ в статистике)">С подсказкой</button><button class="cm-b cm-t cm-mk-no" type="button" data-mark="no" title="Не решил">✗ Не решил</button></span>
        <button class="cm-b cm-t" type="button" data-c="blank" title="Чистый лист под этой задачей (N)">+ Лист</button>
        <button class="cm-b cm-t" type="button" data-c="rmitem" title="Убрать с этой доски" hidden></button>
        <button class="cm-b cm-t" type="button" data-c="unblank" title="Удалить этот чистый лист" hidden>Удалить лист</button>
      </div>
      <div class="cm-p cm-zoom">${btn('data-c="zout"', 'minus', 'Мельче (−)')}<button class="cm-b cm-t cm-pct" type="button" data-c="fit" title="По ширине, к началу задачи (0)"></button>${btn('data-c="zin"', 'plus', 'Крупнее (+)')}</div>
      <aside class="cm-sol" hidden><div class="cm-sol-h"><b></b>${btn('data-c="solx"', 'close', 'Закрыть решение')}</div><div class="cm-sol-b cond"></div></aside>
      <div class="cm-flash" role="status" hidden></div>
      <div class="cm-cur" hidden></div>`;
    document.body.appendChild(root);
    showView();
    const q = s => root.querySelector(s);
    board = q('.cm-board'); col = q('.cm-stack'); cv = q('.cm-cv'); live = q('.cm-live'); cursor = q('.cm-cur');
    ctx = cv.getContext('2d'); lctx = live.getContext('2d');
    root.addEventListener('click', onClick);
    root.addEventListener('calc', () => { if (L) ui(); });
    root.addEventListener('contextmenu', e => e.preventDefault());
    live.addEventListener('pointerdown', down);
    live.addEventListener('pointermove', move);
    live.addEventListener('pointerup', up);
    live.addEventListener('pointercancel', up);
    board.addEventListener('wheel', wheel, { passive: false });
    root.addEventListener('pointermove', passThrough, true);
    root.addEventListener('pointermove', moveCursor);
    root.addEventListener('pointerdown', moveCursor);
    document.documentElement.addEventListener('pointerleave', e => { cursor.hidden = true; if (L) trackCur(e); });
    ['pointermove', 'pointerdown', 'pointerup', 'pointercancel'].forEach(t => root.addEventListener(t, trackCur));
    new ResizeObserver(() => { if (L) resize(); }).observe(board);
    // загрузились рисунки или шрифт — карточка стала выше, соседние блоки сдвигаются
    cardSize = new ResizeObserver(() => { if (L) layout(); });
    q('.cm-name').addEventListener('change', e => {
      const v = e.target.value.trim();
      if (v && L) { L.title = v; L.rename(v); } else if (L) e.target.value = L.title;
    });
    const sz = q('.cm-o-sz input');
    sz.addEventListener('input', () => { thick[tool] = +sz.value; ui(); });
    sz.addEventListener('change', () => { sz.blur(); try { localStorage.setItem('cmThick', JSON.stringify(thick)); } catch (e) { /* запомнится до закрытия страницы */ } });   // blur — чтобы дальше работали клавиши
    wheelInit();
    q('.cm-name').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === 'Escape') e.target.blur(); });
    document.addEventListener('keydown', onKey);
    document.addEventListener('keyup', e => { if (e.code === 'Space') { space = false; ui(); } });
    window.addEventListener('blur', () => { space = false; if (L) ui(); });
    window.addEventListener('pagehide', () => { if (saveTimer) saveNow(true); });
  }

  let flashTimer;
  function flash(text, keep) {
    const el = root.querySelector('.cm-flash');
    el.textContent = text;
    el.hidden = !text;
    clearTimeout(flashTimer);
    if (!keep) flashTimer = setTimeout(() => { el.hidden = true; }, 4000);
  }

  // ---- указатель. Windows прячет стрелку, когда работает перо планшета, поэтому рисуем указатель сами:
  // над доской — карандаш (ластик, рука, …), над кнопками для пера — стрелка; у мыши там остаётся обычная ----
  const CUR = {
    pen: () => `<svg width="19" height="19" viewBox="0 0 30 30" style="left:-1.3px;top:-17.7px"><path d="M2 28l2.2-8L20 4.200a2.8 2.8 0 014 0l1.8 1.800a2.8 2.8 0 010 4L10 25.800z" fill="#FFD166" stroke="#1B1F3B" stroke-width="1.5" stroke-linejoin="round"/><path d="M17.5 6.700l5.8 5.8" stroke="#1B1F3B" stroke-width="1.5"/><path d="M2 28l1.3-4.7 3.4 3.400z" fill="${color}" stroke="${color}"/></svg>`,
    er: () => '<svg width="22" height="22" viewBox="0 0 22 22" style="left:-11px;top:-11px"><circle cx="11" cy="11" r="9" fill="#ffffffb0" stroke="#1B1F3B" stroke-width="1.5"/></svg>',
    shape: () => `<svg width="22" height="22" viewBox="0 0 22 22" style="left:-11px;top:-11px"><path d="M11 1v20M1 11h20" stroke="#fff" stroke-width="4"/><path d="M11 1v20M1 11h20" stroke="${color}" stroke-width="1.8"/></svg>`,
    hand: () => `<svg width="28" height="28" viewBox="0 0 24 24" style="left:-14px;top:-12px" fill="#fff" stroke="#1B1F3B" stroke-width="1.5" stroke-linejoin="round">${I.hand}</svg>`,
    sel: () => '<svg width="24" height="26" viewBox="0 0 24 26" style="left:-3px;top:-2px"><path d="M3 2v18l4.8-4.4 3.2 7.4 3.2-1.4-3.2-7.200H18z" fill="#1B1F3B" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  };
  CUR.hl = CUR.pen;
  let curKind = '';
  function moveCursor(e) {
    const over = e.target === live;
    if (e.pointerType === 'touch' || (!over && e.pointerType === 'mouse')) { cursor.hidden = true; return; }
    const kind = !over ? 'sel' : drag && drag.pan || space ? 'hand' : drag && drag.erase ? 'er' : tool;
    if (kind + color !== curKind) { curKind = kind + color; cursor.innerHTML = CUR[kind](); }
    cursor.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
    cursor.hidden = false;
  }

  // анимации конспекта лежат под холстом: над их ползунками и кнопками холст пропускает нажатия, а с «Выделить» —
  // над всей анимацией (там бывают точки, которые тянут)
  function passThrough(e) {
    if (drag || e.buttons) return;
    const over = el => { const r = el.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
    const inBoard = e.target === live || col.contains(e.target);
    live.classList.toggle('pass', inBoard && [...col.querySelectorAll(tool === 'sel' ? '.lanim' : '.lanim input, .lanim button')].some(over));
  }

  // ---- карточка задачи или раздела теории ----
  function pageHtml(s) {
    if (s.th) return s.th.html.replace(/ loading="lazy"/g, '');
    const t = s.t, c = window.taskRender.conditionHtml(t);
    return (`<span class="cm-num">${taskNo(t)}</span>${c.html}` +
      (c.rest.length ? `<div class="figs">${c.rest.map(src => `<img src="${src}" alt="Рисунок к задаче">`).join('')}</div>` : '') +
      `<p class="cm-meta">${[t.kim ? `КИМ ${esc(t.kim)}` : '', esc(t.id)].filter(Boolean).join(' · ')}</p>`)
      .replace(/ loading="lazy"/g, '');   // рисунки нужны сразу: и для размера карточки, и для PDF
  }
  // рисунки на доске крупнее, чем в карточке банка
  const fitImg = img => { if (img.naturalWidth) img.style.width = Math.min(img.naturalWidth * 1.35, W - 140) + 'px'; };
  function fillCard(el, s) {
    el.innerHTML = pageHtml(s);
    el.classList.toggle('cm-theory', !!s.th);
    return Promise.all([s.th ? window.lessonView.mountAnims(el) : null, ...[...el.querySelectorAll('img')].map(img => img.complete ? fitImg(img)
      : new Promise(ok => { img.onload = () => { fitImg(img); ok(); }; img.onerror = ok; }))]);
  }

  // «Задача 3 / 10»; чистый лист считается вместе с задачей, под которой он лежит
  function counter() {
    if (L.items) {
      const part = lessonPart(), all = part.filter(b => b.t), n = all.filter(b => blocks.indexOf(b) <= cur).length;
      return all.length ? `${n} / ${all.length}` : '';
    }
    const s = S(), list = blocks.filter(b => b.part === s.part && !b.blank), n = list.filter(b => blocks.indexOf(b) <= cur).length;
    return list.length ? `${n} / ${list.length}` : '';
  }
  const taskNo = t => nums.get(t);
  function setCur(i) {
    lastIn[blocks[i].part] = blocks[i].key;
    if (i === cur) return;
    cur = i;
    root.querySelector('.cm-ans').hidden = true;
    if (L.who) markBox();
    ui();
  }

  // ---- столбец ----
  // границы записей блока: сверху, снизу, слева, справа
  function inkSpan(b) {
    let a = Infinity, z = -Infinity, l = Infinity, r = -Infinity;
    inkOf(b).forEach(st => { if (st.m !== 'er' && st.p.length) { const q = boxOf(st); a = Math.min(a, q[1]); z = Math.max(z, q[3]); l = Math.min(l, q[0]); r = Math.max(r, q[2]); } });
    return [a, z, l, r];
  }
  function layout() {
    const a = S(), was = a.y, wasX = a.x, hs = blocks.map(b => b.blank ? 0 : b.el.offsetHeight);
    let y = 0, c = null;
    cols = [];
    blocks.forEach((b, i) => {
      const [top, bottom, l, r] = inkSpan(b), up = Math.max(0, 20 - top);
      b.h = b.blank ? Math.max(b.free && !tasks.length ? 1600 : SHEET, bottom + (b.free && !tasks.length ? 1000 : GROW)) : hs[i];
      if (!c || b.head === 'day') { cols.push(c = { from: i, l: 0, r: W }); y = 0; }   // новое занятие — новый столбец
      c.to = i;
      c.l = Math.min(c.l, l); c.r = Math.max(c.r, r);
      b.y0 = y;
      b.y = y + up;
      y = b.y1 = b.y + Math.max(b.h + (b.blank || b.head ? 40 : b.th ? ROOM_S : ROOM_T), bottom + GROW);
      b.el.style.top = b.y + 'px';
      if (b.blank) b.el.style.height = b.h + 'px';
    });
    // столбцы: край x1 — середина промежутка, записи до него относятся к этому столбцу, и промежуток растёт вместе с ними
    let x1 = 0;
    cols.forEach((q, n) => {
      const x = n ? x1 + Math.max(ROOM_L, 40 - q.l) : 0;
      x1 = q.x1 = x + q.r + ROOM_R;
      for (let i = q.from; i <= q.to; i++) { blocks[i].x = x; blocks[i].el.style.left = x + 'px'; }
    });
    // текущий блок остаётся на экране там же, раздвигаются соседние
    if (was !== undefined) { V.x -= (a.x - wasX) * V.z; V.y -= (a.y - was) * V.z; }
    apply();
  }
  let cols = [];   // столбцы: {from, to — номера блоков, x1 — правый край}
  const colAt = x => cols.find(c => x < c.x1) || cols[cols.length - 1];
  function blockAt(x, y) {
    const c = colAt(x);
    let i = c.from;
    while (i < c.to && y >= blocks[i].y1) i++;
    return i;
  }

  // ---- окно на доску ----
  const fitZ = () => Math.max(ZMIN, Math.min((vw - LEFT - (vw < 700 ? 8 : 24)) / W, 1.1));
  function resize() {
    const r = board.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    if (!r.width || !r.height) return;
    vw = r.width; vh = r.height;
    const phone = window.innerWidth <= 700;
    LEFT = phone ? 62 : 132; TOPBAR = phone ? 118 : 72;
    [cv, live].forEach(c => { c.width = Math.round(vw * dpr); c.height = Math.round(vh * dpr); });
    if (fitted) {   // ширина окна сменилась (открыли решение) — подгоняем масштаб, верхняя строка остаётся на месте
      const top = (TOPBAR - V.y) / V.z, z = fitZ();
      V = { x: LEFT - (S().x || 0) * z, y: TOPBAR - top * z, z };
    }
    if (student() && net.follow && net.at) goAt(); else apply();
  }
  // начало блока — под верхними панелями
  // по горизонтали — на столбец блока b: при подогнанном масштабе ровно, иначе на столько же, на сколько сдвинут текущий
  function aimX(b) { V.x = fitted ? LEFT - b.x * V.z : V.x - (b.x - S().x) * V.z; }
  function goTo(i) {
    aimX(blocks[i]);
    V.y = TOPBAR - blocks[i].y * V.z;
    setCur(i);
    apply();
  }
  function fit() {
    loose();
    fitted = true;
    V = { x: LEFT, y: 0, z: fitZ() };
    goTo(cur);
  }
  // после прокрутки текущий — блок в верхней трети экрана, посередине
  const midX = () => ((LEFT + vw) / 2 - V.x) / V.z;
  const follow = () => setCur(blockAt(midX(), (vh * 0.35 - V.y) / V.z));
  function scroll(dx, dy) {
    loose();
    if (dx) fitted = false;
    V.x -= dx;
    // за начало и конец столбцов на экране не уходим дальше, чем на часть экрана
    const seen = cols.filter(c => c.x1 * V.z + V.x > LEFT && blocks[c.from].x * V.z + V.x < vw);
    const end = Math.max(...(seen.length ? seen : [colAt(midX())]).map(c => blocks[c.to].y1)) * V.z;
    V.y = Math.max(Math.min(TOPBAR, vh * 0.7 - end), Math.min(TOPBAR, V.y - dy));
    follow();
    apply();
  }
  function zoomAt(x, y, k) {
    const z = Math.max(ZMIN, Math.min(ZMAX, V.z * k));
    V = { x: x - (x - V.x) * z / V.z, y: y - (y - V.y) * z / V.z, z };
    fitted = false;
    follow();
    apply();
  }
  function apply() {
    col.style.transform = `translate(${V.x}px,${V.y}px) scale(${V.z})`;
    // точки сетки: при сильном отдалении — реже
    let g = 40 * V.z;
    while (g < 18) g *= 2;
    board.style.backgroundSize = `${g}px ${g}px`;
    board.style.backgroundPosition = view.bg === 'grid' ? `${V.x}px ${V.y}px` : `${V.x - g / 2}px ${V.y - g / 2}px`;
    root.querySelector('.cm-pct').textContent = Math.round(V.z * 100) + '%';
    paint();
    ui();
    curs.forEach(c => { c.el.classList.remove('glide'); placeCur(c); });
    sendCur();   // лист уехал из-под курсора
    if (net && net.key) net.conn.setAt();
  }
  // колесо листает столбец (Shift — вбок), Ctrl + колесо и щипок тачпада — масштаб к курсору
  function wheel(e) {
    e.preventDefault();
    if (drag) return;
    const u = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? vh * 0.8 : 1, dx = e.deltaX * u, dy = e.deltaY * u;
    if (e.ctrlKey) { loose(); const [x, y] = scr(e); zoomAt(x, y, Math.exp(-Math.max(-120, Math.min(120, dy)) * (Math.abs(dy) >= 80 ? 0.0015 : 0.01))); }
    else if (e.shiftKey && !dx) scroll(dy, 0);
    else scroll(dx, dy);
  }

  // ---- штрихи: {m, c, w, p: [x, y, нажим, …]}; m: pen, hl (маркер), line/arrow/rect/ell (две точки),
  // er — ластик-кисть из первой версии режима (новых таких штрихов нет, старые записи рисуем как были) ----
  const widthAt = (st, pr) => st.m === 'pen' ? st.w * (0.35 + 1.3 * pr) : st.w;
  function drawStroke(g, st) {
    const p = st.p, n = p.length;
    if (!n) return;
    g.save();
    g.lineCap = g.lineJoin = 'round';
    g.strokeStyle = g.fillStyle = st.m === 'er' ? '#000' : g === ctx || g === lctx ? inkOn(st.c) : st.c;   // в PDF — цвета как есть
    if (st.m === 'er') g.globalCompositeOperation = 'destination-out';
    if (st.m === 'hl') g.globalAlpha = 0.33;
    g.lineWidth = st.w;
    if (SHAPES[st.m]) drawShape(g, st);
    else if (n === 3) {   // точка
      g.beginPath();
      g.arc(p[0], p[1], widthAt(st, p[2]) / 2, 0, Math.PI * 2);
      g.fill();
    } else if (st.m === 'pen') {
      // у пера толщина меняется с нажимом: отрезки по средним точкам (сглаживание кривыми)
      let mx = p[0], my = p[1];
      for (let i = 3; i < n; i += 3) {
        const nx = (p[i - 3] + p[i]) / 2, ny = (p[i - 2] + p[i + 1]) / 2;
        g.beginPath();
        g.lineWidth = widthAt(st, (p[i - 1] + p[i + 2]) / 2);
        g.moveTo(mx, my);
        g.quadraticCurveTo(p[i - 3], p[i - 2], nx, ny);
        g.stroke();
        mx = nx; my = ny;
      }
      g.beginPath();
      g.moveTo(mx, my);
      g.lineTo(p[n - 3], p[n - 2]);
      g.stroke();
    } else {
      // маркер — одним путём, чтобы полупрозрачная линия не темнела на стыках
      g.beginPath();
      g.moveTo(p[0], p[1]);
      for (let i = 3; i < n; i += 3) g.quadraticCurveTo(p[i - 3], p[i - 2], (p[i - 3] + p[i]) / 2, (p[i - 2] + p[i + 1]) / 2);
      g.lineTo(p[n - 3], p[n - 2]);
      g.stroke();
    }
    g.restore();
  }
  function drawShape(g, st) {
    const [x1, y1, , x2, y2] = st.p;
    g.beginPath();
    if (st.m === 'rect') g.rect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
    else if (st.m === 'ell') g.ellipse((x1 + x2) / 2, (y1 + y2) / 2, Math.abs(x2 - x1) / 2, Math.abs(y2 - y1) / 2, 0, 0, Math.PI * 2);
    else {
      const a = Math.atan2(y2 - y1, x2 - x1), d = Math.hypot(x2 - x1, y2 - y1);
      const h = st.m === 'arrow' ? Math.min(10 + st.w * 3, d) : 0;
      g.moveTo(x1, y1);
      g.lineTo(x2 - Math.cos(a) * h * 0.7, y2 - Math.sin(a) * h * 0.7);
      g.stroke();
      if (!h) return;
      g.beginPath();
      g.moveTo(x2, y2);
      g.lineTo(x2 - Math.cos(a - 0.38) * h, y2 - Math.sin(a - 0.38) * h);
      g.lineTo(x2 - Math.cos(a + 0.38) * h, y2 - Math.sin(a + 0.38) * h);
      g.closePath();
      g.fill();
      return;
    }
    g.stroke();
  }
  // границы штриха с учётом толщины: [x1, y1, x2, y2]
  const boxes = new WeakMap();
  function boxOf(st) {
    let b = boxes.get(st);
    if (b) return b;
    b = [Infinity, Infinity, -Infinity, -Infinity];
    const p = st.p, w = st.w + (st.m === 'arrow' ? 8 : 0);
    for (let i = 0; i < p.length; i += 3) {
      b[0] = Math.min(b[0], p[i] - w); b[1] = Math.min(b[1], p[i + 1] - w);
      b[2] = Math.max(b[2], p[i] + w); b[3] = Math.max(b[3], p[i + 1] + w);
    }
    boxes.set(st, b);
    return b;
  }
  const union = list => list.reduce((a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]);
  const cross = (a, b) => a[0] <= b[2] && a[2] >= b[0] && a[1] <= b[3] && a[3] >= b[1];

  // линия штриха ломаной [[x, y], …] — для попадания ластиком и выделением
  function outline(st) {
    const p = st.p;
    if (st.m === 'rect') { const [a, b, , c, d] = p; return [[a, b], [c, b], [c, d], [a, d], [a, b]]; }
    if (st.m === 'ell') {
      const [a, b, , c, d] = p, out = [];
      for (let i = 0; i <= 32; i++) { const f = i / 16 * Math.PI; out.push([(a + c) / 2 + Math.cos(f) * (c - a) / 2, (b + d) / 2 + Math.sin(f) * (d - b) / 2]); }
      return out;
    }
    const out = [];
    for (let i = 0; i < p.length; i += 3) out.push([p[i], p[i + 1]]);
    return out;
  }
  function distPS(p, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy;
    const t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0;
    return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
  }
  function distSS(a, b, c, d) {
    const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
    if (o(a, b, c) * o(a, b, d) < 0 && o(c, d, a) * o(c, d, b) < 0) return 0;
    return Math.min(distPS(a, c, d), distPS(b, c, d), distPS(c, a, b), distPS(d, a, b));
  }
  // задевает ли отрезок a–b (путь ластика или точка нажатия) штрих, r — запас
  function hits(st, a, b, r) {
    if (st.m === 'er') return false;
    if (!cross(boxOf(st), [Math.min(a[0], b[0]) - r, Math.min(a[1], b[1]) - r, Math.max(a[0], b[0]) + r, Math.max(a[1], b[1]) + r])) return false;
    const o = outline(st), lim = r + st.w / 2;
    if (o.length === 1) return distPS(o[0], a, b) <= lim;
    for (let i = 1; i < o.length; i++) if (distSS(a, b, o[i - 1], o[i]) <= lim) return true;
    return false;
  }
  const shifted = (st, dx, dy) => ({ ...st, p: st.p.map((v, i) => i % 3 === 0 ? Math.round((v + dx) * 10) / 10 : i % 3 === 1 ? Math.round((v + dy) * 10) / 10 : v) });

  // ---- холсты: cv — все записи, live — текущая линия, рамка выделения (и приём нажатий) ----
  function begin(g, c) {
    const k = window.devicePixelRatio || 1;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, c.width, c.height);
    g.setTransform(k * V.z, 0, 0, k * V.z, k * V.x, k * V.y);
  }
  let raf = 0;
  function paint() { if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (L) { paintAll(); paintLive(); } }); }
  function paintAll() {
    begin(ctx, cv);
    const x1 = -V.x / V.z, y1 = -V.y / V.z, x2 = (vw - V.x) / V.z, y2 = (vh - V.y) / V.z, off = drag && drag.move;
    blocks.forEach(b => {
      const list = inkOf(b);
      if (!list.length) return;
      const view = [x1 - b.x, y1 - b.y, x2 - b.x, y2 - b.y];
      ctx.save();
      ctx.translate(b.x, b.y);
      list.forEach(st => {
        if (off && sel.has(st)) { ctx.save(); ctx.translate(drag.dx, drag.dy); drawStroke(ctx, st); ctx.restore(); }
        else if (cross(boxOf(st), view)) drawStroke(ctx, st);
      });
      ctx.restore();
    });
  }
  // выделенные штрихи: [[блок, штрих], …] и их общая рамка на доске
  const chosen = () => sel.size ? blocks.flatMap(b => inkOf(b).filter(st => sel.has(st)).map(st => [b, st])) : [];
  const frameOf = list => union(list.map(([b, st]) => { const q = boxOf(st); return [q[0] + b.x, q[1] + b.y, q[2] + b.x, q[3] + b.y]; }));
  function paintLive() {
    begin(lctx, live);
    if (drag && drag.st) { lctx.save(); lctx.translate(drag.b.x, drag.b.y); drawStroke(lctx, drag.st); lctx.restore(); }
    lctx.strokeStyle = '#0066FF';
    lctx.lineWidth = 1.5 / V.z;
    if (drag && drag.frame) {
      const [a, b, c, d] = drag.frame;
      lctx.fillStyle = '#0066FF14';
      lctx.fillRect(a, b, c - a, d - b);
      lctx.strokeRect(a, b, c - a, d - b);
    }
    const list = chosen();
    if (list.length) {
      const b = frameOf(list), dx = drag && drag.move ? drag.dx : 0, dy = drag && drag.move ? drag.dy : 0, m = 5 / V.z;
      lctx.setLineDash([6 / V.z, 4 / V.z]);
      lctx.strokeRect(b[0] + dx - m, b[1] + dy - m, b[2] - b[0] + 2 * m, b[3] - b[1] + 2 * m);
      lctx.setLineDash([]);
    }
  }

  // ---- нажатия ----
  let drag = null, space = false;
  const touches = new Map();
  const scr = e => { const r = board.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const world = e => { const [x, y] = scr(e); return [(x - V.x) / V.z, (y - V.y) / V.z]; };
  const r1 = v => Math.round(v * 10) / 10;
  // точка штриха в координатах блока b
  function pt(e, b) {
    const w = world(e), x = w[0] - b.x, y = w[1] - b.y;
    // у пера без нажима (драйвер без Windows Ink) pressure бывает 0 при касании — считаем средним
    return [r1(x), r1(y), Math.round((e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.5) * 100) / 100];
  }
  function cancelDrag() {
    const d = drag;
    drag = null;
    if (d && d.erased) { store.ink = d.before.ink; save(); }
    settle();
  }
  function down(e) {
    e.preventDefault();
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();   // ползунок анимации не держит клавиши
    if (e.pointerType === 'touch') {
      touches.set(e.pointerId, scr(e));
      if (touches.size === 2) { cancelDrag(); loose(); drag = { pinch: true }; paint(); return; }
    }
    if (drag) return;
    root.querySelector('.cm-wheel').hidden = true;
    try { live.setPointerCapture(e.pointerId); } catch (err) { /* указатель уже отпущен */ }
    const id = e.pointerId, p = world(e), i = blockAt(p[0], p[1]), b = blocks[i];
    if (tool === 'hand' || space || e.button === 1 || e.button === 2) loose(), drag = { id, pan: scr(e), v: { ...V } };
    // ластик: кнопка или обратный конец пера (buttons & 32)
    else if (tool === 'er' || e.button === 5 || (e.buttons & 32)) { drag = { id, erase: p, before: snapshot() }; eraseTo(p); }
    else if (tool === 'sel') {
      let hit = null;
      blocks.forEach(q => { const w = [p[0] - q.x, p[1] - q.y]; inkOf(q).forEach(st => { if (canEdit(st) && hits(st, w, w, 6 / V.z)) hit = st; }); });
      const list = chosen(), f = list.length && frameOf(list);
      const inside = f && p[0] >= f[0] && p[0] <= f[2] && p[1] >= f[1] && p[1] <= f[3];
      if (!inside && !(hit && sel.has(hit))) { sel.clear(); if (hit) sel.add(hit); }
      drag = sel.size ? { id, move: p, dx: 0, dy: 0 } : { id, from: p, frame: [...p, ...p] };
      paint();
    } else if (tool === 'shape') { const a = pt(e, b); a[2] = 0.5; setCur(i); drag = { id, b, st: { m: shape, c: color, w: thick.shape, p: [...a, ...a] } }; }
    else {
      setCur(i);
      drag = { id, b, st: { m: tool, c: color, w: thick[tool], p: pt(e, b) } };
      paintLive();
    }
    ui();
  }
  function move(e) {
    if (touches.has(e.pointerId)) {
      const was = [...touches.values()];
      touches.set(e.pointerId, scr(e));
      if (drag && drag.pinch && touches.size === 2) {
        const now = [...touches.values()], mid = a => [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2], len = a => Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]) || 1;
        const a = mid(was), b = mid(now);
        V.x += b[0] - a[0]; V.y += b[1] - a[1];
        zoomAt(b[0], b[1], len(now) / len(was));
        return;
      }
    }
    if (!drag || e.pointerId !== drag.id) return;
    e.preventDefault();
    const p = world(e);
    if (drag.pan) { const s = scr(e); V = { x: drag.v.x + s[0] - drag.pan[0], y: drag.v.y + s[1] - drag.pan[1], z: V.z }; fitted = false; follow(); apply(); return; }
    if (drag.erase) { eraseTo(p); return; }
    if (drag.move) { drag.dx = p[0] - drag.move[0]; drag.dy = p[1] - drag.move[1]; paint(); return; }
    if (drag.frame) { const f = drag.from; drag.frame = [Math.min(f[0], p[0]), Math.min(f[1], p[1]), Math.max(f[0], p[0]), Math.max(f[1], p[1])]; paint(); return; }
    if (SHAPES[drag.st.m]) {
      let x = p[0] - drag.b.x, y = p[1] - drag.b.y;
      const [x0, y0] = drag.st.p;
      if (e.shiftKey) {   // Shift: ровные углы через 15°, квадрат, круг
        if (drag.st.m === 'line' || drag.st.m === 'arrow') { const d = Math.hypot(x - x0, y - y0), a = Math.round(Math.atan2(y - y0, x - x0) / (Math.PI / 12)) * Math.PI / 12; x = x0 + d * Math.cos(a); y = y0 + d * Math.sin(a); }
        else { const d = Math.max(Math.abs(x - x0), Math.abs(y - y0)); x = x0 + Math.sign(x - x0) * d; y = y0 + Math.sign(y - y0) * d; }
      }
      drag.st = { ...drag.st, p: [x0, y0, 0.5, r1(x), r1(y), 0.5] };
    } else {
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [], q = drag.st.p;
      (evs.length ? evs : [e]).forEach(ev => {
        const a = pt(ev, drag.b);
        if (Math.hypot(a[0] - q[q.length - 3], a[1] - q[q.length - 2]) * V.z >= 1) q.push(...a);
      });
    }
    paintLive();
  }
  function up(e) {
    touches.delete(e.pointerId);
    if (drag && drag.pinch) { if (!touches.size) { drag = null; settle(); } return; }
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    if (d.st) {
      if (!SHAPES[d.st.m]) d.st.p = thin(d.st.p);
      const p = d.st.p;
      if (!SHAPES[d.st.m] || Math.hypot(p[3] - p[0], p[4] - p[1]) * V.z > 4) change({ [d.b.key]: [...inkOf(d.b), d.st] });
    } else if (d.erase) {
      // одно движение ластика — одна отмена; столбец сдвигается, когда ластик подняли
      if (d.erased) { remember(d.before); layout(); }
    } else if (d.move && (d.dx || d.dy)) moveSel(d.dx, d.dy);
    else if (d.frame) {
      const f = d.frame;
      blocks.forEach(b => inkOf(b).forEach(st => { const q = boxOf(st); if (st.m !== 'er' && canEdit(st) && q[0] + b.x >= f[0] && q[1] + b.y >= f[1] && q[2] + b.x <= f[2] && q[3] + b.y <= f[3]) sel.add(st); }));
    }
    settle();
    paint();
    ui();
  }
  // убрать из линии лишние точки: на прямых участках — почти все, у изгибов — ничего. Линия выглядит так же, а места и
  // трафика занимает в несколько раз меньше.
  function thin(p) {
    const n = p.length / 3;
    if (n < 4) return p;
    const keep = new Uint8Array(n), todo = [[0, n - 1]];
    keep[0] = keep[n - 1] = 1;
    while (todo.length) {
      const [a, z] = todo.pop(), ax = p[a * 3], ay = p[a * 3 + 1], dx = p[z * 3] - ax, dy = p[z * 3 + 1] - ay, len = Math.hypot(dx, dy);
      let far = 0.35, at = 0;
      for (let i = a + 1; i < z; i++) {
        const x = p[i * 3] - ax, y = p[i * 3 + 1] - ay, u = len ? Math.max(0, Math.min(1, (x * dx + y * dy) / (len * len))) : 0;
        const d = Math.max(Math.hypot(x - u * dx, y - u * dy), Math.abs(p[i * 3 + 2] - p[a * 3 + 2]) * 4);
        if (d > far) { far = d; at = i; }
      }
      if (!at && len > 16 && z - a > 1) at = (a + z) >> 1;
      if (at) { keep[at] = 1; todo.push([a, at], [at, z]); }
    }
    // у резких изгибов оставляем и соседние точки, иначе сглаживание срезало бы угол
    const idx = [...keep.keys()].filter(i => keep[i]);
    idx.forEach((i, k) => {
      if (!k || k === idx.length - 1) return;
      const a = idx[k - 1], z = idx[k + 1], u = Math.atan2(p[i * 3 + 1] - p[a * 3 + 1], p[i * 3] - p[a * 3]), v = Math.atan2(p[z * 3 + 1] - p[i * 3 + 1], p[z * 3] - p[i * 3]);
      const turn = Math.abs(Math.atan2(Math.sin(v - u), Math.cos(v - u)));
      if (turn > 0.35) keep[i - 1] = keep[i + 1] = 1;
    });
    return p.filter((x, i) => keep[(i / 3) | 0]);
  }
  // ластик убирает целиком каждую линию, которую задел
  function eraseTo(p) {
    const from = drag.erase;
    drag.erase = p;
    blocks.forEach(b => {
      const list = inkOf(b), left = list.filter(st => !canEdit(st) || !hits(st, [from[0] - b.x, from[1] - b.y], [p[0] - b.x, p[1] - b.y], 8 / V.z));
      if (left.length === list.length) return;
      store.ink[b.key] = left;
      drag.erased = true;
      save();
      paint();
    });
  }
  // перенесённые записи принадлежат тому блоку, на который их положили
  function moveSel(dx, dy) {
    const list = chosen(), f = frameOf(list), to = blocks[blockAt((f[0] + f[2]) / 2 + dx, (f[1] + f[3]) / 2 + dy)], patch = {}, next = new Set();
    list.forEach(([b, st]) => {
      const n = shifted(st, dx + b.x - to.x, dy + b.y - to.y), arr = patch[b.key] || (patch[b.key] = [...inkOf(b)]);
      next.add(n);
      if (b === to) { arr[arr.indexOf(st)] = n; return; }
      arr.splice(arr.indexOf(st), 1);
      (patch[to.key] = patch[to.key] || [...inkOf(to)]).push(n);
    });
    sel = next;
    change(patch);
  }
  function deleteSel() {
    if (!sel.size) return;
    const patch = {};
    chosen().forEach(([b]) => { patch[b.key] = inkOf(b).filter(st => !sel.has(st)); });
    sel.clear();
    change(patch);
  }

  // ---- ответ и решение текущей задачи ----
  let solOf = null;   // задача, решение которой открыто: при прокрутке панель не меняется
  function toggleAns() {
    const s = S(), el = root.querySelector('.cm-ans');
    if (!s.t || student()) return;
    el.hidden = !el.hidden;
    if (!el.hidden) el.innerHTML = `Ответ к задаче ${taskNo(s.t)}: <b>${window.taskRender.answerHtml(s.t)}</b>`;
    ui();
  }
  function closeSol() { solOf = null; root.querySelector('.cm-sol').hidden = true; ui(); }
  function toggleSol() {
    const t = S().t, box = root.querySelector('.cm-sol'), body = box.querySelector('.cm-sol-b');
    if (!t || t === solOf || student()) { closeSol(); return; }
    solOf = t;
    box.hidden = false;
    box.querySelector('b').textContent = `Решение задачи ${taskNo(t)}`;
    ui();
    body.scrollTop = 0;
    body.innerHTML = '<p class="status">Загружаю…</p>';
    window.taskRender.loadSol([t]).then(() => {
      if (!L || solOf !== t) return;
      const T = window.taskRender;
      body.innerHTML = (t.solution ? T.solutionHtml(t) : '<p>Решения в банке нет.</p>') +
        `<p class="cm-sol-a">Ответ: <b>${T.answerHtml(t)}</b></p>`;
    });
  }

  // ---- переходы и чистые листы ----
  function go(i) { if (i >= 0 && i < blocks.length && !drag) { loose(); goTo(i); } }
  // «Теория» / «Задачи»: туда в этой части, где были в прошлый раз
  function goPart(part) {
    if (S().part === part) return;
    const i = blocks.findIndex(b => b.key === lastIn[part]);
    go(i >= 0 ? i : blocks.findIndex(b => b.part === part));
  }
  function addBlank() {
    if (drag || student()) return;
    const s = S(), after = s.after || s.id;
    remember(snapshot());
    store.blank[after] = (store.blank[after] || 0) + 1;
    save();
    buildBlocks();
    layout();
    goTo(blocks.findIndex(b => b.key === `b:${after}:${store.blank[after]}`));
  }
  function removeBlank(btn) {
    const s = S();
    if (!s.after || (inkOf(s).length && !armed(btn, 'Нажмите ещё раз, чтобы удалить лист вместе с записями. Вернуть можно через Ctrl+Z.'))) return;
    const n = store.blank[s.after], k = i => `b:${s.after}:${i}`;
    remember(snapshot());
    // листы после удалённого сдвигаются на его место вместе с записями
    for (let i = s.i; i < n; i++) store.ink[k(i)] = store.ink[k(i + 1)] || [];
    delete store.ink[k(n)];
    store.blank[s.after] = n - 1;
    save();
    buildBlocks();
    cur = Math.max(0, cur - 1);
    layout();
    goTo(cur);
  }
  // убрать задачу или урок с доски; записи у них сохраняются и вернутся вместе с ними
  const rmTok = () => { const s = S(); return L.items && L.setIds && s.tok && (s.t && !/^lesson:/.test(s.tok) || s.head === 'lesson') ? s.tok : null; };
  function removeItem(btn) {
    const tok = rmTok(), lesson = S().head === 'lesson';
    if (!tok || !armed(btn, `Нажмите ещё раз, чтобы убрать ${lesson ? 'урок' : 'задачу'} с доски. Записи сохранятся и вернутся, если добавить ${lesson ? 'его' : 'её'} снова.`)) return;
    L.items = L.items.filter(x => x.tok !== tok);
    tasks = L.items.filter(x => x.t).map(x => x.t);
    L.ids = L.ids.filter(x => x !== tok);
    L.setIds(L.ids);
    buildBlocks();
    root.querySelectorAll('.cm-num').forEach(el => { const b = blocks.find(x => x.el === el.parentElement); if (b && b.t) el.textContent = taskNo(b.t); });
    save();
    cur = Math.max(0, cur - 1);
    layout();
    goTo(cur);
  }
  // оглавление доски ученика: занятия по датам и уроки
  function toggleToc() {
    const box = root.querySelector('.cm-toc'), heads = blocks.filter(b => b.head);
    box.hidden = !box.hidden || !heads.length;
    box.innerHTML = heads.map(b => `<button class="cm-b cm-t cm-toc-${b.head}" type="button" data-go="${blocks.indexOf(b)}">${esc(b.name)}</button>`).join('');
  }
  // удаление с подтверждением вторым нажатием (окна подтверждения не используем)
  let armedAt = 0, armedBtn = null;
  function armed(b, text) {
    if (armedBtn === b && Date.now() - armedAt < 3000) { armedBtn = null; b.classList.remove('armed'); flash(''); return true; }
    armedBtn = b; armedAt = Date.now();
    b.classList.add('armed');
    setTimeout(() => b.classList.remove('armed'), 3000);
    flash(text);
    return false;
  }

  // ---- PDF в оформлении листа подборки (print.css): A4, CMU Serif, колонтитул, номера задач в рамке, ответы в конце ----
  // Блоки столбца идут друг за другом, записи — поверх задачи; длинный блок переходит на следующую страницу между строк. Карточка на доске свёрстана тем же шрифтом и той же
  // ширины, что в PDF, иначе строки переносились бы по-другому и записи съехали бы. Страница рисуется как картинка:
  // карточка — через SVG foreignObject (стили, шрифты и рисунки вложены внутрь); из JPEG собирается простой PDF.
  const PW = 595, PH = 842, MX = 51, MB = 51;   // A4 и поля, пункты
  const TOP = 62, K = 3.2;                      // верх текста; пикселей на пункт
  const CROP = [40, 24, W - 40];                // поля карточки в PDF не нужны: слева, сверху, справа
  const PT = (PW - 2 * MX) / (CROP[2] - CROP[0]);   // пунктов в единице доски: 24 → 11,6 пт
  const dataUrl = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(blob); });
  const urlData = {};
  const inline = u => urlData[u] || (urlData[u] = fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.blob(); }).then(dataUrl).catch(() => { delete urlData[u]; return ''; }));
  const range = s => (s || '').toLowerCase().split(',').map(x => x.trim().replace(/^u\+/, '').split('-').map(h => parseInt(h, 16)).join('-')).join();
  // стили сайта; из шрифтов — только те, что загружены на странице
  async function cssText() {
    const parts = await Promise.all([...document.querySelectorAll('link[rel=stylesheet]')].map(async l => {
      try { return { base: l.href, css: await (await fetch(l.href)).text() }; } catch (e) { return { base: l.href, css: '' }; }
    }));
    const clean = s => (s || '').replace(/["']/g, '').trim(), wt = w => ({ normal: '400', bold: '700' }[w] || w || '400');
    const loaded = new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => [clean(f.family), f.style, wt(f.weight), range(f.unicodeRange)].join('|')));
    const out = [];
    for (const { base, css } of parts) {
      const faces = [];
      out.push(css.replace(/@font-face\s*\{[^}]*\}/g, m => { faces.push(m); return ''; }).replace(/@import[^;]+;/g, ''));
      for (const f of faces) {
        const get = n => clean((new RegExp('[{;\\s]' + n + '\\s*:\\s*([^;}]+)').exec(f) || [])[1]);
        const id = [get('font-family'), get('font-style') || 'normal', wt(get('font-weight')), range(get('unicode-range') || 'U+0-10FFFF')].join('|');
        const src = (/url\(["']?([^"')]+\.woff2[^"')]*)["']?\)/.exec(f) || [])[1];
        if (!src || !loaded.has(id)) continue;
        const d = await inline(new URL(src, base).href);
        if (d) out.push(f.replace(/src\s*:[^;}]+/, `src:url(${d}) format("woff2")`));
      }
    }
    return out.join('\n');
  }
  // элемент шириной W → картинка
  async function shot(el, css) {
    const h = Math.ceil(el.offsetHeight);
    await Promise.all([...el.querySelectorAll('img')].map(async img => {
      const d = await inline(img.src);
      if (!d) throw new Error('рисунок не загрузился');
      img.style.height = img.offsetHeight + 'px';
      img.src = d;
    }));
    const wrap = document.createElement('div'), st = document.createElement('style'), k = 1.7;
    wrap.className = 'cm-shot';
    st.textContent = css;
    wrap.append(st, el);
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${W * k}" height="${h * k}" viewBox="0 0 ${W} ${h}"><foreignObject width="${W}" height="${h}">${new XMLSerializer().serializeToString(wrap)}</foreignObject></svg>`);
    await img.decode();
    return { img, h };
  }
  // занятые полосы карточки по вертикали [[верх, низ], …]: между ними страницу можно разорвать
  function solids(el) {
    const y0 = el.getBoundingClientRect().top, out = [];
    const walk = node => node.childNodes.forEach(n => {
      if (n.nodeType === 1) {
        const r = n.getBoundingClientRect();
        if (r.height > 500 && n.children.length && !n.matches('svg, .katex')) walk(n); else if (r.height) out.push([r.top - y0, r.bottom - y0]);
      } else if (n.nodeType === 3 && n.data.trim()) {
        const g = document.createRange();
        g.selectNodeContents(n);
        [...g.getClientRects()].forEach(r => out.push([r.top - y0, r.bottom - y0]));
      }
    });
    walk(el);
    return out;
  }
  // блок для PDF: {img, h — карточка (если есть), box — что показать в координатах блока, strokes, solid}
  async function pdfBlock(s, css, holder) {
    const strokes = (store.ink[s.key] || []).filter(st => st.p.length), boxesOf = strokes.filter(st => st.m !== 'er').map(boxOf);
    const inkY = boxesOf.map(b => [b[1], b[3]]);
    if (s.blank) return { strokes, box: union(boxesOf), solid: inkY };
    const el = document.createElement('div');
    el.className = 'cm-card cm-page cond';
    holder.replaceChildren(el);
    await fillCard(el, s);
    const solid = [...solids(el), ...inkY], c = await shot(el, css);
    return { ...c, solid, strokes, box: union([[CROP[0], CROP[1], CROP[2], c.h - 16], ...boxesOf]) };
  }
  async function answersBlock(list, css, holder) {
    const el = document.createElement('div');
    el.className = 'cm-card cm-page cm-answers cond';
    el.innerHTML = `<h2>Ответы</h2><table><tbody>${list.map(t =>
      `<tr><td><b>${taskNo(t)}</b></td><td>${window.taskRender.answerHtml(t)}</td><td class="cm-id">${esc(t.id)}</td></tr>`).join('')}</tbody></table>`;
    holder.replaceChildren(el);
    const solid = solids(el), c = await shot(el, css);
    return { ...c, solid, strokes: [], box: [CROP[0], CROP[1], CROP[2], c.h - 16], newPage: true };
  }
  // раскладка блоков по страницам; готовая страница — {data, w, h}
  function pdfPages(exam, title) {
    const pages = [], page = document.createElement('canvas'), g = page.getContext('2d');
    page.width = Math.round(PW * K); page.height = Math.round(PH * K);
    let y = 0, n = 0, used = false;
    const text = (str, x, yy, font, align) => { g.font = font; g.textAlign = align; g.fillText(str, x, yy); };
    const start = () => {
      n++;
      used = false;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.fillStyle = '#fff';
      g.fillRect(0, 0, page.width, page.height);
      g.setTransform(K, 0, 0, K, 0, 0);
      g.fillStyle = '#000';
      text(exam, MX, 40, 'italic 10px "CMU Serif"', 'left');
      text('САНЯ ДАЙ СОТКУ', PW - MX, 40, 'italic 10px "CMU Serif"', 'right');
      g.fillRect(MX, 44, PW - 2 * MX, 0.4);
      text(String(n), PW / 2, PH - 26, '10px "CMU Serif"', 'center');
      y = TOP;
    };
    const flush = async () => {
      const blob = await new Promise(ok => page.toBlob(ok, 'image/jpeg', 0.92));
      pages.push({ data: new Uint8Array(await blob.arrayBuffer()), w: page.width, h: page.height });
    };
    start();
    // заголовок по центру, длинный — в несколько строк
    g.font = '700 15px "CMU Serif"';
    title.split(' ').reduce((lines, w) => {
      const l = lines[lines.length - 1];
      if (l && g.measureText(l + ' ' + w).width <= PW - 2 * MX) lines[lines.length - 1] = l + ' ' + w; else lines.push(w);
      return lines;
    }, []).forEach(l => { y += 14; text(l, PW / 2, y, '700 15px "CMU Serif"', 'center'); y += 5; });
    y += 14;
    // часть блока от y1 до y2 (координаты блока) — с текущего места страницы
    const draw = (b, x1, y1, y2, f) => {
      const tx = MX - x1 * f, ty = y - y1 * f, h = (y2 - y1) * f;
      g.save();
      g.beginPath();
      g.rect(0, y, PW, h);
      g.clip();
      if (b.img) {
        const sy = CROP[1], sh = b.h - sy;
        g.drawImage(b.img, 0, sy * b.img.height / b.h, b.img.width, sh * b.img.height / b.h, tx, ty + sy * f, W * f, sh * f);
      }
      const over = document.createElement('canvas'), o = over.getContext('2d');
      over.width = page.width; over.height = page.height;
      o.setTransform(K * f, 0, 0, K * f, K * tx, K * ty);
      b.strokes.forEach(st => drawStroke(o, st));
      g.drawImage(over, 0, 0, PW, PH);
      g.restore();
      y += h;
      used = true;
    };
    // последний просвет между занятыми полосами, где можно разорвать блок: [конец страницы, начало следующей]
    const cut = (solid, min, max) => {
      let end = -Infinity, best = null;
      [...solid].sort((a, b) => a[0] - b[0]).forEach(([a, b]) => {
        if (end > -Infinity && a > end + 1 && end >= min && end + 1 <= max) best = [Math.min(a, max, end + 6), Math.max(end + 1, a - 6)];
        end = Math.max(end, b);
      });
      return best;
    };
    return {
      async add(b) {
        const [x1, y1, x2, y2] = b.box, f = Math.min(PT, (PW - 2 * MX) / (x2 - x1)), bottom = PH - MB, next = async () => { await flush(); start(); };
        if (used && b.newPage) await next();
        for (let from = y1; ;) {
          const left = (y2 - from) * f;
          if (left <= bottom - y) { draw(b, x1, from, y2, f); break; }
          // помещается на чистую страницу или на этой осталось мало места — с новой страницы
          if (used && (left <= bottom - TOP || bottom - y < 160)) { await next(); continue; }
          const max = from + (bottom - y) / f, c = cut(b.solid, from + (max - from) * 0.3, max);
          if (!c && used) { await next(); continue; }
          draw(b, x1, from, c ? c[0] : max, f);
          from = c ? c[1] : max;
          await next();
        }
        y += 17;
      },
      async end() { await flush(); return pages; },
    };
  }
  function makePdf(pages) {
    const enc = new TextEncoder(), parts = [], at = [];
    let len = 0;
    const put = x => { const u = typeof x === 'string' ? enc.encode(x) : x; parts.push(u); len += u.length; };
    const obj = (n, ...body) => { at[n] = len; put(`${n} 0 obj\n`); body.forEach(put); put('\nendobj\n'); };
    put('%PDF-1.4\n');
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}] >>`);
    pages.forEach((p, i) => {
      const n = 3 + i * 3, c = `q ${PW} 0 0 ${PH} 0 0 cm /I Do Q`;
      obj(n, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /I ${n + 2} 0 R >> >> /Contents ${n + 1} 0 R\n/Annots [<< /Type /Annot /Subtype /Link /Border [0 0 0] /Rect [${PW - MX - 105} ${PH - 45} ${PW - MX} ${PH - 28}] /A << /S /URI /URI (https://t.me/physics_is_phun_bot) >> >>] >>`);
      obj(n + 1, `<< /Length ${c.length} >>\nstream\n${c}\nendstream`);
      obj(n + 2, `<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.data.length} >>\nstream\n`, p.data, '\nendstream');
    });
    const start = len, total = at.length;
    put(`xref\n0 ${total}\n0000000000 65535 f \n${at.slice(1).map(x => String(x).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' });
  }
  let pdfBusy = false;
  async function pdf() {
    if (pdfBusy) return;
    // задачи берём все, разделы теории и чистые листы — только с записями
    // на доске с несколькими занятиями — только то, которое сейчас на экране
    const lesson = L, part = L.items ? lessonPart() : blocks, day = part[0].head === 'day' ? part[0] : null;
    const list = part.filter(b => b.t || hasInk(b)), done = list.filter(b => b.t).map(b => b.t), d = day ? new Date(day.tok.slice(4) + 'T12:00') : new Date(), z = n => String(n).padStart(2, '0');
    const date = `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`, name = lesson.board ? lesson.title : `Урок ${lesson.topic}`;
    if (!list.length) { flash(day ? 'В этом занятии пока нет ни задач, ни записей.' : 'На доске пока нет записей.'); return; }
    pdfBusy = true;
    const holder = document.createElement('div');
    holder.className = 'cm-holder';
    root.appendChild(holder);
    try {
      flash('Готовлю PDF…', true);
      await Promise.all(['', 'italic ', '700 '].map(f => document.fonts.load(f + '10px "CMU Serif"', 'Ая1')));
      const css = await cssText(), out = pdfPages(lesson.exam || 'ЕГЭ', lesson.board ? lesson.title + (day ? '. ' + day.name : '') : `Урок ${lesson.topic}. ${lesson.title}`);
      for (const [i, s] of list.entries()) {
        if (L !== lesson) return;
        flash(`Готовлю PDF: ${i + 1} из ${list.length}…`, true);
        await out.add(await pdfBlock(s, css, holder));
      }
      if (done.length && !student()) await out.add(await answersBlock(done, css, holder));
      const pages = await out.end();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(makePdf(pages));
      a.download = `${name.replace(/[\\/:*?"<>|]+/g, '-')} ${date}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      flash('PDF скачан.');
    } catch (e) {
      console.error('PDF', e);
      flash('Не получилось собрать PDF. Проверьте интернет и попробуйте ещё раз.');
    } finally {
      holder.remove();
      pdfBusy = false;
    }
  }

  // ---- кнопки и клавиши ----
  function ui() {
    const s = S(), on = (q, f) => root.querySelectorAll(q).forEach(b => b.setAttribute('aria-pressed', String(!!f(b.dataset)))), c = n => root.querySelectorAll(`[data-c=${n}]`);
    on('[data-tool]', d => d.tool === tool);
    on('[data-shape]', d => d.shape === shape);
    on('[data-color]', d => d.color === color);
    const my = root.querySelector('.cm-mycol');
    my.setAttribute('aria-pressed', String(!COLORS.includes(color)));
    my.querySelector('u').style.background = mine;
    if (THICK[tool]) {
      const [a, z] = THICK[tool], inp = root.querySelector('.cm-o-sz input'), dot = root.querySelector('.cm-o-sz i'), d = 3 + thick[tool] * 27 / z;
      inp.min = a; inp.max = z; inp.value = thick[tool];
      dot.style.cssText = `width:${d}px;height:${d}px;background:${inkOn(color)};opacity:${tool === 'hl' ? 0.4 : 1}`;
    }
    on('[data-part]', d => d.part === s.part);
    root.querySelector('.cm-parts').hidden = !theory.length || !tasks.length;
    if ((root.querySelector('.cm-opt').hidden = !['pen', 'hl', 'shape'].includes(tool)) || COLORS.includes(color)) root.querySelector('.cm-wheel').hidden = true;
    root.querySelector('.cm-o-sh').hidden = tool !== 'shape';
    c('undo')[0].disabled = !past.length;
    c('redo')[0].disabled = !future.length;
    c('clear')[0].disabled = !inkOf(s).some(canEdit);
    c('prev')[0].disabled = cur === 0;
    c('next')[0].disabled = cur === blocks.length - 1;
    const rm = c('rmitem')[0], tok = !student() && !s.after && rmTok();
    rm.hidden = !tok;
    if (tok) rm.textContent = s.head ? 'Убрать урок' : 'Убрать задачу';
    c('unblank')[0].hidden = !s.after || student();
    root.querySelector('.cm-cnt').textContent = counter();
    blocks.forEach((b, i) => b.el.classList.toggle('cur', i === cur && blocks.length > 1));
    const sol = !root.querySelector('.cm-sol').hidden, right = root.querySelector('.cm-right');
    right.querySelector('[data-c=ans]').disabled = !s.t;
    // ученику ответы, решения и чистые листы не показываем
    c('ans')[0].hidden = c('sol')[0].hidden = c('blank')[0].hidden = student();
    c('follow')[0].hidden = !student();
    c('callall')[0].hidden = !net || student();
    c('follow')[0].setAttribute('aria-pressed', String(student() && net.follow));
    const W2 = L.who && !student(), kids = W2 ? L.who.kids() : [], group = kids.length > 1;
    c('who')[0].hidden = !W2;
    if (W2) c('who')[0].textContent = !kids.length ? '👤 Ученик?' : group ? `👥 ${kids.length} ${kids.length < 5 ? 'ученика' : 'учеников'}` : '👤 ' + kids[0][1];
    c('calc')[0].setAttribute('aria-pressed', String(window.boardCalc.isOpen()));
    c('look')[0].setAttribute('aria-pressed', String(!root.querySelector('.cm-lookbox').hidden));
    c('who')[0].setAttribute('aria-pressed', String(!root.querySelector('.cm-whobox').hidden));
    const mk = root.querySelector('.cm-marks'), m = W2 && s.t && !group ? ((L.who.marks()[s.t.id] || {})[(kids[0] || [])[0]] || {}).m : '';
    mk.hidden = !W2 || !s.t || group;
    mk.querySelectorAll('[data-mark]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mark === m)));
    const gb = c('marks')[0], gm = group && s.t ? L.who.marks()[s.t.id] || {} : {};
    gb.hidden = !W2 || !s.t || !group;
    if (!gb.hidden) gb.textContent = `Итоги: ${kids.filter(k => (gm[k[0]] || {}).m).length} из ${kids.length}`;
    gb.setAttribute('aria-pressed', String(!root.querySelector('.cm-markbox').hidden));
    c('share')[0].hidden = !L.share;
    c('share')[0].textContent = net && net.peers ? `Ученики: ${net.peers}` : 'Ученикам';
    c('share')[0].setAttribute('aria-pressed', String(!!net));
    right.querySelector('[data-c=sol]').disabled = !s.t && !sol;
    right.querySelector('[data-c=sol]').setAttribute('aria-pressed', String(sol && (!s.t || s.t === solOf)));
    right.querySelector('[data-c=ans]').setAttribute('aria-pressed', String(!root.querySelector('.cm-ans').hidden));
    root.classList.toggle('with-sol', sol);
  }
  function setTool(t) { if (drag) return; tool = t; if (t !== 'sel') sel.clear(); curKind = ''; paint(); ui(); }
  function setColor(c) { color = c; if (!['pen', 'hl', 'shape'].includes(tool)) setTool('pen'); else ui(); }
  // ---- цветовой круг: угол — оттенок, расстояние от центра — насыщенность, ползунок — яркость ----
  function hsvOf(c) {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255), v = Math.max(r, g, b), d = v - Math.min(r, g, b);
    return { h: !d ? 0 : 60 * (v === r ? ((g - b) / d + 6) % 6 : v === g ? (b - r) / d + 2 : (r - g) / d + 4), s: v ? d / v : 0, v };
  }
  function hexOf({ h, s, v }) {
    const f = n => { const k = (n + h / 60) % 6; return Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1)))).toString(16).padStart(2, '0'); };
    return ('#' + f(5) + f(3) + f(1)).toUpperCase();
  }
  let hsv = hsvOf(mine);
  function wheelInit() {
    const wh = root.querySelector('.cm-wh'), v = root.querySelector('.cm-wheel input');
    const pick = () => { mine = color = hexOf(hsv); showWheel(); ui(); };
    const keep = () => { try { localStorage.setItem('cmColor', mine); } catch (e) { /* до закрытия страницы */ } };
    const at = e => {
      const r = wh.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      hsv.h = (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360;
      hsv.s = Math.min(1, Math.hypot(x, y) / (r.width / 2));
      pick();
    };
    let held = null;
    wh.addEventListener('pointerdown', e => {
      if (e.button) return;
      e.preventDefault();
      held = e.pointerId;
      try { wh.setPointerCapture(held); } catch (err) { /* указатель уже отпущен */ }
      at(e);
    });
    wh.addEventListener('pointermove', e => { if (e.pointerId === held) at(e); });
    ['pointerup', 'pointercancel'].forEach(t => wh.addEventListener(t, e => { if (e.pointerId === held) { held = null; keep(); } }));
    v.addEventListener('input', () => { hsv.v = v.value / 100; pick(); });
    v.addEventListener('change', () => { v.blur(); keep(); });
  }
  function showWheel() {
    const a = hsv.h * Math.PI / 180, b = root.querySelector('.cm-wh b');
    root.querySelector('.cm-wh i').style.opacity = 1 - hsv.v;
    b.style.cssText = `left:${50 + 50 * hsv.s * Math.sin(a)}%;top:${50 - 50 * hsv.s * Math.cos(a)}%;background:${mine}`;
    root.querySelector('.cm-wheel input').value = Math.round(hsv.v * 100);
  }
  function toggleWheel() {
    const w = root.querySelector('.cm-wheel'), show = w.hidden;
    if (color !== mine) setColor(mine);
    w.hidden = !show;
    // на телефоне панель цветов сверху и бывает в две строки: круг — сразу под ней
    w.style.top = innerWidth <= 700 ? root.querySelector('.cm-opt').getBoundingClientRect().bottom - root.getBoundingClientRect().top + 8 + 'px' : '';
    if (show) showWheel();
  }
  function fullscreen() {
    const tg = window.Telegram && window.Telegram.WebApp;
    if (tg && tg.initData && tg.requestFullscreen) { tg.isFullscreen ? tg.exitFullscreen() : tg.requestFullscreen(); return; }
    if (document.fullscreenElement) document.exitFullscreen();
    else if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
  }
  const zoomBy = k => { loose(); zoomAt(vw / 2, vh / 2, k); };

  function onClick(e) {
    const b = e.target.closest('button');
    if (!b || !root.contains(b)) return;
    b.blur();   // иначе пробел («Рука») нажимал бы последнюю кнопку
    const d = b.dataset;
    if (d.c !== 'toc') root.querySelector('.cm-toc').hidden = true;
    if (d.go) go(+d.go);
    else if (d.tool) setTool(d.tool);
    else if (d.part) goPart(d.part);
    else if (d.shape) { shape = d.shape; ui(); }
    else if (d.color) setColor(d.color);
    else if (d.mark) setMark(d.mark, +d.for || 0);
    else if (d.sid) pickSid(b);
    else if (d.grp) pickGroup(d.grp);
    else if (d.bg) setView({ bg: d.bg });
    else if (d.dark) setView({ dark: d.dark === '1' });
    else ({
      close, prev: () => go(cur - 1), next: () => go(cur + 1), ans: toggleAns, sol: toggleSol, solx: closeSol, blank: addBlank, unblank: () => removeBlank(b),
      undo: () => step(past, future), redo: () => step(future, past), full: fullscreen, pdf, ref, share: toggleShare, look: toggleLook, mycol: toggleWheel, calc: () => window.boardCalc.toggle(root), who: toggleWho, whook: whoOk, marks: toggleMarks, mkshare: makeShare, copy: () => copyShare(b), unshare: () => unShare(b), myname: () => askName(true), noname: () => closeBoxes(), follow: followNow, callall: callAll, toc: toggleToc, rmitem: () => removeItem(b), fit, zin: () => zoomBy(1.2), zout: () => zoomBy(1 / 1.2),
      clear: () => { if (armed(b, 'Нажмите ещё раз, чтобы стереть все записи у этой задачи. Вернуть можно через Ctrl+Z.')) { sel.clear(); change({ [S().key]: inkOf(S()).filter(st => !canEdit(st)) }); } },
    }[d.c] || (() => {}))();
  }
  function onKey(e) {
    if (!L || root.hidden || (window.refSheet && window.refSheet.isOpen())) return;
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    const k = e.key, ctrl = e.ctrlKey || e.metaKey;
    if (drag) { if (k === 'Escape') { cancelDrag(); paint(); } return; }
    if (ctrl && e.code === 'KeyZ') { e.preventDefault(); e.shiftKey ? step(future, past) : step(past, future); return; }
    if (ctrl && e.code === 'KeyY') { e.preventDefault(); step(future, past); return; }
    if (ctrl || e.altKey) return;
    if (e.code === 'Space') { e.preventDefault(); space = true; return; }
    const map = {
      ArrowRight: () => go(cur + 1), ArrowLeft: () => go(cur - 1), ArrowDown: () => scroll(0, 120), ArrowUp: () => scroll(0, -120),
      PageDown: () => scroll(0, vh * 0.8), PageUp: () => scroll(0, -vh * 0.8), Home: () => go(0), End: () => go(blocks.length - 1),
      Escape: () => { const w = root.querySelector('.cm-wheel'); if (!w.hidden) w.hidden = true; else if (sel.size) { sel.clear(); paint(); } else if (!document.fullscreenElement) close(); },
      Delete: deleteSel, Backspace: deleteSel,
      '+': () => zoomBy(1.2), '=': () => zoomBy(1.2), '-': () => zoomBy(1 / 1.2), 0: fit,
    };
    // буквы — по коду клавиши, чтобы работали и в русской раскладке
    const codes = { KeyV: () => setTool('sel'), KeyH: () => setTool('hand'), KeyP: () => setTool('pen'), KeyM: () => setTool('hl'), KeyL: () => setTool('shape'), KeyE: () => setTool('er'),
      KeyA: toggleAns, KeyS: toggleSol, KeyF: fullscreen, KeyN: addBlank, KeyR: ref, KeyK: () => window.boardCalc.toggle(root) };
    const f = map[k] || codes[e.code] || (/^[1-6]$/.test(k) ? () => setColor(COLORS[+k - 1] || mine) : null);
    if (f) { e.preventDefault(); f(); }
  }

  // справочные данные экзамена урока (web/ref.js) — окном поверх доски, в том числе на весь экран
  function ref() { if (window.refSheet) window.refSheet.open(L.exam === 'ОГЭ' ? 'ОГЭ' : 'ЕГЭ', root); }

  // ---- открыть / закрыть ----
  // lesson — урок {id, topic, title, exam} или доска без урока {id, title, exam, board: true, rename, back — адрес после закрытия};
  // у доски items — её состав (buildBlocks), ids — тот же состав кодами, setIds(ids) — сохранить, at — код, с которого начать;
  // sections — разделы конспекта [{title, html}]; share — у учителя: {key(), url(код), id — уже открытая ученикам, remember(код), forget()};
  // live — у ученика: {id, by}; who — у доски ученика или группы: {kids() — [[tg_id, имя]], key(), marks() — {задача: {tg_id: итог}},
  //   link(kids), mark(задача, tg_id, итог, день)}
  async function open(lesson, list, sections) {
    if (L) saveNow();
    leaveNet();
    const no = ++openNo, saved = lesson.live ? { blank: lesson.live.blank || {}, ink: {} } : await readStore(lesson.id);
    if (no !== openNo) return;   // пока читали записи, открыли другое
    if (!root) build();
    L = lesson;
    tasks = L.items ? L.items.filter(x => x.t).map(x => x.t) : list;
    theory = sections || [];
    lastIn = {};
    pendMark = null;
    past = []; future = []; blocks = [];
    sel.clear();
    drag = null;
    solOf = null;
    cardSize.disconnect();
    els = new Map();
    store = saved;
    cur = 0;
    root.hidden = false;
    document.documentElement.classList.add('cm-open');
    const ttl = root.querySelector('.cm-ttl'), name = root.querySelector('.cm-name');
    ttl.hidden = !!L.board && !L.live;
    name.hidden = !L.board || !!L.live;
    if (L.board) name.value = L.title; else ttl.textContent = `${L.topic}. ${L.title}`;
    if (L.live && L.board) ttl.textContent = L.title;
    root.querySelectorAll('.cm-toc, .cm-share, .cm-ans, .cm-sol').forEach(x => { x.hidden = true; });
    root.classList.remove('with-sol');
    live.classList.remove('pass');
    fitted = true;
    V = { x: LEFT, y: TOPBAR, z: 1 };
    if (L.live) { color = COLORS[4]; join(L.live); } else if (L.share && L.share.id && L.share.key()) join({ id: L.share.id, key: L.share.key() });
    buildBlocks();
    layout();
    resize();
    // доска ученика открывается на том, что добавили, или на последнем занятии
    const at = L.at ? blocks.findIndex(b => b.tok === L.at) : -1;
    goTo(at >= 0 ? at : Math.max(0, blocks.map(b => b.head).lastIndexOf('day')));
    if (!L.live && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});   // не удалять записи при нехватке места
    // учитель открыл режим в браузере (не в Телеграме) — кнопка «Режим занятия» будет видна в его уроках
    if (!L.live) try { localStorage.setItem('cmTeacher', '1'); } catch (e) { /* без хранилища — только по ссылке */ }
  }
  function close() {
    myPtr = null;
    openNo++;
    if (!root || root.hidden) return;
    window.boardCalc.hide();
    if (saveTimer) saveNow();
    leaveNet();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    root.hidden = true;
    cursor.hidden = true;
    drag = null;
    touches.clear();
    document.documentElement.classList.remove('cm-open');
    const back = L.board ? L.back : '#lesson=' + L.id;
    L = null;
    cardSize.disconnect();
    els = new Map();
    col.replaceChildren();
    if (/^#(class|board|live)=/.test(location.hash)) location.hash = back;
  }

  window.classMode = { open, close, forget, isOpen: () => !!(root && !root.hidden) };
})();

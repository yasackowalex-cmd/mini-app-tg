// Режим занятия: учитель ведёт урок без презентации. Сначала теория — разделы конспекта урока, потом задачи
// занятия (поле class урока, задачи банка, не из ДЗ); у каждого раздела и задачи своя бесконечная доска,
// ответ и решение задачи по кнопке.
// Устройство доски — как в привычных онлайн-досках: инструменты слева, листы внизу, масштаб справа внизу;
// колесо мыши — масштаб к курсору, правая кнопка / пробел / «Рука» — двигать доску.
// Координаты записей — в системе доски (карточка задачи шириной W стоит в точке 0,0), экран — это окно
// {x, y, z} на доску, поэтому записи не съезжают относительно текста ни при каком размере экрана.
// Записи хранятся в этом браузере (localStorage, ключ cm:<урок>).
// Открывается адресом #class=<урок> (lesson.js) — window.classMode.open(L, tasks, theory).
(function () {
  'use strict';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const W = 1100;               // ширина карточки задачи на доске
  const COLORS = ['#1B1F3B', '#0066FF', '#E53935', '#1E8E3E', '#FF6B35'];
  const SIZES = [2, 4, 8];
  const ZMIN = 0.15, ZMAX = 5;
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
    minus: '<path d="M6 12h12"/>',
    plus: '<path d="M6 12h12M12 6v12"/>',
  };

  let L = null, tasks = [], theory = [], lastIn = {}, slides = [], cur = 0, store = null;
  let tool = 'pen', shape = 'arrow', color = COLORS[0], size = 1;
  let root, board, card, cv, live, cursor, ctx, lctx, V = { x: 0, y: 0, z: 1 }, vw = 0, vh = 0;
  let views = {}, undo = {}, redo = {}, sel = new Set();

  // ---- хранилище: вставленные чистые листы и записи по листам ----
  const key = () => 'cm:' + L.id;
  function loadStore() {
    try { store = JSON.parse(localStorage.getItem(key())) || {}; } catch (e) { store = {}; }
    store.blank = store.blank || {};     // id задачи или раздела теории → число чистых листов после неё
    store.ink = store.ink || {};         // ключ листа → [штрих]
  }
  let saveTimer = 0;
  function saveNow() {
    clearTimeout(saveTimer);
    saveTimer = 0;
    if (!L) return;
    Object.keys(store.ink).forEach(k => { if (!store.ink[k].length) delete store.ink[k]; });
    try { localStorage.setItem(key(), JSON.stringify(store)); }
    catch (e) { flash('Не хватает места в браузере: последние записи не сохранились. Скачайте PDF и очистите старые листы.'); }
  }
  function save() { clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 300); }

  function buildSlides() {
    slides = [];
    const add = (s, id, part) => {
      slides.push({ ...s, id, part });
      for (let i = 1; i <= (store.blank[id] || 0); i++) slides.push({ key: `b:${id}:${i}`, blank: true, after: id, i, part });
    };
    // раздел узнаём по названию: конспект могут дополнить, а записи должны остаться у своего раздела
    theory.forEach(th => add({ key: 's:' + th.title, th }, 's:' + th.title, 'theory'));
    tasks.forEach(t => add({ key: 't:' + t.id, t }, t.id, 'tasks'));
  }
  const S = () => slides[cur];
  const ink = () => store.ink[S().key] || [];
  // любое изменение листа — новый массив штрихов (сами штрихи не меняются), поэтому отмена хранит прежние массивы
  function change(arr) {
    const k = S().key;
    (undo[k] = undo[k] || []).push(ink());
    redo[k] = [];
    setInk(arr);
  }
  function setInk(arr) {
    store.ink[S().key] = arr;
    save();
    paint();
    ui();
  }
  function step(from, to) {
    const k = S().key;
    if (!(from[k] || []).length) return;
    (to[k] = to[k] || []).push(ink());
    sel.clear();
    setInk(from[k].pop());
  }

  // ---- разметка ----
  const btn = (attr, icon, title, cls = '') => `<button class="cm-b ${cls}" type="button" ${attr} title="${title}" aria-label="${title}">${svg(I[icon])}</button>`;
  function build() {
    root = document.createElement('div');
    root.id = 'cm';
    root.className = 'cm';
    root.innerHTML = `
      <div class="cm-board"><div class="cm-card cm-page cond"></div><canvas class="cm-cv"></canvas><canvas class="cm-live"></canvas></div>
      <div class="cm-p cm-top">${btn('data-c="close"', 'close', 'Закрыть (Esc)')}<span class="cm-ttl"></span></div>
      <div class="cm-p cm-right">
        <button class="cm-b cm-t" type="button" data-c="ans" title="Ответ (A)">Ответ</button>
        <button class="cm-b cm-t" type="button" data-c="sol" title="Решение (S)">Решение</button>
        <button class="cm-b cm-t" type="button" data-c="pdf" title="Скачать занятие: все листы с записями">PDF</button>
        <button class="cm-b cm-t" type="button" data-c="ref" title="Справочные данные (R)">Справка</button>
        ${btn('data-c="full"', 'full', 'Во весь экран (F)')}
      </div>
      <div class="cm-ans cm-p" hidden></div>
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
          ${btn('data-c="clear"', 'trash', 'Стереть всё на листе')}
        </div>
      </div>
      <div class="cm-p cm-opt">
        <div class="cm-o-sh">${Object.entries(SHAPES).map(([k, v]) => btn(`data-shape="${k}"`, k, v)).join('')}</div>
        <div class="cm-o-sz">${SIZES.map((s, i) => `<button class="cm-b" type="button" data-size="${i}" title="Толщина ${i + 1}"><i style="width:${s * 1.6 + 3}px;height:${s * 1.6 + 3}px"></i></button>`).join('')}</div>
        <div class="cm-o-col">${COLORS.map((c, i) => `<button class="cm-b cm-col" type="button" data-color="${c}" title="Цвет (${i + 1})"><i style="background:${c}"></i></button>`).join('')}</div>
      </div>
      <div class="cm-p cm-pages">
        <span class="cm-parts"><button class="cm-b cm-t" type="button" data-part="theory" title="Конспект урока">Теория</button><button class="cm-b cm-t" type="button" data-part="tasks" title="Задачи занятия">Задачи</button></span>
        ${btn('data-c="prev"', 'prev', 'Предыдущий лист (←)')}<span class="cm-cnt"></span>${btn('data-c="next"', 'next', 'Следующий лист (→)')}
        <button class="cm-b cm-t" type="button" data-c="blank" title="Чистый лист после этого (N)">+ Лист</button>
        <button class="cm-b cm-t" type="button" data-c="unblank" title="Удалить этот чистый лист" hidden>Удалить лист</button>
      </div>
      <div class="cm-p cm-zoom">${btn('data-c="zout"', 'minus', 'Мельче (−)')}<button class="cm-b cm-t cm-pct" type="button" data-c="fit" title="Показать задачу целиком (0)"></button>${btn('data-c="zin"', 'plus', 'Крупнее (+)')}</div>
      <aside class="cm-sol" hidden><div class="cm-sol-h"><b>Решение</b>${btn('data-c="sol"', 'close', 'Закрыть решение')}</div><div class="cm-sol-b cond"></div></aside>
      <div class="cm-flash" role="status" hidden></div>
      <div class="cm-cur" hidden></div>`;
    document.body.appendChild(root);
    const q = s => root.querySelector(s);
    board = q('.cm-board'); card = q('.cm-card'); cv = q('.cm-cv'); live = q('.cm-live'); cursor = q('.cm-cur');
    ctx = cv.getContext('2d'); lctx = live.getContext('2d');
    root.addEventListener('click', onClick);
    root.addEventListener('contextmenu', e => e.preventDefault());
    live.addEventListener('pointerdown', down);
    live.addEventListener('pointermove', move);
    live.addEventListener('pointerup', up);
    live.addEventListener('pointercancel', up);
    board.addEventListener('wheel', wheel, { passive: false });
    root.addEventListener('pointermove', passThrough, true);
    root.addEventListener('pointermove', moveCursor);
    root.addEventListener('pointerdown', moveCursor);
    document.documentElement.addEventListener('pointerleave', () => { cursor.hidden = true; });
    new ResizeObserver(() => { if (L) resize(); }).observe(board);
    new ResizeObserver(() => { if (L && !S().blank && views[S().key] === undefined) fit(); }).observe(card);
    document.addEventListener('keydown', onKey);
    document.addEventListener('keyup', e => { if (e.code === 'Space') { space = false; ui(); } });
    window.addEventListener('blur', () => { space = false; if (L) ui(); });
    window.addEventListener('pagehide', () => { if (saveTimer) saveNow(); });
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
    if (drag || e.buttons || !S().th) return;
    const over = el => { const r = el.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
    const inBoard = e.target === live || card.contains(e.target);
    live.classList.toggle('pass', inBoard && [...card.querySelectorAll(tool === 'sel' ? '.lanim' : '.lanim input, .lanim button')].some(over));
  }

  // ---- карточка задачи или раздела теории ----
  function pageHtml(s) {
    if (s.blank) return '';
    if (s.th) return s.th.html.replace(/ loading="lazy"/g, '');
    const t = s.t, c = window.taskRender.conditionHtml(t);
    return (`<span class="cm-num">${tasks.indexOf(t) + 1}</span>${c.html}` +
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

  const partCount = s => { const list = slides.filter(x => x.part === s.part); return `${list.indexOf(s) + 1} / ${list.length}`; };
  function render() {
    const s = S();
    drag = null; sel.clear();
    root.querySelector('.cm-ttl').textContent = `${L.topic}. ${L.title}`;
    root.querySelector('.cm-cnt').textContent = partCount(s);
    lastIn[s.part] = s.key;
    live.classList.remove('pass');
    root.querySelector('.cm-ans').hidden = true;
    root.querySelector('.cm-sol').hidden = true;
    card.hidden = !!s.blank;
    fillCard(card, s);
    resize();
    if (views[s.key]) { V = { ...views[s.key] }; apply(); } else fit();
  }

  // ---- окно на доску ----
  function resize() {
    const r = board.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    if (!r.width || !r.height) return;
    vw = r.width; vh = r.height;
    [cv, live].forEach(c => { c.width = Math.round(vw * dpr); c.height = Math.round(vh * dpr); });
    if (views[S().key]) apply(); else fit();
  }
  // задача целиком: между панелью слева и правым краем, под верхней и над нижней панелями
  function fit() {
    const h = S().blank ? 600 : Math.max(card.offsetHeight, 200), left = 132, top = 72;   // 132 — инструменты и их цвета
    // длинный раздел теории не ужимаем до нечитаемого: показываем начало, дальше доску двигают
    const z = Math.max(ZMIN, Math.min((vw - left - 24) / W, Math.max((vh - top - 70) / h, S().th ? 0.8 : 0), 1.3));
    delete views[S().key];
    V = { x: left, y: top, z };
    apply();
  }
  const keepView = () => { views[S().key] = { ...V }; };
  function zoomAt(x, y, k) {
    const z = Math.max(ZMIN, Math.min(ZMAX, V.z * k));
    V = { x: x - (x - V.x) * z / V.z, y: y - (y - V.y) * z / V.z, z };
    keepView(); apply();
  }
  function apply() {
    card.style.transform = `translate(${V.x}px,${V.y}px) scale(${V.z})`;
    // точки сетки: при сильном отдалении — реже
    let g = 40 * V.z;
    while (g < 18) g *= 2;
    board.style.backgroundSize = `${g}px ${g}px`;
    board.style.backgroundPosition = `${V.x - g / 2}px ${V.y - g / 2}px`;
    root.querySelector('.cm-pct').textContent = Math.round(V.z * 100) + '%';
    paint();
    ui();
  }
  // колесо мыши (крупные шаги) и щипок тачпада (ctrl) — масштаб к курсору, прокрутка тачпада — сдвиг
  function wheel(e) {
    e.preventDefault();
    if (drag) return;
    const [x, y] = scr(e);
    const mouse = e.deltaMode === 1 || (!e.deltaX && Math.abs(e.deltaY) >= 80);
    if (e.ctrlKey || mouse) zoomAt(x, y, Math.exp(-Math.max(-120, Math.min(120, e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY)) * (mouse ? 0.0015 : 0.01)));
    else { V.x -= e.deltaX; V.y -= e.deltaY; keepView(); apply(); }
  }

  // ---- штрихи: {m, c, w, p: [x, y, нажим, …]}; m: pen, hl (маркер), line/arrow/rect/ell (две точки),
  // er — ластик-кисть из первой версии режима (новых таких штрихов нет, старые записи рисуем как были) ----
  const widthAt = (st, pr) => st.m === 'pen' ? st.w * (0.35 + 1.3 * pr) : st.w;
  function drawStroke(g, st) {
    const p = st.p, n = p.length;
    if (!n) return;
    g.save();
    g.lineCap = g.lineJoin = 'round';
    g.strokeStyle = g.fillStyle = st.m === 'er' ? '#000' : st.c;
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
    const view = [-V.x / V.z, -V.y / V.z, (vw - V.x) / V.z, (vh - V.y) / V.z];
    const off = drag && drag.move;
    ink().forEach(st => {
      if (off && sel.has(st)) { ctx.save(); ctx.translate(drag.dx, drag.dy); drawStroke(ctx, st); ctx.restore(); }
      else if (cross(boxOf(st), view)) drawStroke(ctx, st);
    });
  }
  function paintLive() {
    begin(lctx, live);
    if (drag && drag.st) drawStroke(lctx, drag.st);
    lctx.strokeStyle = '#0066FF';
    lctx.lineWidth = 1.5 / V.z;
    if (drag && drag.frame) {
      const [a, b, c, d] = drag.frame;
      lctx.fillStyle = '#0066FF14';
      lctx.fillRect(a, b, c - a, d - b);
      lctx.strokeRect(a, b, c - a, d - b);
    }
    const chosen = ink().filter(st => sel.has(st));
    if (chosen.length) {
      const b = union(chosen.map(boxOf)), dx = drag && drag.move ? drag.dx : 0, dy = drag && drag.move ? drag.dy : 0, m = 5 / V.z;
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
  function pt(e) {
    const [x, y] = world(e);
    // у пера без нажима (драйвер без Windows Ink) pressure бывает 0 при касании — считаем средним
    return [r1(x), r1(y), Math.round((e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.5) * 100) / 100];
  }
  function cancelDrag() {
    if (drag && drag.erase && drag.before !== ink()) setInk(drag.before);
    drag = null;
  }
  function down(e) {
    e.preventDefault();
    if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();   // ползунок анимации не держит клавиши
    if (e.pointerType === 'touch') {
      touches.set(e.pointerId, scr(e));
      if (touches.size === 2) { cancelDrag(); drag = { pinch: true }; paint(); return; }
    }
    if (drag) return;
    try { live.setPointerCapture(e.pointerId); } catch (err) { /* указатель уже отпущен */ }
    const id = e.pointerId, p = world(e);
    if (tool === 'hand' || space || e.button === 1 || e.button === 2) drag = { id, pan: scr(e), v: { ...V } };
    // ластик: кнопка или обратный конец пера (buttons & 32)
    else if (tool === 'er' || e.button === 5 || (e.buttons & 32)) { drag = { id, erase: p, before: ink() }; eraseTo(p); }
    else if (tool === 'sel') {
      const hit = [...ink()].reverse().find(st => hits(st, p, p, 6 / V.z));
      const chosen = ink().filter(st => sel.has(st)), b = chosen.length && union(chosen.map(boxOf));
      const inside = b && p[0] >= b[0] && p[0] <= b[2] && p[1] >= b[1] && p[1] <= b[3];
      if (!inside && !(hit && sel.has(hit))) { sel.clear(); if (hit) sel.add(hit); }
      drag = sel.size ? { id, move: p, dx: 0, dy: 0 } : { id, from: p, frame: [...p, ...p] };
      paint();
    } else if (tool === 'shape') { const a = pt(e); a[2] = 0.5; drag = { id, st: { m: shape, c: color, w: SIZES[size], p: [...a, ...a] } }; }
    else {
      drag = { id, st: { m: tool, c: color, w: tool === 'hl' ? SIZES[size] * 4 + 8 : SIZES[size], p: pt(e) } };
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
    if (drag.pan) { const s = scr(e); V = { x: drag.v.x + s[0] - drag.pan[0], y: drag.v.y + s[1] - drag.pan[1], z: V.z }; keepView(); apply(); return; }
    if (drag.erase) { eraseTo(p); return; }
    if (drag.move) { drag.dx = p[0] - drag.move[0]; drag.dy = p[1] - drag.move[1]; paint(); return; }
    if (drag.frame) { const f = drag.from; drag.frame = [Math.min(f[0], p[0]), Math.min(f[1], p[1]), Math.max(f[0], p[0]), Math.max(f[1], p[1])]; paint(); return; }
    if (SHAPES[drag.st.m]) {
      let [x, y] = p;
      const [x0, y0] = drag.st.p;
      if (e.shiftKey) {   // Shift: ровные углы через 15°, квадрат, круг
        if (drag.st.m === 'line' || drag.st.m === 'arrow') { const d = Math.hypot(x - x0, y - y0), a = Math.round(Math.atan2(y - y0, x - x0) / (Math.PI / 12)) * Math.PI / 12; x = x0 + d * Math.cos(a); y = y0 + d * Math.sin(a); }
        else { const d = Math.max(Math.abs(x - x0), Math.abs(y - y0)); x = x0 + Math.sign(x - x0) * d; y = y0 + Math.sign(y - y0) * d; }
      }
      drag.st = { ...drag.st, p: [x0, y0, 0.5, r1(x), r1(y), 0.5] };
    } else {
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [], q = drag.st.p;
      (evs.length ? evs : [e]).forEach(ev => {
        const a = pt(ev);
        if (Math.hypot(a[0] - q[q.length - 3], a[1] - q[q.length - 2]) * V.z >= 1) q.push(...a);
      });
    }
    paintLive();
  }
  function up(e) {
    touches.delete(e.pointerId);
    if (drag && drag.pinch) { if (!touches.size) drag = null; return; }
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    if (d.st) {
      const p = d.st.p;
      if (!SHAPES[d.st.m] || Math.hypot(p[3] - p[0], p[4] - p[1]) * V.z > 4) change([...ink(), d.st]);
    } else if (d.erase) {
      // одно движение ластика — одна отмена
      if (d.before !== ink()) { const k = S().key; (undo[k] = undo[k] || []).push(d.before); redo[k] = []; }
    } else if (d.move && (d.dx || d.dy)) {
      const next = new Set(), arr = ink().map(st => { if (!sel.has(st)) return st; const n = shifted(st, d.dx, d.dy); next.add(n); return n; });
      sel = next;
      change(arr);
    } else if (d.frame) ink().forEach(st => { const b = boxOf(st), f = d.frame; if (st.m !== 'er' && b[0] >= f[0] && b[1] >= f[1] && b[2] <= f[2] && b[3] <= f[3]) sel.add(st); });
    paint();
    ui();
  }
  // ластик убирает целиком каждую линию, которую задел
  function eraseTo(p) {
    const from = drag.erase, left = ink().filter(st => !hits(st, from, p, 8 / V.z));
    drag.erase = p;
    if (left.length !== ink().length) setInk(left);
  }
  function deleteSel() {
    if (!sel.size) return;
    const arr = ink().filter(st => !sel.has(st));
    sel.clear();
    change(arr);
  }

  // ---- ответ и решение ----
  function toggleAns() {
    const s = S(), el = root.querySelector('.cm-ans');
    if (!s.t) return;
    el.hidden = !el.hidden;
    if (!el.hidden) el.innerHTML = `Ответ: <b>${window.taskRender.answerHtml(s.t)}</b>`;
    ui();
  }
  function toggleSol() {
    const s = S(), box = root.querySelector('.cm-sol'), body = box.querySelector('.cm-sol-b');
    if (!s.t) return;
    box.hidden = !box.hidden;
    ui();
    if (box.hidden) return;
    body.innerHTML = '<p class="status">Загружаю…</p>';
    window.taskRender.loadSol([s.t]).then(() => {
      if (!L || S() !== s || box.hidden) return;
      const T = window.taskRender;
      body.innerHTML = (s.t.solution ? T.solutionHtml(s.t) : '<p>Решения в банке нет.</p>') +
        `<p class="cm-sol-a">Ответ: <b>${T.answerHtml(s.t)}</b></p>`;
    });
  }

  // ---- листы ----
  function go(i) {
    if (i < 0 || i >= slides.length || i === cur || drag) return;
    cur = i;
    render();
  }
  // «Теория» / «Задачи»: на тот лист этой части, где были в прошлый раз
  function goPart(part) {
    if (S().part === part) return;
    const i = slides.findIndex(s => s.key === lastIn[part]);
    go(i >= 0 ? i : slides.findIndex(s => s.part === part));
  }
  function addBlank() {
    if (drag) return;
    const s = S(), after = s.blank ? s.after : s.id;
    store.blank[after] = (store.blank[after] || 0) + 1;
    save();
    buildSlides();
    cur = slides.findIndex(x => x.key === `b:${after}:${store.blank[after]}`);
    render();
  }
  function removeBlank(b) {
    const s = S();
    if (!s.blank || (ink().length && !armed(b, 'Нажмите ещё раз, чтобы удалить лист вместе с записями.'))) return;
    const n = store.blank[s.after], k = i => `b:${s.after}:${i}`;
    // листы после удалённого сдвигаются на его место вместе с записями, видом и историей отмены
    [store.ink, views, undo, redo].forEach(o => {
      for (let i = s.i; i < n; i++) { if (o[k(i + 1)]) o[k(i)] = o[k(i + 1)]; else delete o[k(i)]; }
      delete o[k(n)];
    });
    store.blank[s.after] = n - 1;
    save();
    buildSlides();
    cur = Math.max(0, cur - 1);
    render();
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
  // Листы доски идут друг за другом, записи — поверх задачи. Карточка на доске свёрстана тем же шрифтом и той же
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
  // блок листа: {img, h — карточка (если есть), box — что показать в координатах доски, strokes}
  async function slideBlock(s, css, holder) {
    const strokes = (store.ink[s.key] || []).filter(st => st.p.length), boxesOf = strokes.filter(st => st.m !== 'er').map(boxOf);
    if (s.blank) return { strokes, box: union(boxesOf) };
    const el = document.createElement('div');
    el.className = 'cm-card cm-page cond';
    holder.replaceChildren(el);
    await fillCard(el, s);
    const c = await shot(el, css);
    return { ...c, strokes, box: union([[CROP[0], CROP[1], CROP[2], c.h - 16], ...boxesOf]) };
  }
  async function answersBlock(css, holder) {
    const el = document.createElement('div');
    el.className = 'cm-card cm-page cm-answers cond';
    el.innerHTML = `<h2>Ответы</h2><table><tbody>${tasks.map((t, i) =>
      `<tr><td><b>${i + 1}</b></td><td>${window.taskRender.answerHtml(t)}</td><td class="cm-id">${esc(t.id)}</td></tr>`).join('')}</tbody></table>`;
    holder.replaceChildren(el);
    const c = await shot(el, css);
    return { ...c, strokes: [], box: [CROP[0], CROP[1], CROP[2], c.h - 16], newPage: true };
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
    return {
      async add(b) {
        const [x1, y1, x2, y2] = b.box, fw = Math.min(PT, (PW - 2 * MX) / (x2 - x1));
        const full = PH - MB - TOP;
        if (used && (b.newPage || y + Math.min((y2 - y1) * fw, full) > PH - MB)) { await flush(); start(); }
        const f = Math.min(fw, (PH - MB - y) / (y2 - y1)), tx = MX - x1 * f, ty = y - y1 * f;
        if (b.img) {
          const sy = CROP[1], sh = b.h - sy;
          g.drawImage(b.img, 0, sy * b.img.height / b.h, b.img.width, sh * b.img.height / b.h, tx, ty + sy * f, W * f, sh * f);
        }
        const over = document.createElement('canvas'), o = over.getContext('2d');
        over.width = page.width; over.height = page.height;
        o.setTransform(K * f, 0, 0, K * f, K * tx, K * ty);
        b.strokes.forEach(st => drawStroke(o, st));
        g.drawImage(over, 0, 0, PW, PH);
        y += (y2 - y1) * f + 17;
        used = true;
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
    pdfBusy = true;
    // задачи берём все, разделы теории и чистые листы — только с записями
    const lesson = L, list = slides.filter(s => s.t || (store.ink[s.key] || []).some(st => st.m !== 'er'));
    const holder = document.createElement('div');
    holder.className = 'cm-holder';
    root.appendChild(holder);
    try {
      flash('Готовлю PDF…', true);
      await Promise.all(['', 'italic ', '700 '].map(f => document.fonts.load(f + '10px "CMU Serif"', 'Ая1')));
      const css = await cssText(), out = pdfPages(lesson.exam || 'ЕГЭ', `Урок ${lesson.topic}. ${lesson.title}`);
      for (const [i, s] of list.entries()) {
        if (L !== lesson) return;
        flash(`Готовлю PDF: ${i + 1} из ${list.length}…`, true);
        await out.add(await slideBlock(s, css, holder));
      }
      if (tasks.length) await out.add(await answersBlock(css, holder));
      const pages = await out.end();
      const a = document.createElement('a'), d = new Date(), z = n => String(n).padStart(2, '0');
      a.href = URL.createObjectURL(makePdf(pages));
      a.download = `Урок ${lesson.topic} ${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}.pdf`;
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
    const s = S(), k = s.key, on = (q, f) => root.querySelectorAll(q).forEach(b => b.setAttribute('aria-pressed', String(!!f(b.dataset)))), c = n => root.querySelectorAll(`[data-c=${n}]`);
    on('[data-tool]', d => d.tool === tool);
    on('[data-shape]', d => d.shape === shape);
    on('[data-color]', d => d.color === color);
    on('[data-size]', d => +d.size === size);
    on('[data-part]', d => d.part === s.part);
    root.querySelector('.cm-parts').hidden = !theory.length || !tasks.length;
    root.querySelector('.cm-opt').hidden = !['pen', 'hl', 'shape'].includes(tool);
    root.querySelector('.cm-o-sh').hidden = tool !== 'shape';
    c('undo')[0].disabled = !(undo[k] || []).length;
    c('redo')[0].disabled = !(redo[k] || []).length;
    c('clear')[0].disabled = !ink().length;
    c('prev')[0].disabled = cur === 0;
    c('next')[0].disabled = cur === slides.length - 1;
    c('unblank')[0].hidden = !s.blank;
    const sol = !root.querySelector('.cm-sol').hidden, right = root.querySelector('.cm-right');
    right.querySelector('[data-c=ans]').disabled = right.querySelector('[data-c=sol]').disabled = !s.t;
    right.querySelector('[data-c=sol]').setAttribute('aria-pressed', String(sol));
    right.querySelector('[data-c=ans]').setAttribute('aria-pressed', String(!root.querySelector('.cm-ans').hidden));
    root.classList.toggle('with-sol', sol);
  }
  function setTool(t) { if (drag) return; tool = t; if (t !== 'sel') sel.clear(); curKind = ''; paint(); ui(); }
  function setColor(c) { color = c; if (!['pen', 'hl', 'shape'].includes(tool)) setTool('pen'); else ui(); }
  function fullscreen() {
    const tg = window.Telegram && window.Telegram.WebApp;
    if (tg && tg.initData && tg.requestFullscreen) { tg.isFullscreen ? tg.exitFullscreen() : tg.requestFullscreen(); return; }
    if (document.fullscreenElement) document.exitFullscreen();
    else if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
  }
  const zoomBy = k => zoomAt(vw / 2, vh / 2, k);

  function onClick(e) {
    const b = e.target.closest('button');
    if (!b || !root.contains(b)) return;
    b.blur();   // иначе пробел («Рука») нажимал бы последнюю кнопку
    const d = b.dataset;
    if (d.tool) setTool(d.tool);
    else if (d.part) goPart(d.part);
    else if (d.shape) { shape = d.shape; ui(); }
    else if (d.color) setColor(d.color);
    else if (d.size) { size = +d.size; ui(); }
    else ({
      close, prev: () => go(cur - 1), next: () => go(cur + 1), ans: toggleAns, sol: toggleSol, blank: addBlank, unblank: () => removeBlank(b),
      undo: () => step(undo, redo), redo: () => step(redo, undo), full: fullscreen, pdf, ref, fit, zin: () => zoomBy(1.2), zout: () => zoomBy(1 / 1.2),
      clear: () => { if (armed(b, 'Нажмите ещё раз, чтобы стереть всё на листе. Вернуть можно через Ctrl+Z.')) { sel.clear(); change([]); } },
    }[d.c] || (() => {}))();
  }
  function onKey(e) {
    if (!L || root.hidden || (window.refSheet && window.refSheet.isOpen())) return;
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    const k = e.key, ctrl = e.ctrlKey || e.metaKey;
    if (drag) { if (k === 'Escape') { cancelDrag(); paint(); } return; }
    if (ctrl && e.code === 'KeyZ') { e.preventDefault(); e.shiftKey ? step(redo, undo) : step(undo, redo); return; }
    if (ctrl && e.code === 'KeyY') { e.preventDefault(); step(redo, undo); return; }
    if (ctrl || e.altKey) return;
    if (e.code === 'Space') { e.preventDefault(); space = true; return; }
    const map = {
      ArrowRight: () => go(cur + 1), ArrowLeft: () => go(cur - 1), PageDown: () => go(cur + 1), PageUp: () => go(cur - 1),
      Escape: () => { if (sel.size) { sel.clear(); paint(); } else if (!document.fullscreenElement) close(); },
      Delete: deleteSel, Backspace: deleteSel,
      '+': () => zoomBy(1.2), '=': () => zoomBy(1.2), '-': () => zoomBy(1 / 1.2), 0: fit,
    };
    // буквы — по коду клавиши, чтобы работали и в русской раскладке
    const codes = { KeyV: () => setTool('sel'), KeyH: () => setTool('hand'), KeyP: () => setTool('pen'), KeyM: () => setTool('hl'), KeyL: () => setTool('shape'), KeyE: () => setTool('er'),
      KeyA: toggleAns, KeyS: toggleSol, KeyF: fullscreen, KeyN: addBlank, KeyR: ref };
    const f = map[k] || codes[e.code] || (/^[1-5]$/.test(k) ? () => setColor(COLORS[+k - 1]) : null);
    if (f) { e.preventDefault(); f(); }
  }

  // справочные данные экзамена урока (web/ref.js) — окном поверх доски, в том числе на весь экран
  function ref() { if (window.refSheet) window.refSheet.open(/^oge-/.test(L.id) ? 'ОГЭ' : 'ЕГЭ', root); }

  // ---- открыть / закрыть ----
  // sections — разделы конспекта [{title, html}]
  function open(lesson, list, sections) {
    if (!list.length && !(sections || []).length) return;
    if (L) saveNow();
    L = lesson;
    tasks = list;
    theory = sections || [];
    lastIn = {};
    views = {}; undo = {}; redo = {};
    loadStore();
    buildSlides();
    cur = 0;
    if (!root) build();
    root.hidden = false;
    document.documentElement.classList.add('cm-open');
    render();
    // учитель открыл режим в браузере (не в Телеграме) — кнопка «Режим занятия» будет видна в его уроках
    try { localStorage.setItem('cmTeacher', '1'); } catch (e) { /* без хранилища — только по ссылке */ }
  }
  function close() {
    if (!root || root.hidden) return;
    if (saveTimer) saveNow();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    root.hidden = true;
    cursor.hidden = true;
    drag = null;
    touches.clear();
    document.documentElement.classList.remove('cm-open');
    const id = L.id;
    L = null;
    if (/^#class=/.test(location.hash)) location.hash = '#lesson=' + id;
  }

  window.classMode = { open, close, isOpen: () => !!(root && !root.hidden) };
})();

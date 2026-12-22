// Режим занятия: учитель ведёт урок без презентации. Задачи занятия (поле class урока, задачи банка,
// не из ДЗ) по одной на весь экран, листание стрелками, ответ и решение по кнопке, поверх задачи — доска.
// Доска рассчитана на графический планшет: нажим пера меняет толщину, обратный конец пера и правая
// кнопка (кнопка на пере) стирают. Записи хранятся в этом браузере (localStorage, ключ cm:<урок>).
// Лист задачи всегда одной ширины (W логических пикселей) и только масштабируется под экран, поэтому
// записи не съезжают относительно текста ни при другом размере окна, ни в PDF.
// Открывается адресом #class=<урок> (lesson.js) — window.classMode.open(L, tasks).
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const W = 1100;               // ширина листа в логических пикселях
  const GROW = 700;             // на сколько удлиняется лист, когда пишут у нижнего края
  const COLORS = ['#1B1F3B', '#0066FF', '#E53935', '#1E8E3E', '#FF6B35'];
  const SIZES = [2, 4, 8];
  const ERASER = 26;
  const TOOLS = { pen: 'Перо (P)', hl: 'Маркер (M)', er: 'Ластик (E)', hand: 'Рука: без рисования (H)' };

  let L = null, tasks = [], slides = [], cur = 0, store = null;
  let tool = 'pen', color = COLORS[0], size = 1, zoom = 1;
  let root, scroller, stage, page, cv, live, ctx, lctx, sc = 1, H = 0;
  const undo = {}, redo = {};

  // ---- хранилище: вставленные чистые листы, записи по листам, высота листов ----
  const key = () => 'cm:' + L.id;
  function loadStore() {
    try { store = JSON.parse(localStorage.getItem(key())) || {}; } catch (e) { store = {}; }
    store.blank = store.blank || {};     // id задачи (или '' — в начало) → число чистых листов после неё
    store.ink = store.ink || {};         // ключ листа → [штрих]
    store.h = store.h || {};             // ключ листа → высота листа
  }
  let saveTimer;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      Object.keys(store.ink).forEach(k => { if (!store.ink[k].length) delete store.ink[k]; });
      try { localStorage.setItem(key(), JSON.stringify(store)); }
      catch (e) { flash('Не хватает места в браузере: записи этого листа не сохранились. Сохраните PDF и очистите старые листы.'); }
    }, 300);
  }

  function buildSlides() {
    slides = [];
    const blanks = after => { for (let i = 1; i <= (store.blank[after] || 0); i++) slides.push({ key: `b:${after}:${i}`, blank: true, after }); };
    blanks('');
    tasks.forEach(t => { slides.push({ key: 't:' + t.id, t }); blanks(t.id); });
  }
  const S = () => slides[cur];
  const ink = () => (store.ink[S().key] = store.ink[S().key] || []);

  // ---- разметка ----
  function build() {
    root = document.createElement('div');
    root.id = 'cm';
    root.className = 'cm';
    root.innerHTML = `
      <div class="cm-bar">
        <button class="cm-b" type="button" data-c="close" title="Закрыть (Esc)">✕</button>
        <span class="cm-grp">
          <button class="cm-b" type="button" data-c="prev" title="Предыдущий лист (←)">←</button>
          <span class="cm-cnt"></span>
          <button class="cm-b" type="button" data-c="next" title="Следующий лист (→)">→</button>
        </span>
        <span class="cm-grp">
          <button class="cm-b cm-t" type="button" data-c="ans" title="Ответ (A)">Ответ</button>
          <button class="cm-b cm-t" type="button" data-c="sol" title="Решение (S)">Решение</button>
        </span>
        <span class="cm-grp">${Object.entries(TOOLS).map(([k, v]) =>
          `<button class="cm-b" type="button" data-tool="${k}" title="${v}">${{ pen: '✎', hl: '▌', er: '⌫', hand: '✋' }[k]}</button>`).join('')}</span>
        <span class="cm-grp">${COLORS.map((c, i) =>
          `<button class="cm-b cm-col" type="button" data-color="${c}" title="Цвет (${i + 1})" style="--c:${c}"></button>`).join('')}</span>
        <span class="cm-grp">${SIZES.map((s, i) =>
          `<button class="cm-b cm-sz" type="button" data-size="${i}" title="Толщина"><i style="width:${s + 3}px;height:${s + 3}px"></i></button>`).join('')}</span>
        <span class="cm-grp">
          <button class="cm-b" type="button" data-c="undo" title="Отменить (Ctrl+Z)">↶</button>
          <button class="cm-b" type="button" data-c="redo" title="Вернуть (Ctrl+Y)">↷</button>
          <button class="cm-b" type="button" data-c="clear" title="Стереть всё на листе (Delete)">🗑</button>
        </span>
        <span class="cm-grp">
          <button class="cm-b cm-t" type="button" data-c="blank" title="Чистый лист после этого (N)">+ Лист</button>
          <button class="cm-b cm-t" type="button" data-c="more" title="Удлинить лист">+ Место</button>
        </span>
        <span class="cm-grp">
          <button class="cm-b" type="button" data-c="zout" title="Мельче (−)">A−</button>
          <button class="cm-b" type="button" data-c="zin" title="Крупнее (+)">A+</button>
          <button class="cm-b" type="button" data-c="full" title="Во весь экран (F)">⛶</button>
          <button class="cm-b cm-t" type="button" data-c="pdf" title="Сохранить занятие в PDF: все листы с записями">PDF</button>
        </span>
        <span class="cm-ans" hidden></span>
      </div>
      <div class="cm-body"><div class="cm-scroll"><div class="cm-wrap"><div class="cm-stage"><div class="cm-page cond"></div></div>
        <canvas class="cm-cv"></canvas><canvas class="cm-live"></canvas></div></div>
      <aside class="cm-sol" hidden><div class="cm-sol-h"><b>Решение</b><button class="cm-b" type="button" data-c="sol">✕</button></div><div class="cm-sol-b cond"></div></aside></div>
      <div class="cm-flash" hidden></div>`;
    document.body.appendChild(root);
    scroller = root.querySelector('.cm-scroll');
    stage = root.querySelector('.cm-stage');
    page = root.querySelector('.cm-page');
    cv = root.querySelector('.cm-cv');
    live = root.querySelector('.cm-live');
    ctx = cv.getContext('2d');
    lctx = live.getContext('2d');
    root.addEventListener('click', onClick);
    cv.addEventListener('pointerdown', down);
    cv.addEventListener('pointermove', move);
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    cv.addEventListener('contextmenu', e => e.preventDefault());
    window.addEventListener('resize', () => { if (L) layout(); });
    document.addEventListener('keydown', onKey);
  }

  let flashTimer;
  function flash(text) {
    const el = root.querySelector('.cm-flash');
    el.textContent = text;
    el.hidden = false;
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => { el.hidden = true; }, 4000);
  }

  // ---- лист ----
  function pageHtml(s, i) {
    if (s.blank) return '';
    const t = s.t, c = window.taskRender.conditionHtml(t);
    const n = tasks.indexOf(t) + 1;
    return `<div class="cm-meta">${n}.${t.kim ? ` <span>КИМ ${esc(t.kim)}</span>` : ''}</div>${c.html}` +
      (c.rest.length ? `<div class="figs">${c.rest.map(src => `<img src="${src}" alt="Рисунок к задаче">`).join('')}</div>` : '');
  }

  function render() {
    const s = S();
    root.title = `Урок ${L.topic}. ${L.title}`;
    root.querySelector('.cm-cnt').textContent = s.blank ? `чистый лист · ${cur + 1} из ${slides.length}` : `${cur + 1} из ${slides.length}`;
    root.querySelector('[data-c=prev]').disabled = cur === 0;
    root.querySelector('[data-c=next]').disabled = cur === slides.length - 1;
    root.querySelectorAll('.cm-bar [data-c=ans], .cm-bar [data-c=sol]').forEach(b => { b.disabled = !!s.blank; });
    root.querySelector('.cm-ans').hidden = true;
    root.querySelector('.cm-sol').hidden = true;
    page.innerHTML = pageHtml(s, cur);
    // рисунки задачи на листе крупнее, чем в карточке банка (лист потом ещё масштабируется под экран)
    const imgs = [...page.querySelectorAll('img')];
    imgs.forEach(img => {
      const fit = () => { if (img.naturalWidth) img.style.width = Math.min(img.naturalWidth * 1.35, W - 40) + 'px'; };
      if (img.complete) fit(); else img.addEventListener('load', () => { fit(); layout(); }, { once: true });
    });
    scroller.scrollTop = 0;
    layout();
  }

  // размер листа и холстов под экран; записи перерисовываются целиком
  function layout() {
    const avail = scroller.clientWidth - 24;
    sc = Math.max(0.3, Math.min(avail / W, 2.6) * zoom);
    const view = scroller.clientHeight / sc;
    const content = page.offsetHeight + 120;
    const inkBottom = ink().reduce((m, st) => { for (let i = 1; i < st.p.length; i += 3) m = Math.max(m, st.p[i]); return m; }, 0);
    H = Math.max(store.h[S().key] || 0, content, view, inkBottom + 200);
    stage.style.transform = `scale(${sc})`;
    stage.style.height = H + 'px';
    const wrap = root.querySelector('.cm-wrap');
    wrap.style.width = W * sc + 'px';
    wrap.style.height = H * sc + 'px';
    const dpr = window.devicePixelRatio || 1;
    [cv, live].forEach(c => {
      c.width = Math.round(W * sc * dpr);
      c.height = Math.round(H * sc * dpr);
      c.style.width = W * sc + 'px';
      c.style.height = H * sc + 'px';
      c.getContext('2d').setTransform(sc * dpr, 0, 0, sc * dpr, 0, 0);
    });
    redraw();
    tools();
  }

  // лист стал уже или шире (панель решения): масштаб меняется, место на листе — то же
  function relayout() {
    const f = scroller.scrollTop / Math.max(1, scroller.scrollHeight);
    layout();
    scroller.scrollTop = f * scroller.scrollHeight;
  }

  function grow(by) {
    store.h[S().key] = H + by;
    save();
    const top = scroller.scrollTop;
    layout();
    scroller.scrollTop = top;
  }

  // ---- штрихи: {m: 'pen'|'hl'|'er', c: цвет, w: толщина, p: [x, y, нажим, …]} в координатах листа ----
  const widthAt = (st, pr) => st.m === 'pen' ? st.w * (0.35 + 1.3 * pr) : st.w;
  function drawStroke(g, st) {
    const p = st.p;
    if (!p.length) return;
    g.save();
    g.lineCap = g.lineJoin = 'round';
    if (st.m === 'er') { g.globalCompositeOperation = 'destination-out'; g.strokeStyle = '#000'; }
    else { g.strokeStyle = st.c; if (st.m === 'hl') g.globalAlpha = 0.33; }
    if (p.length === 3) {   // точка
      g.beginPath();
      g.fillStyle = st.m === 'er' ? '#000' : st.c;
      g.arc(p[0], p[1], widthAt(st, p[2]) / 2, 0, Math.PI * 2);
      g.fill();
    } else if (st.m === 'pen') {
      // у пера толщина меняется с нажимом: отрезки по средним точкам (сглаживание кривыми)
      let mx = p[0], my = p[1];
      for (let i = 3; i < p.length; i += 3) {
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
      g.lineTo(p[p.length - 3], p[p.length - 2]);
      g.stroke();
    } else {
      // маркер и ластик постоянной толщины — одним путём, чтобы полупрозрачный маркер не темнел на стыках
      g.lineWidth = st.w;
      g.beginPath();
      g.moveTo(p[0], p[1]);
      for (let i = 3; i < p.length; i += 3) {
        const nx = (p[i - 3] + p[i]) / 2, ny = (p[i - 2] + p[i + 1]) / 2;
        g.quadraticCurveTo(p[i - 3], p[i - 2], nx, ny);
      }
      g.lineTo(p[p.length - 3], p[p.length - 2]);
      g.stroke();
    }
    g.restore();
  }
  function clearCanvas(c) {
    const g = c.getContext('2d');
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.restore();
  }
  function redraw() {
    clearCanvas(cv);
    ink().forEach(st => drawStroke(ctx, st));
  }

  // ---- рисование ----
  let stroke = null, pid = null;
  function pt(e) {
    const r = cv.getBoundingClientRect();
    // у пера без нажима (драйвер без Windows Ink) pressure бывает 0 при касании — считаем средним
    const pr = e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.5;
    return [Math.round((e.clientX - r.left) / sc * 10) / 10, Math.round((e.clientY - r.top) / sc * 10) / 10, Math.round(pr * 100) / 100];
  }
  function down(e) {
    if (tool === 'hand' || stroke) return;
    if (e.pointerType === 'mouse' && e.button !== 0 && e.button !== 2) return;
    // обратный конец пера (buttons & 32) и правая кнопка / кнопка на пере — ластик
    const erase = tool === 'er' || (e.buttons & 32) || e.button === 5 || e.button === 2;
    e.preventDefault();
    try { cv.setPointerCapture(e.pointerId); } catch (err) { /* синтетическое событие */ }
    pid = e.pointerId;
    stroke = erase ? { m: 'er', w: ERASER, p: [] } : { m: tool, c: color, w: tool === 'hl' ? SIZES[size] * 4 + 8 : SIZES[size], p: [] };
    add(e);
  }
  function add(e) {
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
    (evs.length ? evs : [e]).forEach(ev => stroke.p.push(...pt(ev)));
    if (stroke.m === 'er') {
      // ластик сразу стирает на основном холсте (последние точки)
      drawStroke(ctx, { ...stroke, p: stroke.p.slice(-9) });
    } else {
      clearCanvas(live);
      drawStroke(lctx, stroke);
    }
    const y = stroke.p[stroke.p.length - 2];
    if (y > H - 150) grow(GROW);
  }
  function move(e) {
    if (!stroke || e.pointerId !== pid) return;
    e.preventDefault();
    add(e);
  }
  function up(e) {
    if (!stroke || e.pointerId !== pid) return;
    clearCanvas(live);
    commit({ add: stroke });
    stroke = null; pid = null;
  }

  // действие на листе: {add: штрих} или {clear: [прежние штрихи]}; отмена и возврат — по листу
  function commit(a) {
    const k = S().key;
    if (a.add) ink().push(a.add);
    if (a.clear) store.ink[k] = [];
    (undo[k] = undo[k] || []).push(a);
    redo[k] = [];
    if (!store.ink[k].length) delete store.ink[k];
    save();
    redraw();
  }
  function doUndo() {
    const k = S().key, a = (undo[k] || []).pop();
    if (!a) return;
    if (a.add) ink().pop();
    if (a.clear) store.ink[k] = a.clear.slice();
    (redo[k] = redo[k] || []).push(a);
    save(); redraw();
  }
  function doRedo() {
    const k = S().key, a = (redo[k] || []).pop();
    if (!a) return;
    if (a.add) ink().push(a.add);
    if (a.clear) store.ink[k] = [];
    (undo[k] = undo[k] || []).push(a);
    save(); redraw();
  }

  // ---- ответ и решение ----
  function toggleAns() {
    const s = S(), el = root.querySelector('.cm-ans');
    if (s.blank) return;
    el.hidden = !el.hidden;
    if (!el.hidden) el.innerHTML = `Ответ: <b>${window.taskRender.answerHtml(s.t)}</b>`;
  }
  function toggleSol() {
    const s = S(), box = root.querySelector('.cm-sol'), body = box.querySelector('.cm-sol-b');
    if (s.blank) return;
    box.hidden = !box.hidden;
    relayout();
    if (box.hidden) return;
    body.innerHTML = '<p class="status">Загружаю…</p>';
    window.taskRender.loadSol([s.t]).then(() => {
      if (S() !== s || box.hidden) return;
      const T = window.taskRender;
      body.innerHTML = (s.t.solution ? T.solutionHtml(s.t) : '<p>Решения в банке нет.</p>') +
        `<p class="cm-sol-a">Ответ: <b>${T.answerHtml(s.t)}</b></p>`;
    });
  }

  // ---- листы ----
  function go(i) {
    if (i < 0 || i >= slides.length || i === cur) return;
    cur = i;
    render();
  }
  function addBlank() {
    const s = S(), after = s.blank ? s.after : s.t.id;
    store.blank[after] = (store.blank[after] || 0) + 1;
    save();
    buildSlides();
    cur = slides.findIndex(x => x.key === `b:${after}:${store.blank[after]}`);
    render();
  }

  // ---- PDF: все листы (задачи и чистые листы с записями) с записями поверх, через печать браузера ----
  function pdf() {
    const old = $('cm-print');
    if (old) old.remove();
    const box = document.createElement('div');
    box.id = 'cm-print';
    document.body.appendChild(box);
    const list = slides.filter(s => !s.blank || (store.ink[s.key] || []).length);
    box.innerHTML = list.map((s, i) => `<section class="cm-pp"><div class="cm-page cond">${pageHtml(s, i)}</div></section>`).join('');
    const secs = [...box.querySelectorAll('.cm-pp')];
    const imgs = [...box.querySelectorAll('img')];
    Promise.all(imgs.map(img => img.complete ? null : new Promise(ok => { img.onload = img.onerror = ok; }))).then(() => {
      imgs.forEach(img => { if (img.naturalWidth) img.style.width = Math.min(img.naturalWidth * 1.35, W - 40) + 'px'; });
      secs.forEach((sec, i) => {
        const strokes = store.ink[list[i].key] || [];
        const pg = sec.querySelector('.cm-page');
        let bottom = pg.offsetHeight + 40;
        strokes.forEach(st => { for (let j = 1; j < st.p.length; j += 3) bottom = Math.max(bottom, st.p[j] + 20); });
        sec.style.height = bottom + 'px';
        if (!strokes.length) return;
        const c = document.createElement('canvas'), k = 2;
        c.width = W * k; c.height = Math.ceil(bottom * k);
        const g = c.getContext('2d');
        g.setTransform(k, 0, 0, k, 0, 0);
        strokes.forEach(st => drawStroke(g, st));
        const img = document.createElement('img');
        img.className = 'cm-pink';
        img.src = c.toDataURL('image/png');
        sec.appendChild(img);
      });
      // лист альбомный: лист занятия шире, чем высок экран
      const pageStyle = document.createElement('style');
      pageStyle.textContent = '@page { size: A4 landscape; margin: 10mm; }';
      document.head.appendChild(pageStyle);
      document.documentElement.classList.add('cm-printing');
      const done = () => { document.documentElement.classList.remove('cm-printing'); box.remove(); pageStyle.remove(); window.removeEventListener('afterprint', done); };
      window.addEventListener('afterprint', done);
      setTimeout(() => window.print(), 50);
    });
  }

  // ---- кнопки и клавиши ----
  function tools() {
    root.querySelectorAll('[data-tool]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tool === tool)));
    root.querySelectorAll('[data-color]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.color === color)));
    root.querySelectorAll('[data-size]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.size === size)));
    cv.classList.toggle('hand', tool === 'hand');
    cv.classList.toggle('erase', tool === 'er');
  }
  function setTool(t) { tool = t; tools(); }
  function fullscreen() {
    const tg = window.Telegram && window.Telegram.WebApp;
    if (tg && tg.initData && tg.requestFullscreen) { tg.isFullscreen ? tg.exitFullscreen() : tg.requestFullscreen(); return; }
    if (document.fullscreenElement) document.exitFullscreen();
    else if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
  }
  function setZoom(d) { zoom = Math.max(0.5, Math.min(1.6, Math.round((zoom + d) * 10) / 10)); layout(); }

  let clearArmed = 0;
  function onClick(e) {
    const b = e.target.closest('button');
    if (!b || !root.contains(b)) return;
    if (b.dataset.tool) { setTool(b.dataset.tool); return; }
    if (b.dataset.color) { color = b.dataset.color; if (tool !== 'pen' && tool !== 'hl') tool = 'pen'; tools(); return; }
    if (b.dataset.size) { size = +b.dataset.size; tools(); return; }
    const c = b.dataset.c;
    if (c === 'close') close();
    else if (c === 'prev') go(cur - 1);
    else if (c === 'next') go(cur + 1);
    else if (c === 'ans') toggleAns();
    else if (c === 'sol') toggleSol();
    else if (c === 'undo') doUndo();
    else if (c === 'redo') doRedo();
    else if (c === 'clear') clearSlide(b);
    else if (c === 'blank') addBlank();
    else if (c === 'more') grow(GROW);
    else if (c === 'zin') setZoom(0.1);
    else if (c === 'zout') setZoom(-0.1);
    else if (c === 'full') fullscreen();
    else if (c === 'pdf') pdf();
  }
  // стереть лист: второе нажатие подтверждает (окна подтверждения не используем); отменяется ↶
  function clearSlide(b) {
    if (!ink().length) return;
    if (b && Date.now() - clearArmed > 2500) {
      clearArmed = Date.now();
      b.classList.add('armed');
      flash('Нажмите 🗑 ещё раз, чтобы стереть всё на листе (вернуть можно кнопкой ↶).');
      setTimeout(() => b.classList.remove('armed'), 2500);
      return;
    }
    clearArmed = 0;
    root.querySelector('[data-c=clear]').classList.remove('armed');
    commit({ clear: ink().slice() });
  }
  function onKey(e) {
    if (!L || root.hidden) return;
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    const k = e.key, ctrl = e.ctrlKey || e.metaKey;
    if (ctrl && (k === 'z' || k === 'я')) { e.preventDefault(); e.shiftKey ? doRedo() : doUndo(); return; }
    if (ctrl && (k === 'y' || k === 'н')) { e.preventDefault(); doRedo(); return; }
    if (ctrl || e.altKey) return;
    const map = {
      ArrowRight: () => go(cur + 1), ArrowLeft: () => go(cur - 1), PageDown: () => go(cur + 1), PageUp: () => go(cur - 1),
      Escape: () => { if (!document.fullscreenElement) close(); },
      Delete: () => clearSlide(null), Backspace: () => clearSlide(null),
      '+': () => setZoom(0.1), '=': () => setZoom(0.1), '-': () => setZoom(-0.1),
    };
    // буквы — по коду клавиши, чтобы работали и в русской раскладке
    const codes = { KeyP: () => setTool('pen'), KeyM: () => setTool('hl'), KeyE: () => setTool('er'), KeyH: () => setTool('hand'),
      KeyA: toggleAns, KeyS: toggleSol, KeyF: fullscreen, KeyN: addBlank };
    const f = map[k] || codes[e.code] || (/^[1-5]$/.test(k) ? () => { color = COLORS[+k - 1]; if (tool !== 'hl') tool = 'pen'; tools(); } : null);
    if (f) { e.preventDefault(); f(); }
  }

  // ---- открыть / закрыть ----
  function open(lesson, list) {
    L = lesson;
    tasks = list;
    if (!root) build();
    loadStore();
    buildSlides();
    cur = 0;
    root.hidden = false;
    document.documentElement.classList.add('cm-open');
    render();
    // учитель открыл режим в браузере (не в Телеграме) — кнопка «Режим занятия» будет видна в его уроках
    try { localStorage.setItem('cmTeacher', '1'); } catch (e) { /* без хранилища — только по ссылке */ }
  }
  function close() {
    if (!root || root.hidden) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    root.hidden = true;
    document.documentElement.classList.remove('cm-open');
    const id = L.id;
    L = null;
    if (/^#class=/.test(location.hash)) location.hash = '#lesson=' + id;
  }

  window.classMode = { open, close, isOpen: () => !!(root && !root.hidden) };
})();

// Банк задач: загрузка out/bank.json, фильтры, поиск, показ задач.
// Состояние фильтров хранится в адресе (#topic=3.1.1&kim=11), ссылку можно отправить ученику.
(function () {
  'use strict';

  const { hasHint, solutionHtml, conditionHtml, answerHtml, isRight, pick, fav, KIM_POINTS, testScore, OGE_POINTS, ogeMark, pointsOf, isPart2, examTrend, examRows, loadVariants, variantNo } = window.taskRender;

  // Экзамен, к которому готовится ученик (переключатель «ЕГЭ / ОГЭ» в шапке, решение владельца 05.11.2026):
  // банк, номера КИМ, темы и прогресс показываются только по нему. Выбор помнит браузер; ссылка с #exam=ОГЭ его ставит.
  const EXAMS = ['ЕГЭ', 'ОГЭ'];
  const EXAM = (() => {
    const h = new URLSearchParams(location.hash.slice(1)).get('exam');
    let v = null;
    try { v = localStorage.getItem('examKind'); } catch (e) { /* без хранилища — ЕГЭ */ }
    if (EXAMS.includes(h)) { v = h; try { localStorage.setItem('examKind', h); } catch (e) { /* ничего */ } }
    return EXAMS.includes(v) ? v : 'ЕГЭ';
  })();
  const OGE = EXAM === 'ОГЭ';
  window.EXAM = EXAM;
  // открыть приложение заново по другому экзамену (переключатель, ДЗ другого экзамена)
  window.switchExam = ex => {
    try { localStorage.setItem('examKind', ex); } catch (e) { /* без хранилища — по адресу */ }
    history.replaceState(null, '', location.pathname + location.search + (ex === 'ОГЭ' ? '#exam=ОГЭ' : ''));
    location.reload();
  };
  const inExam = (t, ex) => t.exam === ex || t.exam === 'оба';

  const PAGE = 20;
  const FILTERS = [
    { key: 'section', el: 'f-section', all: 'Все разделы' },
    { key: 'topic', el: 'f-topic', all: 'Все темы' },
    { key: 'kim', el: 'f-kim', all: 'Все номера' },
    { key: 'level', el: 'f-level', all: 'Любой' },
    { key: 'type', el: 'f-type', all: 'Любой' },
  ];
  const SECTION_ORDER = ['Понятийный аппарат', 'Механика', 'МКТ и термодинамика', 'Тепловые явления', 'Электродинамика', 'Электромагнитные явления', 'Оптика', 'Оптика и ядерная физика', 'Квантовая физика'];
  const LEVEL_NAME = { 'Б': 'базовый', 'П': 'повышенный', 'В': 'высокий' };

  const $ = id => document.getElementById(id);
  let bank = [], all = [], topics = {}, topicsBy = { 'ЕГЭ': {}, 'ОГЭ': {} }, found = [], shown = 0, byId = {};
  // название темы по экзамену задачи: коды тем ЕГЭ и ОГЭ совпадают (1.1.1), а темы разные
  const topicName = t => (topicsBy[t.exam === 'ОГЭ' ? 'ОГЭ' : 'ЕГЭ'] || {})[t.topic] || '';
  // view — показ одного ДЗ ({title, ids}) или избранного ({fav: true, ids}) вместо фильтров банка; любой фильтр его снимает
  let view = null;

  // ---- вкладки «Задачи» / «Уроки» / «Прогресс» (только в Телеграме) / «Кабинет учителя» (только у учителя, её открывает teacher.js) ----
  let tab = 'bank';
  function setTab(t) {
    if (t === tab) return;
    tab = t;
    document.querySelectorAll('#tabs [data-tab]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tab === t)));
    $('bank-area').hidden = t !== 'bank';
    $('lessons-area').hidden = t !== 'lessons';
    $('progress-area').hidden = t !== 'progress';
    $('teacher').hidden = t !== 'teacher';
    document.documentElement.classList.toggle('teacher-mode', t === 'teacher');
    if (t === 'bank' && bank.length) writeHash(state());
    document.dispatchEvent(new CustomEvent('tab', { detail: t }));
  }
  window.setTab = setTab;

  // «Написать автору» внизу страницы: в Телеграме открываем личные сообщения канала внутри Телеграма
  document.getElementById('feedback').addEventListener('click', e => {
    const t = window.Telegram && window.Telegram.WebApp;
    if (t && t.initData && t.openTelegramLink) { e.preventDefault(); t.openTelegramLink(e.currentTarget.href); }
  });
  $('tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) setTab(b.dataset.tab); });

  const codeKey = c => String(c).split('.').map(n => n.padStart(3, '0')).join('.');
  const norm = s => (s || '').toLowerCase().replace(/ё/g, 'е');

  function readHash() {
    const p = new URLSearchParams(location.hash.slice(1));
    const st = { q: p.get('q') || '' };
    FILTERS.forEach(f => { st[f.key] = p.get(f.key) || ''; });
    return st;
  }

  function writeHash(st) {
    // адрес вкладки «Уроки» (#lessons, #lesson=<тема>) ведёт lesson.js
    if (tab !== 'bank' || (view && view.link)) return;   // #id=… не перетираем
    if (/^#(add|board|live)/.test(location.hash)) return;    // доска занятия (lesson.js)
    if (/tgWebAppData/.test(location.hash) && !window.Telegram) return;   // данные входа ещё не прочитал скрипт Телеграма: сотрём — ученик и учитель останутся без входа
    const p = new URLSearchParams();
    Object.entries(st).forEach(([k, v]) => { if (v) p.set(k, v); });
    const h = p.toString();
    history.replaceState(null, '', h ? '#' + h : location.pathname + location.search);
  }

  function state() {
    const st = { q: $('q').value.trim() };
    FILTERS.forEach(f => { st[f.key] = $(f.el).value; });
    if (OGE) st.exam = 'ОГЭ';
    return st;
  }

  function matches(t, st, skip) {
    for (const f of FILTERS) {
      if (f.key === skip || !st[f.key]) continue;
      if (String(t[f.key] ?? '') !== st[f.key]) return false;
    }
    if (st.q) {
      const words = norm(st.q).split(/\s+/);
      const hay = t._search;
      if (!words.every(w => hay.includes(w))) return false;
    }
    return true;
  }

  // варианты в каждом списке считаются с учётом остальных фильтров
  function fillSelects(st) {
    FILTERS.forEach(f => {
      const counts = new Map();
      bank.forEach(t => {
        if (!matches(t, st, f.key)) return;
        const v = String(t[f.key] ?? '');
        if (v) counts.set(v, (counts.get(v) || 0) + 1);
      });
      if (st[f.key] && !counts.has(st[f.key])) counts.set(st[f.key], 0);
      let vals = [...counts.keys()];
      if (f.key === 'topic') vals.sort((a, b) => codeKey(a) < codeKey(b) ? -1 : 1);
      else if (f.key === 'kim') vals.sort((a, b) => a - b);
      else if (f.key === 'section') vals.sort((a, b) => SECTION_ORDER.indexOf(a) - SECTION_ORDER.indexOf(b));
      else vals.sort();
      const label = v => {
        if (f.key === 'topic') return `${v} ${topics[v] || ''}`;
        if (f.key === 'kim') return `№ ${v}`;
        if (f.key === 'level') return `${v} — ${LEVEL_NAME[v] || ''}`;
        return v;
      };
      const sel = $(f.el);
      sel.innerHTML = `<option value="">${f.all}</option>` +
        vals.map(v => `<option value="${v}">${label(v)} (${counts.get(v)})</option>`).join('');
      sel.value = st[f.key];
    });
  }

  function card(t) {
    const el = document.createElement('article');
    el.className = 'task lv-' + t.level;
    // в ДЗ задачи пронумерованы по порядку, как у учителя
    const num = view && view.title ? found.indexOf(t) + 1 : 0;
    const chips = [
      num ? `<span class="chip num">№ ${num}</span>` : '',
      t.kim ? `<span class="chip kim">КИМ ${t.kim}</span>` : '',
      t.topic ? `<span class="chip">${t.topic} ${topicName(t)}</span>` : '',
      `<span class="chip">${t.type}</span>`,
      t.author_task ? '<span class="chip avt">авторская</span>' : '',
      view && view.err && view.ids.indexOf(t.id) >= view.err ? '<span class="chip sim">похожая</span>' : '',
      '<span class="chip mark" hidden></span>',
    ].join('');
    const cond = conditionHtml(t);
    const figs = cond.rest.map(src => `<img src="${src}" alt="Рисунок к задаче" loading="lazy">`).join('');
    const form = t.check && t.check !== 'none' ? `<form class="try">
        <label>Ответ: <input name="a" autocomplete="off" inputmode="${t.check === 'number' || t.check === 'pm' || t.check === 'word' ? 'text' : 'numeric'}"
          placeholder="${{number: 'число', pm: 'x ± Δx', word: 'слово'}[t.check] || 'цифры'}" aria-label="Ваш ответ"></label>
        ${t.unit ? `<span class="unit">${t.unit}</span>` : ''}
        <button class="btn" type="submit">Проверить</button>
        <span class="verdict" role="status"></span>
      </form>` : selfMax(t) ? `<form class="try p2">
        <textarea name="a" rows="3" maxlength="2000" placeholder="Ваш ответ: вывод и объяснение в 2–3 предложениях" aria-label="Ваш ответ"></textarea>
        <button class="btn" type="submit">Сдать ответ</button>
        <span class="verdict" role="status"></span>
      </form>` : '';
    // свои задачи урока (lesson.js) не в банке: в подборку и избранное их не положить
    const inBank = !!byId[t.id];
    el.innerHTML = `${inBank ? '<button class="fav" type="button" data-fav></button>' : ''}
      <div class="meta">${chips}</div>
      <div class="cond">${cond.html}</div>
      ${figs ? `<div class="figs">${figs}</div>` : ''}
      ${form}
      <div class="actions">
        ${inBank ? '<button class="btn pick" type="button" data-pick></button>' : ''}
        ${hasHint(t) ? '<button class="btn hint" type="button" data-show="hint" aria-expanded="false">💡 Подсказка</button>' : ''}
        <button class="btn" type="button" data-show="answer" aria-expanded="false">Показать ответ</button>
      </div>
      ${hasHint(t) ? '<div class="reveal cond" data-part="hint" hidden></div>' : ''}
      <div class="reveal cond" data-part="answer" hidden></div>
      ${selfMax(t) ? `<div class="grade" hidden><span>Сравните своё решение с разбором и поставьте себе балл:</span>${
        Array.from({ length: selfMax(t) + 1 }, (_, g) => `<button type="button" class="btn" data-grade="${g}" aria-pressed="false">${g}</button>`).join('')}</div>` : ''}
      ${selfMax(t) ? '<p class="tgrade" hidden></p>' : ''}
      ${selfMax(t) ? `<div class="p2ph" hidden><span class="p2-ths"></span>
        <label class="btn p2-add">📷 Фото решения<input type="file" accept="image/*" multiple hidden></label>
        <span class="p2-msg small"></span></div>` : ''}
      <div class="id">${t.id}<button class="rep-btn" type="button" data-rep>⚠ Ошибка в задаче</button></div>
      <form class="rep" hidden><textarea name="text" rows="2" maxlength="1000"
        placeholder="Что не так: неверный ответ, опечатка, не виден рисунок…" aria-label="Что не так в задаче"></textarea>
        <span class="hwa"><button class="btn" type="submit">Отправить учителю</button><button class="btn" type="button" data-rep>Отмена</button></span>
        <span class="msg small"></span></form>`;
    el.addEventListener('click', e => {
      if (e.target.closest('[data-pick]')) { togglePick(t.id); return; }
      if (e.target.closest('[data-fav]')) { toggleFav(t.id); markFav(el, t); return; }
      if (e.target.closest('[data-rep]')) { const r = el.querySelector('form.rep'); r.hidden = !r.hidden; if (!r.hidden) r.elements.text.focus(); return; }
      const g = e.target.closest('[data-grade]');
      if (g) { saveGrade(el, t, Number(g.dataset.grade)); return; }
      const pd = e.target.closest('[data-phdel]');
      if (pd) { delPhoto(el, t, pd.dataset.phdel); return; }
      const ph = e.target.closest('[data-ph]');
      if (ph) { const r = p2Of(t); window.p2Photo.view({ photos: r.ph, marks: r.mk, title: r.teacher !== null && r.teacher !== undefined ? `Учитель проверил: ${r.teacher} из ${r.max}` : 'Фото решения' }); return; }
      const b = e.target.closest('[data-show]');
      if (!b) return;
      const part = el.querySelector(`[data-part="${b.dataset.show}"]`);
      if (!part.hidden) { part.hidden = true; b.setAttribute('aria-expanded', 'false'); return; }
      fillParts(el, t).then(() => {
        part.hidden = false;
        b.setAttribute('aria-expanded', 'true');
        saveReveal(t, b.dataset.show);
        showGrade(el);
      });
    });
    // «⚠ Ошибка в задаче» (только в Телеграме): сообщение с последним ответом ученика уходит учителю в кабинет
    const rf = el.querySelector('form.rep');
    rf.addEventListener('submit', e => {
      e.preventDefault();
      const text = rf.elements.text.value.trim(), msg = rf.querySelector('.msg');
      if (!text) { msg.textContent = 'Напишите, что не так.'; return; }
      if (!window.tgApi) { msg.textContent = 'Отправить можно только из Телеграма, после входа.'; return; }
      const inp = el.querySelector('form.try [name="a"]');
      rf.querySelector('[type="submit"]').disabled = true;
      window.tgApi('report', { task_id: t.id, text, answer: inp && inp.value.trim() ? inp.value.trim() : null }).then(r => {
        rf.querySelector('[type="submit"]').disabled = false;
        if (!r) { msg.textContent = 'Не получилось отправить. Попробуйте позже.'; return; }
        rf.elements.text.value = '';
        rf.hidden = true;
        el.querySelector('.rep-btn').textContent = '✓ Сообщение отправлено учителю';
      });
    });
    const pin = el.querySelector('.p2-add input');
    if (pin) pin.addEventListener('change', () => { const fs = [...pin.files]; pin.value = ''; addPhotos(el, t, fs); });
    const f = el.querySelector('form.try');
    if (f) f.addEventListener('submit', e => {
      e.preventDefault();
      const v = f.elements.a.value, out = f.querySelector('.verdict');
      if (!v.trim()) { out.textContent = ''; out.className = 'verdict'; return; }
      if (selfMax(t)) submitP2(el, t, v);
      if (f.classList.contains('p2')) {
        out.textContent = window.tgMine ? 'Ответ сдан, учитель проверит. Решение — ниже.' : 'Ответ сдан. Сравните его с решением и поставьте себе балл.';
        out.className = 'verdict';
        return;
      }
      const ok = isRight(t, v), half = !ok && window.taskRender.isPartial(t, v);
      out.textContent = ok ? 'Верно!' : half ? 'Почти: одна ошибка, на экзамене это 1 балл из 2. Попробуйте ещё раз' : 'Неверно, попробуйте ещё раз';
      out.className = 'verdict ' + (ok ? 'ok' : half ? 'part' : 'bad');
      f.elements.a.classList.toggle('ok', ok);
      f.elements.a.classList.toggle('bad', !ok);
      saveAttempt(t, v, ok);
      if (ok && window.skinFx) window.skinFx(out);   // эффект верного ответа из оформления ученика (skin.js)
      markCard(el, t);
      showGrade(el);
    });
    markCard(el, t);
    markGrade(el, t);
    markP2(el, t);
    el._task = t;
    if (inBank) { markPick(el, t); markFav(el, t); }
    return el;
  }

  // ---- Самооценка по решению ----
  // Вторая часть (КИМ 21–26) и задачи без автопроверки ответа: ученик сверяет решение с разбором и ставит
  // себе балл (как в пробнике). Максимум — балл номера КИМ, у задач без номера 1. Полный балл считается
  // верным ответом, меньше — неверным: так оценка идёт в прогресс, ДЗ и кабинет учителя.
  // Кнопки появляются после проверки ответа или открытого разбора/ответа; поставленный балл помнит браузер.
  // В Телеграме ответ и балл уходят на сервер (таблица part2): учитель видит их в кабинете и ставит свой балл,
  // он показывается ученику под задачей.
  const selfMax = t => (isPart2(t) || !t.check || t.check === 'none') ? (pointsOf(t) || 1) : 0;
  const grades = (() => { try { return JSON.parse(localStorage.getItem('grades')) || {}; } catch (e) { return {}; } })();
  // ученикам учителя (tgMine) балл за 2 часть ставит учитель: кнопок самооценки нет
  function showGrade(el) { const g = el.querySelector('.grade'); if (g) g.hidden = !!window.tgMine; }
  const p2Of = t => window.tgP2 && window.tgP2[t.id];
  function markGrade(el, t) {
    const r = p2Of(t), g = r ? r.self : grades[t.id];
    if (g === undefined || g === null) return;
    showGrade(el);
    el.querySelectorAll('[data-grade]').forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.grade) === g)));
  }
  function saveGrade(el, t, g) {
    if (grades[t.id] === g) return;
    const max = selfMax(t);
    grades[t.id] = g;
    try { localStorage.setItem('grades', JSON.stringify(grades)); } catch (e) { /* только до перезагрузки */ }
    saveAttempt(t, `балл ${g} из ${max}`, g === max);
    if (window.tgApi && window.tgP2) {
      // балл без сданного ответа: сдаём то, что в поле ответа (или прочерк), чтобы учитель видел задачу
      const f = el.querySelector('form.try'), v = (f && f.elements.a.value.trim()) || '—';
      (p2Of(t) ? Promise.resolve() : submitP2(el, t, v)).then(() => {
        window.tgP2[t.id].self = g;
        window.tgQueue('p2_self', { task_id: t.id, score: g });
        markGrade(el, t);
        markP2(el, t);
      });
    }
    markGrade(el, t);
    markCard(el, t);
  }
  // сдать ответ: на сервер (в Телеграме), открыть решение (это не подсказка) и кнопки балла
  // подсказка и решение: при первом открытии догружаем файл решений этой темы (taskRender.loadSol)
  function fillParts(el, t) {
    if (el.dataset.filled) return Promise.resolve();
    const b = el.querySelector('[data-show="answer"]');
    if (t.sol && !t._sol) b.classList.add('loading');
    return window.taskRender.loadSol([t]).then(() => {
      b.classList.remove('loading');
      el.dataset.filled = '1';
      const h = el.querySelector('[data-part="hint"]');
      if (h) h.innerHTML = t.hint ? `<b>Подсказка.</b> ${texToHtml(t.hint)}` : '<p class="muted">Не удалось загрузить подсказку. Проверьте интернет.</p>';
      el.querySelector('[data-part="answer"]').innerHTML = (t.solution ? `<b>Решение.</b> ${solutionHtml(t)}`
        : t.has_sol ? '<p class="muted">Не удалось загрузить решение. Проверьте интернет и нажмите ещё раз.</p>' : '') +
        `<p><b>Ответ:</b> ${answerHtml(t)}</p>`;
      if (t.sol && !t._sol) delete el.dataset.filled;   // не загрузилось — попробуем при следующем нажатии
    });
  }
  function submitP2(el, t, v) {
    const sol = el.querySelector('[data-part="answer"]'), b = el.querySelector('[data-show="answer"]');
    fillParts(el, t).then(() => { sol.hidden = false; b.setAttribute('aria-expanded', 'true'); });
    showGrade(el);
    if (!window.tgApi || !window.tgP2) return Promise.resolve();
    // фото решения остаются при новом ответе
    const was = window.tgP2[t.id] || {};
    window.tgP2[t.id] = { a: v.trim().slice(0, 2000), self: null, teacher: null, max: selfMax(t), ph: was.ph, mk: was.mk };
    el.querySelectorAll('[data-grade]').forEach(x => x.setAttribute('aria-pressed', 'false'));
    markP2(el, t);
    // через очередь (tg.js), как и ответы первой части: не потеряется при обрыве связи
    window.tgQueue('p2_submit', { task_id: t.id, answer: v, max: selfMax(t) });
    return Promise.resolve();
  }
  // ---- Фото решения (web/p2photo.js): ученик снимает решение на бумаге, учитель проверяет его пером ----
  // Фото уходит сразу, не через очередь: в localStorage оно не поместится. Не ушло — ученик видит и пробует снова.
  const PHOTO_MAX = 4;
  async function addPhotos(el, t, files) {
    const msg = el.querySelector('.p2-msg'), add = el.querySelector('.p2-add');
    if (!window.tgApi) { msg.textContent = 'Фото можно сдать только из Телеграма, после входа.'; return; }
    for (const file of files) {
      const r = p2Of(t);
      if (r && (r.ph || []).length >= PHOTO_MAX) { msg.textContent = `Не больше ${PHOTO_MAX} фото к задаче.`; break; }
      add.classList.add('loading');
      msg.textContent = 'Отправляю фото…';
      let img;
      try { img = await window.p2Photo.compress(file); } catch (e) { add.classList.remove('loading'); msg.textContent = 'Это не похоже на фото. Выберите снимок решения.'; continue; }
      const res = await window.tgApi('p2_photo', { task_id: t.id, max: selfMax(t), img });
      add.classList.remove('loading');
      if (!res) { msg.textContent = 'Фото не отправилось. Проверьте интернет и попробуйте ещё раз.'; return; }
      // сервер сдал задачу на проверку (и прочерк вместо ответа, если ответа не было)
      if (!window.tgP2[t.id]) window.tgP2[t.id] = { a: '—', self: null, teacher: null, max: selfMax(t) };
      Object.assign(window.tgP2[t.id], { ph: res.photos, teacher: null });
      msg.textContent = '';
      markP2(el, t);
    }
    // как «Сдать ответ»: открыть решение и кнопки самооценки
    const sol = el.querySelector('[data-part="answer"]'), b = el.querySelector('[data-show="answer"]');
    if (p2Of(t)) fillParts(el, t).then(() => { sol.hidden = false; b.setAttribute('aria-expanded', 'true'); showGrade(el); });
  }
  function delPhoto(el, t, name) {
    const r = p2Of(t), msg = el.querySelector('.p2-msg');
    if (!r || !window.tgApi) return;
    msg.textContent = 'Убираю фото…';
    window.tgApi('p2_photo_del', { task_id: t.id, name }).then(res => {
      if (!res) { msg.textContent = 'Не получилось убрать фото. Попробуйте ещё раз.'; return; }
      r.ph = (r.ph || []).filter(p => p[0] !== name);
      if (r.mk) delete r.mk[name];
      msg.textContent = '';
      markP2(el, t);
    });
  }
  function markPhotos(el, t) {
    const box = el.querySelector('.p2ph');
    if (!box) return;
    // сдавать фото можно, когда сервер хранит 2 часть (в Телеграме после входа)
    box.hidden = !(window.tgApi && window.tgP2 && window.p2Photo && window.tgMine);
    const g = el.querySelector('.grade');
    if (g && window.tgMine) g.hidden = true;
    if (box.hidden) return;
    const r = p2Of(t), ph = (r && r.ph) || [];
    box.querySelector('.p2-ths').innerHTML = window.p2Photo.thumbs(ph, r && r.mk, true);
    box.querySelector('.p2-add').hidden = ph.length >= PHOTO_MAX;
    box.querySelector('.p2-add').firstChild.textContent = ph.length ? '📷 Ещё фото' : '📷 Фото решения';
  }

  // сданный ответ в поле и балл учителя под задачей
  function markP2(el, t) {
    markPhotos(el, t);
    const r = p2Of(t), box = el.querySelector('.tgrade');
    if (!r || !box) return;
    const f = el.querySelector('form.try');
    if (f && !f.elements.a.value && r.a !== '—') f.elements.a.value = r.a;
    box.hidden = false;
    const has = x => x !== null && x !== undefined;
    box.className = 'tgrade' + (has(r.teacher) ? ' done' : '');
    const mk = r.mk && (r.ph || []).some(p => r.mk[p[0]] && r.mk[p[0]].length);
    box.textContent = has(r.teacher) ? `Учитель проверил: ${r.teacher} из ${r.max}${mk ? '. Пометки — на фото решения' : ''}`
      : has(r.self) || window.tgMine ? 'Ответ сдан, ждёт проверки учителем' : 'Ответ сдан: поставьте себе балл по решению';
  }

  // ---- Подборка: задачи для печати в PDF и для ДЗ ----
  const PICK_ALL_MAX = 200;

  function markPick(el, t) {
    const on = pick.get().includes(t.id), b = el.querySelector('[data-pick]');
    b.textContent = on ? '✓ В подборке' : '+ В подборку';
    b.setAttribute('aria-pressed', String(on));
  }

  // ---- Избранное: звёздочка в углу карточки ----
  function markFav(el, t) {
    const on = fav.get().includes(t.id), b = el.querySelector('[data-fav]');
    b.textContent = on ? '★' : '☆';
    b.setAttribute('aria-pressed', String(on));
    b.title = on ? 'Убрать из избранного' : 'В избранное: вернуться к задаче позже';
    b.setAttribute('aria-label', b.title);
  }

  function toggleFav(id) {
    const ids = fav.get(), i = ids.indexOf(id);
    if (i < 0) ids.unshift(id); else ids.splice(i, 1);
    fav.set(ids);
    renderFav();
    if (window.tgApi) window.tgApi('fav_set', { task_id: id, on: i < 0 });
  }

  // В Телеграме избранное хранится на сервере: объединяем его с отмеченным на этом устройстве,
  // недостающее на сервере досылаем
  function syncFav() {
    const server = window.tgFav;
    if (!server) return;
    const local = fav.get(), merged = [...local];
    for (const id of server) if (!merged.includes(id)) merged.push(id);
    for (const id of local) if (!server.includes(id)) window.tgApi('fav_set', { task_id: id, on: true });
    fav.set(merged);
    renderFav();
    document.querySelectorAll('#list article.task').forEach((el, i) => markFav(el, found[i]));
  }

  function renderFav() {
    const n = fav.get().filter(id => byId[id]).length;
    $('fav-open').hidden = !n;
    $('fav-open').textContent = `★ Избранное (${n})`;
  }

  // ---- Работа над ошибками (только в Телеграме, по журналу ответов) ----
  // В списке задачи, последний ответ на которые неверный (новые первыми), а после них к каждой
  // одна похожая: тот же номер КИМ и, если найдётся, та же тема, ещё не решавшаяся учеником.
  function mistakes() {
    const log = window.tgLog;
    if (!log) return null;
    const last = {}, wrong = [];
    for (const [id, ok] of log) if (!(id in last)) { last[id] = ok; if (!ok && byId[id]) wrong.push(id); }
    const used = new Set(wrong), similar = [];
    for (const id of wrong) {
      const w = byId[id], free = t => t.kim === w.kim && !(t.id in last) && !used.has(t.id);
      const t = bank.find(t => free(t) && t.topic === w.topic) || bank.find(free);
      if (t) { used.add(t.id); similar.push(t.id); }
    }
    return { wrong, similar };
  }

  function renderMistakes() {
    const m = mistakes(), b = $('err-open');
    b.hidden = !m || !m.wrong.length;
    if (m) b.textContent = `✗ Работа над ошибками (${m.wrong.length})`;
  }

  function togglePick(id) {
    const ids = pick.get(), i = ids.indexOf(id);
    if (i < 0) ids.push(id); else ids.splice(i, 1);
    pick.set(ids);
    renderPick();
  }

  function pickUrl(ids) {
    return new URL('print.html#ids=' + ids.map(encodeURIComponent).join(','), location.href).href;
  }

  function renderPick() {
    const ids = pick.get();
    $('pickbar').hidden = !ids.length;
    $('pick-count').textContent = `В подборке задач: ${ids.length}`;
    $('pick-open').href = pickUrl(ids);
    const rest = found.filter(t => !ids.includes(t.id)).length;
    $('pick-all').hidden = !rest || found.length > PICK_ALL_MAX;
    $('pick-all').textContent = `Добавить найденные в подборку (${rest})`;
    document.querySelectorAll('#list article.task').forEach((el, i) => markPick(el, found[i]));
  }

  $('pick-clear').addEventListener('click', () => { pick.set([]); renderPick(); });
  document.addEventListener('pick-changed', renderPick);
  $('pick-all').addEventListener('click', () => {
    const ids = pick.get();
    found.forEach(t => { if (!ids.includes(t.id)) ids.push(t.id); });
    pick.set(ids);
    renderPick();
  });
  // В Телеграме печати нет: подборка открывается в обычном браузере.
  $('pick-open').addEventListener('click', e => {
    const tg = window.Telegram && window.Telegram.WebApp;
    if (tg && tg.initData) { e.preventDefault(); tg.openLink(e.currentTarget.href); }
  });

  // ---- Прогресс ученика (только в Телеграме, после проверки входа на сервере) ----
  const prog = () => window.tgProgress;

  function markCard(el, t) {
    const m = el.querySelector('.chip.mark'), p = prog() && prog()[t.id];
    if (!p) { m.hidden = true; return; }
    m.hidden = false;
    // решённая задача, к которой не возвращались KIM_STALE_DAYS дней (по журналу ответов), просит повторения
    const last = p.ok && window.tgLog && window.tgLog.find(r => r[0] === t.id && r[1]);
    const stale = last && Date.now() / 1000 - last[2] > KIM_STALE_DAYS * 86400;
    // не решена, но был частично верный ответ (1 балл из 2) — отмечаем оранжевым
    const half = !p.ok && window.tgLog && window.tgLog.some(r => r[0] === t.id && !r[1] && r[3] && window.taskRender.isPartial(t, r[3]));
    m.textContent = stale ? '↻ пора повторить' : p.ok ? '✓ решена' : half ? '½ частично верно' : 'пока не решена';
    m.className = 'chip mark ' + (stale || half ? 'part' : p.ok ? 'ok' : 'bad');
  }

  function saveAttempt(t, answer, correct) {
    // в Телеграме ответ идёт через очередь (tg.js): сохранится, даже если вход ещё не закончился или нет сети
    if (!window.tgQueue) return;
    window.tgQueue('attempt', { task_id: t.id, answer, correct });
    if (!prog()) return;   // прогресс ещё грузится: ответ добавится к нему из очереди
    const p = prog()[t.id] || (prog()[t.id] = { n: 0, ok: 0 });
    p.n++;
    if (correct) p.ok++;
    if (window.tgLog) window.tgLog.unshift([t.id, correct ? 1 : 0, Math.floor(Date.now() / 1000), ...(correct ? [] : [answer])]);
    renderProgress();
    renderMistakes();
    document.dispatchEvent(new CustomEvent('tg-attempt'));
  }

  // Открытая подсказка или ответ (в Телеграме): для ДЗ задача, решённая после неё, считается решённой с подсказкой.
  // Одна запись на задачу и вид за время работы страницы.
  const revealed = new Set();
  function saveReveal(t, kind) {
    if (!window.tgQueue || revealed.has(kind + t.id)) return;
    revealed.add(kind + t.id);
    window.tgQueue('reveal', { task_id: t.id, kind });
    if (window.tgProgress) (window.tgReveals || (window.tgReveals = [])).unshift([t.id, kind, Math.floor(Date.now() / 1000)]);
  }

  // Готовность к ЕГЭ по номерам КИМ. Номер освоен, когда верно решено не меньше KIM_MIN_SOLVED
  // разных задач этого номера (по части экзамена) и из последних KIM_WINDOW ответов по нему
  // верных не меньше KIM_MIN_ACC. Освоение можно потерять: ошибки в последних ответах возвращают номер
  // «в работу», а если номер не решали KIM_STALE_DAYS дней, он просит повторения и не идёт в прогноз.
  // Звёзды — за 2× и 3× порога разных решённых задач, чтобы было куда расти после «освоен».
  // Прогноз первичного балла: сумма максимальных баллов освоенных номеров (KIM_POINTS в render.js, всего 45).
  // ОГЭ: те же правила, номера 1–22 (часть 2 — 17–22), всего 39 баллов, вместо тестового балла — отметка.
  const KP = OGE ? OGE_POINTS : KIM_POINTS;
  const KIM_NEED = (k, ex) => KIM_MIN_SOLVED[+k >= ((ex || EXAM) === 'ОГЭ' ? 17 : 21) ? 2 : 1];   // порог по части экзамена
  const KIM_MAX = OGE ? 39 : 45, KIM_MIN_SOLVED = { 1: 10, 2: 7 }, KIM_MIN_ACC = 0.8, KIM_WINDOW = 10, KIM_STALE_DAYS = 21;

  // Ниже — решено задач по четырём разделам физики (оптика входит в электродинамику,
  // как в кодификаторе) и по темам внутри раздела. Доля верных ответов — отдельной строкой.
  const PROGRESS_GROUPS = OGE ? [
    { name: 'Понятийный аппарат', sections: ['Понятийный аппарат'] },
    { name: 'Механика', sections: ['Механика'] },
    { name: 'Тепловые явления', sections: ['Тепловые явления'] },
    { name: 'Электромагнитные явления', sections: ['Электромагнитные явления'] },
    { name: 'Оптика и ядерная физика', sections: ['Оптика и ядерная физика'] },
  ] : [
    { name: 'Механика', sections: ['Механика'] },
    { name: 'МКТ и термодинамика', sections: ['МКТ и термодинамика'] },
    { name: 'Электродинамика и оптика', sections: ['Электродинамика', 'Оптика'] },
    { name: 'Квантовая физика', sections: ['Квантовая физика'] },
  ];

  const pct = (a, b) => {
    const v = b ? 100 * a / b : 0;
    return v > 0 && v < 10 ? v.toFixed(1).replace('.', ',') : String(Math.round(v));
  };
  const bar = (a, b, big) =>
    `<div class="bar${big ? ' big' : ''}"><span style="width:${b ? Math.min(100, 100 * a / b) : 0}%"></span></div>`;
  const balls = n => n % 10 === 1 && n % 100 !== 11 ? 'балл' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'балла' : 'баллов';

  // p — {task_id: {n, ok}}, log — журнал ответов [[task_id, 1|0, время]] от новых к старым или null
  // ex — экзамен (по умолчанию выбранный); кабинет учителя передаёт экзамен ученика
  function kimStats(p, log, ex) {
    ex = ex || EXAM;
    const st = {}, kimOf = {};
    Object.keys(ex === 'ОГЭ' ? OGE_POINTS : KIM_POINTS).forEach(k => { st[k] = { solved: 0, n: 0, ok: 0, recent: [], last: 0 }; });
    all.forEach(t => {
      if (!inExam(t, ex) || !st[t.kim] || (ex === 'ЕГЭ' && (t.tags || []).includes('ВНЕ_ЕГЭ_2027'))) return;
      kimOf[t.id] = t.kim;
      const r = p[t.id], s = st[t.kim];
      if (!r) return;
      s.n += r.n; s.ok += r.ok;
      if (r.ok > 0) s.solved++;
    });
    // Журнал ответов (новые первыми). Без него (старая версия функции) — доля верных за всё время.
    // частично верный ответ (одна ошибка в задаче на 2 балла, неполный балл учителя) — половина верного
    if (log) log.forEach(e => {
      const [id, , ts] = e, s = st[kimOf[id]];
      if (!s) return;
      if (s.recent.length < KIM_WINDOW) s.recent.push(window.taskRender.credit(e, byId[id]));
      if (ts > s.last) s.last = ts;
    });
    const now = Date.now() / 1000;
    Object.entries(st).forEach(([k, s]) => {
      const need = KIM_NEED(k, ex);
      const acc = log ? s.recent.reduce((a, c) => a + c, 0) / (s.recent.length || 1) : s.ok / (s.n || 1);
      s.acc = acc;
      s.stars = s.solved >= 3 * need ? 2 : s.solved >= 2 * need ? 1 : 0;
      s.state = !s.n ? 'none'
        : s.solved < need || acc < KIM_MIN_ACC ? 'work'
        : log && s.last && now - s.last > KIM_STALE_DAYS * 86400 ? 'stale' : 'done';
    });
    return st;
  }

  // Пробники ученика по выбранному экзамену, новые первыми: итоги с сервера (видны с любого устройства)
  // и история в этом браузере (exam.js). Пробник ОГЭ — 22 задания. Старая функция на сервере не отдаёт
  // состав задач: такие итоги узнаём по истории в браузере, неузнанные считаем пробниками ЕГЭ.
  function examHistory() {
    const loc = k => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return []; } };
    const known = new Map(), out = new Map();
    [['exams', 'ЕГЭ'], ['exams_oge', 'ОГЭ']].forEach(([k, ex]) => loc(k).forEach(e => {
      const ts = Math.floor(e.date / 1000), x = { ts, score: e.score, p1: e.p1, p2: e.score - e.p1, graded: e.graded, v: e.n || variantNo(e.ids), ex };
      known.set(ts, x);
      if (ex === EXAM) out.set(ts, x);
    }));
    // седьмой и восьмой элементы есть у пробников, внесённых учителем: где писали и экзамен
    (window.tgExams || []).forEach(([ts, score, graded, p1, p2, ids, title, kind]) => {
      if (kind) { if (kind === EXAM) out.set(ts, { ts, score, graded, p1, p2, v: 0, ext: true, title }); return; }
      const k = known.get(ts), ex = ids && ids.length ? (ids.length === 22 ? 'ОГЭ' : 'ЕГЭ') : k ? k.ex : 'ЕГЭ';
      if (ex !== EXAM) return;
      out.set(ts, { ts, score, graded, p1: p1 ?? (k && k.p1), p2: p2 ?? (k && k.p2), v: (ids && ids.length ? variantNo(ids) : 0) || (k && k.v) || 0 });
    });
    return [...out.values()].sort((a, b) => b.ts - a.ts);
  }
  let variantsAsked = false;

  // Цель по баллу (в браузере ученика): тестовый балл ЕГЭ или отметка ОГЭ. Подсказка — какие номера освоить,
  // чтобы к прогнозу добавились недостающие первичные баллы. Сначала «пора повторить» (освоены, нужно лишь
  // освежить), потом номера в работе ближе к порогу, с бо́льшим весом в баллах; набираем, пока не хватит.
  const GOAL_KEY = 'goal_' + EXAM;
  const GOAL_OPTS = OGE ? [3, 4, 5] : [40, 50, 60, 65, 70, 75, 80, 85, 90, 95, 100];
  const goalGet = () => { const v = +localStorage.getItem(GOAL_KEY); return GOAL_OPTS.includes(v) ? v : 0; };
  const goalPrimary = g => {   // наименьший первичный балл, дающий цель
    for (let p = 0; p <= KIM_MAX; p++) if (OGE ? ogeMark(p) >= g : testScore(p) >= g) return p;
    return KIM_MAX;
  };
  function goalPlan(ks, kims, score, goal) {
    const gap = goalPrimary(goal) - score;
    if (gap <= 0) return { gap, pick: [] };
    const ready = (k, s) => s.state === 'stale' ? 1
      : s.state === 'none' ? 0 : Math.min(1, s.solved / KIM_NEED(k)) * Math.min(1, s.acc / KIM_MIN_ACC);
    const cand = kims.filter(k => ks[k].state !== 'done')
      .map(k => ({ k, w: KP[k] * (0.5 + ready(k, ks[k])) }))
      .sort((a, b) => b.w - a.w || KP[b.k] - KP[a.k] || a.k - b.k);
    const pick = [];
    let got = 0;
    for (const c of cand) { if (got >= gap) break; pick.push(c.k); got += KP[c.k]; }
    return { gap, pick };
  }
  function goalHtml(ks, kims, score) {
    const goal = goalGet();
    const opts = `<option value="0">—</option>` + GOAL_OPTS.map(v => `<option value="${v}"${v === goal ? ' selected' : ''}>${OGE ? `«${v}»` : v}</option>`).join('');
    const sel = `<label class="goal-sel">🎯 Цель <select id="goal-select">${opts}</select></label>`;
    if (!goal) return { html: `<div class="goal">${sel}</div>`, pick: [] };
    const { gap, pick } = goalPlan(ks, kims, score, goal);
    const tail = gap <= 0 ? '<span class="goal-ok">✓ достигнута</span>'
      : `<span>+${gap} ${balls(gap)}: освоить ${pick.slice(0, 4).map(k => `<a href="#kim=${k}${OGE ? '&exam=ОГЭ' : ''}">№ ${k}</a>`).join(', ')}${pick.length > 4 ? ` и ещё ${pick.length - 4}` : ''}</span>`;
    return { html: `<div class="goal">${sel} ${tail}</div>`, pick };
  }
  document.addEventListener('change', e => {
    if (e.target.id !== 'goal-select') return;
    try { localStorage.setItem(GOAL_KEY, e.target.value); } catch (x) { /* без хранилища цель не запомнится */ }
    renderProgress();
  });

  function renderProgress() {
    const box = $('progress');
    document.querySelector('#tabs [data-tab="progress"]').hidden = !prog();
    if (!prog()) { box.hidden = true; return; }
    box.hidden = false;
    const p = prog();
    const isSolved = t => p[t.id] && p[t.id].ok > 0;
    let n = 0, ok = 0;
    Object.values(p).forEach(r => { n += r.n; ok += r.ok; });
    const solved = bank.filter(isSolved).length;

    const ks = kimStats(p, window.tgLog), kims = Object.keys(KP);
    const done = kims.filter(k => ks[k].state === 'done');
    const score = done.reduce((a, k) => a + KP[k], 0);
    const goal = goalHtml(ks, kims, score);
    const cells = kims.map(k => {
      const s = ks[k], hint = !s.n ? 'не начат'
        : `решено ${s.solved} разных задач (нужно ${KIM_NEED(k)}), верных ${Math.round(100 * s.acc)}%` +
          (s.state === 'stale' ? ', пора повторить' : s.state === 'done' ? ', освоен' : '');
      return `<a class="kc ${s.state}${goal.pick.includes(k) ? ' goal' : ''}" href="#kim=${k}${OGE ? '&exam=ОГЭ' : ''}" title="№ ${k}: ${hint}"><b>${k}</b><small>${KP[k]} б</small>` +
        (s.stars ? `<i class="stars">${'★'.repeat(s.stars)}</i>` : '') + `</a>`;
    }).join('');

    const groups = PROGRESS_GROUPS.map(g => {
      const tasks = bank.filter(t => g.sections.includes(t.section));
      const byTopic = new Map();
      tasks.forEach(t => {
        const r = byTopic.get(t.topic) || { total: 0, solved: 0 };
        r.total++; if (isSolved(t)) r.solved++;
        byTopic.set(t.topic, r);
      });
      const gs = tasks.filter(isSolved).length;
      const topicsHtml = [...byTopic.entries()].sort((x, y) => codeKey(x[0]) < codeKey(y[0]) ? -1 : 1).map(([code, r]) =>
        `<li><a href="#topic=${encodeURIComponent(code)}${OGE ? '&exam=ОГЭ' : ''}">${code} ${topics[code] || ''}</a>
          <span class="cnt">${r.solved} из ${r.total}</span>${bar(r.solved, r.total)}</li>`).join('');
      return `<details class="grp"><summary><span class="gname">${g.name}</span>
          <span class="cnt">${gs} из ${tasks.length} · ${pct(gs, tasks.length)}%</span>${bar(gs, tasks.length)}</summary>
        <ul class="tlist">${topicsHtml}</ul></details>`;
    }).join('');

    // номера вариантов узнаём по exams/variants*.json — после загрузки рисуем ещё раз
    if (!variantsAsked) { variantsAsked = true; loadVariants().then(renderProgress); }
    const exs = examHistory();
    const exHtml = exs.length ? `<h3 class="ph">Пробники</h3>${examTrend(exs, OGE)}
      <details class="ex-more"><summary>История (${exs.length})</summary>${examRows(exs, OGE)}</details>` : '';
    $('progress-body').innerHTML = `
      <h3 class="ph">Готовность к ${EXAM}</h3>
      <div class="total"><div class="big-num">${score} из ${KIM_MAX} / ${OGE ? `«${ogeMark(score)}»` : `${testScore(score)} из 100`}</div></div>
      ${bar(score, KIM_MAX, true)}
      <div class="cnt">Освоено номеров: <b>${done.length}</b> из ${kims.length}</div>
      ${goal.html}
      <div class="kgrid">${cells}</div>
      <p class="legend"><span class="kc done"></span> освоен <span class="kc stale"></span> пора повторить <span class="kc work"></span> в работе <span class="kc none"></span> не начат${goal.pick.length ? ' <span class="kc goal"></span> для цели' : ''}</p>
      ${exHtml}
      <h3 class="ph">Банк задач</h3>
      <div class="cnt">Решено <b>${solved}</b> из ${bank.length} задач · ${pct(solved, bank.length)}%</div>
      ${bar(solved, bank.length)}
      ${groups}
      <p class="muted">${n ? `Верных ответов: ${pct(ok, n)}%` : 'Решайте задачи и нажимайте «Проверить», здесь будет ваш прогресс.'}</p>`;
  }

  // ---- «План на сегодня» (только в Телеграме) ----
  // Не список всего несделанного (он демотивирует), а 5 задач на день: сначала из самого свежего ДЗ,
  // потом повторение (последние ошибки, решённые давно) и новые задачи слабого номера КИМ.
  // План собирается раз в день и хранится в браузере; после выполнения — «Ещё 5 задач».
  // Под планом две строки — недоделанные ДЗ (ДЗ уроков в порядке курса; старше HW_FRESH_DAYS дней сюда не попадают).
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PLAN_SIZE = 5, HW_FRESH_DAYS = 14;
  let lessonsList = null, allLessons = [];
  if (window.lessonsLoad) window.lessonsLoad.then(L => { allLessons = L || []; lessonsList = allLessons.filter(x => (x.exam || 'ЕГЭ') === EXAM); renderToday(); });
  const dayKey = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const planStore = {
    get() { try { return JSON.parse(localStorage.getItem('dayPlan')) || null; } catch (e) { return null; } },
    set(v) { try { localStorage.setItem('dayPlan', JSON.stringify(v)); } catch (e) { /* без хранилища план соберётся заново */ } },
  };
  // недоделанные ДЗ не старше HW_FRESH_DAYS: сначала ДЗ от учителя (новые первыми),
  // потом ДЗ уроков (заданные учителем и начатые учеником) в порядке уроков курса
  function freshHws(log) {
    const now = Date.now() / 1000, okSince = (id, since) => log.some(e => e[0] === id && e[1] && e[2] >= since), list = [];
    ((window.tgHw && window.tgHw.mine) || []).forEach(hw => {
      const since = Date.parse(hw.created_at) / 1000 || 0;
      if (now - since > HW_FRESH_DAYS * 86400) return;
      // в плане только ДЗ выбранного экзамена
      const ex = window.taskRender.hwExam(hw.task_ids);
      if (ex && ex !== EXAM) return;
      const L = window.lessonByHw ? window.lessonByHw(hw.task_ids, hw.title) : null;
      const ids = L ? hw.task_ids : hw.task_ids.filter(id => byId[id]);
      // ДЗ из урока — общий прогресс с уроком: считаются все верные ответы, и до выдачи
      const left = ids.filter(id => !okSince(id, L ? 0 : since));
      if (left.length) list.push({ ts: since, teacher: 1, title: hw.title, ids: hw.task_ids, left, total: ids.length, L });
    });
    (lessonsList || []).forEach(L => {
      const e = (L.hw || []).length && log.find(e => L.hw.includes(e[0]));
      if (!e || now - e[2] > HW_FRESH_DAYS * 86400 || list.some(x => x.L === L)) return;
      // ДЗ дополнили после того, как ученик его сделал, — новые задачи не возвращают урок в план
      const ids = window.taskRender.lessonHwIds(L, log, window.tgReveals || []);
      const left = ids.filter(id => !log.some(x => x[0] === id && x[1]));
      if (left.length) list.push({ ts: e[2], title: window.lessonName ? window.lessonName(L) : `Урок ${L.topic}. ${L.title}`, ids, left, total: ids.length, L });
    });
    const ord = L => (lessonsList || []).indexOf(L);
    return list.sort((a, b) => (!!a.L - !!b.L) || (a.L ? ord(a.L) - ord(b.L) : b.ts - a.ts));
  }
  const HW_LINES = 2;
  // n задач в план, кроме уже взятых (skip): ДЗ (до 3, если не всё из него), повторение, слабый номер
  function planTasks(log, p, n, skip) {
    const out = [], take = (ids, max) => { for (const id of ids) { if (out.length >= max) break; if (byId[id] && !skip.has(id) && !out.includes(id)) out.push(id); } };
    const hws = freshHws(log).slice(0, HW_LINES), hwLeft = hws.flatMap(h => h.left);
    take(hwLeft, Math.min(n, 3));
    const last = {}, now = Date.now() / 1000;
    for (const e of log) if (!(e[0] in last)) last[e[0]] = e;
    const wrong = Object.values(last).filter(e => !e[1]).map(e => e[0]);
    const stale = Object.values(last).filter(e => e[1] && now - e[2] > KIM_STALE_DAYS * 86400).sort((a, b) => a[2] - b[2]).map(e => e[0]);
    take(wrong.concat(stale), n - 1);
    take(hwLeft, n - 1);
    const ks = kimStats(p, log), kims = Object.keys(KP);
    const work = kims.filter(k => ks[k].state === 'work').sort((a, b) => ks[a].acc - ks[b].acc);
    const order = work.concat(kims.filter(k => ks[k].state === 'stale'), kims.filter(k => ks[k].state === 'none'));
    for (const k of order) {
      if (out.length >= n) break;
      take(bank.filter(t => String(t.kim) === k && !p[t.id] && !(t.tags || []).includes('ВНЕ_ЕГЭ_2027')).map(t => t.id), n);
    }
    return out;
  }
  let todayView = null, todayHw = [];
  function renderToday(more) {
    const box = $('today'), log = window.tgLog, p = prog(), uid = window.tgUser && window.tgUser.id;
    if (!log || !p || !bank.length) { box.hidden = true; return; }
    // план собираем, когда известны ДЗ ученика и уроки: иначе в нём не будет задач из ДЗ
    if (!window.tgHw || lessonsList === null) return;
    const daily = window.achView ? window.achView.dailyInfo() : null;
    let plan = planStore.get();
    if (!plan || plan.day !== dayKey() || plan.uid !== uid || !Array.isArray(plan.ids)) {
      // первая задача плана — задача дня, одна на всех учеников (ach.js); остальные личные
      const d = daily && !daily.ok ? [daily.id] : [];
      plan = { day: dayKey(), uid, start: Math.floor(Date.now() / 1000) - 60, ids: d.concat(planTasks(log, p, PLAN_SIZE - d.length, new Set(d))) };
      planStore.set(plan);
    }
    if (more) { plan.ids = plan.ids.concat(planTasks(log, p, PLAN_SIZE, new Set(plan.ids))); planStore.set(plan); }
    plan.ids = plan.ids.filter(id => byId[id]);
    // задача плана сделана, если сегодня на неё дан верный ответ (или учитель/самооценка поставили полный балл)
    const done = plan.ids.filter(id => log.some(e => e[0] === id && e[1] && e[2] >= plan.start)).length, n = plan.ids.length;
    todayView = { title: 'План на сегодня', ids: plan.ids };
    todayHw = freshHws(log).slice(0, HW_LINES);
    const hwLine = todayHw.map((h, i) => `<p class="tdhw"><span>${window.taskRender.examBadge(EXAM)} ДЗ «${esc(h.title)}»: осталось ${h.left.length} из ${h.total}</span>${h.L
      ? `<a class="btn" href="#lesson=${esc(h.L.id || h.L.topic)}">Открыть урок</a>` : `<button class="btn" type="button" data-today="hw" data-i="${i}">Открыть ДЗ</button>`}</p>`).join('');
    // разминка по формулам и единицам (drill.js): одна строка, после неё отметка
    const dr = window.drill, drillLine = dr ? `<p class="tdhw tddr"><span>⚡ Разминка: формулы и единицы${dr.doneToday() ? ' <b class="okc">✓</b>' : ''}</span>
      <button class="btn" type="button" data-drill-open>${dr.doneToday() ? 'Ещё' : 'Начать'}</button></p>` : '';
    if (!n && !hwLine) { box.hidden = true; return; }
    box.hidden = false;
    const all = n && done >= n;
    // для skin.js: крутка «Автомата дня» открывается, когда план выполнен (и остаётся, если потом взяли «Ещё 5 задач»)
    if (all && !plan.full) { plan.full = true; planStore.set(plan); }
    window.todayPlan = { done, n, all: !!(all || plan.full) };
    document.dispatchEvent(new CustomEvent('today-plan'));
    box.innerHTML = `${window.achView ? window.achView.miniStreak() : ''}<h3 class="ph">План на сегодня</h3>${n ? `
      <div class="tdp"><span class="cnt">${all ? '<b class="okc">План на сегодня выполнен ✓</b>' : `Сделано <b>${done}</b> из ${n}`}</span>
        ${all ? '<button class="btn" type="button" data-today="more">Ещё 5 задач</button>' : '<button class="btn solid" type="button" data-today="plan">Решать</button>'}</div>
      ${bar(done, n)}${daily && daily.ok && plan.ids.includes(daily.id) ? `<p class="tdd">⭐ <b class="okc">Задача дня решена ✓</b> ${daily.stat}</p>` : ''}` : ''}${hwLine}${drillLine}`;
  }
  $('today').addEventListener('click', e => {
    if (e.target.closest('.mini-st')) { setTab('progress'); return; }
    const b = e.target.closest('[data-today]');
    if (!b) return;
    if (b.dataset.today === 'plan' && todayView) window.bankView.show(todayView.title, todayView.ids, true);
    if (b.dataset.today === 'more') { renderToday(true); window.bankView.show(todayView.title, todayView.ids, true); }
    const h = b.dataset.today === 'hw' && todayHw[+b.dataset.i];
    if (h) window.bankView.show(h.title, h.ids);
  });
  ['tg-hw', 'tg-attempt', 'lessons-ready', 'daily-stat', 'drill-done'].forEach(ev => document.addEventListener(ev, () => renderToday()));

  function onProgress() {
    // прогресс пришёл, когда список уже показан: переставить решённые в конец, если ученик ещё ничего не начал решать
    if (!view && ![...document.querySelectorAll('#list form.try [name="a"]')].some(x => x.value)) {
      const re = unsolvedFirst(found);
      if (re.some((t, i) => t !== found[i])) apply();
    }
    renderToday();
    renderProgress();
    document.querySelectorAll('#list article.task').forEach((el, i) => { markCard(el, found[i]); markGrade(el, found[i]); markP2(el, found[i]); });
    document.querySelectorAll('#lesson article.task').forEach(el => el._task && (markCard(el, el._task), markGrade(el, el._task), markP2(el, el._task)));
    syncFav();
    renderMistakes();
  }

  function showMore() {
    const frag = document.createDocumentFragment();
    found.slice(shown, shown + PAGE).forEach(t => frag.appendChild(card(t)));
    $('list').appendChild(frag);
    shown = Math.min(shown + PAGE, found.length);
    $('more').hidden = shown >= found.length;
    $('more').textContent = `Показать ещё (осталось ${found.length - shown})`;
  }

  // По фильтрам (в Телеграме, когда прогресс загружен) сначала задачи без верного ответа, потом решённые;
  // внутри групп прежний порядок банка. Списки ДЗ, избранного и ошибок не переставляем.
  const solvedNow = t => !!(prog() && prog()[t.id] && prog()[t.id].ok > 0);
  function unsolvedFirst(ts) {
    if (!prog()) return ts;
    return ts.filter(t => !solvedNow(t)).concat(ts.filter(solvedNow));
  }

  function apply() {
    const st = state();
    writeHash(st);
    fillSelects(st);
    found = view ? view.ids.map(id => byId[id]).filter(Boolean) : unsolvedFirst(bank.filter(t => matches(t, st)));
    $('count').textContent = `Найдено задач: ${found.length} из ${bank.length}`;
    $('viewbar').hidden = !view;
    if (view) $('view-title').textContent = view.fav ? `★ Избранное: задач ${found.length}`
      : view.err ? `✗ Работа над ошибками: с ошибками ${view.err}, похожих ${found.length - view.err}`
      : view.plain ? `${view.title}: задач ${found.length}`
      : `Домашнее задание «${view.title}»: задач ${found.length}`;
    $('list').innerHTML = '';
    shown = 0;
    $('status').textContent = found.length ? '' : 'Ничего не нашлось. Попробуйте убрать часть фильтров.';
    showMore();
    renderPick();
    renderFav();
    renderMistakes();
  }

  async function init() {
    try {
      const [b, tp, to] = await Promise.all([
        fetch('out/bank.json', { cache: 'no-cache' }).then(r => r.json()),
        fetch('out/topics.json', { cache: 'no-cache' }).then(r => r.json()),
        fetch('out/topics_oge.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => ({})),
      ]);
      topicsBy = { 'ЕГЭ': tp, 'ОГЭ': to };
      topics = topicsBy[EXAM];
      // all — все задачи (ДЗ и избранное могут ссылаться на задачи другого экзамена), bank — выбранного экзамена
      all = b.map(t => ({ ...t, kim: t.kim ?? '', _search: norm(t.condition + ' ' + t.id + ' ' + (t.theme || '')) }));
      all.forEach(t => { byId[t.id] = t; });
      bank = all.filter(t => inExam(t, EXAM));
      bank.sort((a, b) => codeKey(a.topic) < codeKey(b.topic) ? -1 : codeKey(a.topic) > codeKey(b.topic) ? 1 : (a.kim - b.kim) || (a.variant || 0) - (b.variant || 0));
    } catch (e) {
      $('status').textContent = 'Не удалось загрузить банк задач.';
      return;
    }
    const st = readHash();
    $('q').value = st.q;
    fillSelects(st);
    const applyAll = () => { view = null; apply(); };
    // #id=<id> — ссылка на одну задачу (посты в Telegram-канале): показываем только её
    const linkView = () => {
      const id = new URLSearchParams(location.hash.slice(1)).get('id');
      return id && byId[id] ? { plain: true, link: true, title: 'Задача по ссылке', ids: [id] } : null;
    };
    FILTERS.forEach(f => $(f.el).addEventListener('change', applyAll));
    let timer;
    $('q').addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(applyAll, 250); });
    $('view-close').addEventListener('click', applyAll);
    $('fav-open').addEventListener('click', () => {
      view = { fav: true, ids: fav.get() };
      apply();
      $('viewbar').scrollIntoView({ behavior: 'smooth' });
    });
    $('err-open').addEventListener('click', () => {
      const m = mistakes();
      view = { err: m.wrong.length, ids: [...m.wrong, ...m.similar] };
      apply();
      $('viewbar').scrollIntoView({ behavior: 'smooth' });
    });
    $('reset').addEventListener('click', () => {
      view = null;
      $('q').value = '';
      FILTERS.forEach(f => { $(f.el).value = ''; });
      apply();
    });
    $('more').addEventListener('click', showMore);
    window.addEventListener('hashchange', () => {
      // ссылка на задачи другого экзамена (#exam=ОГЭ / #exam=ЕГЭ) переключает экзамен
      const hx = new URLSearchParams(location.hash.slice(1)).get('exam');
      if (EXAMS.includes(hx) && hx !== EXAM) { try { localStorage.setItem('examKind', hx); } catch (e) { /* ничего */ } location.reload(); return; }
      if (window.lessonView && window.lessonView.route()) return;
      setTab('bank');
      const h = readHash();
      $('q').value = h.q;
      fillSelects(h);
      view = linkView();
      apply();
    });
    if (window.lessonView) window.lessonView.route();   // #lesson=… сразу открывает вкладку «Уроки»
    view = linkView();
    apply();
    document.addEventListener('tg-progress', onProgress);
    if (prog()) onProgress();
    // для ach.js: данные для достижений по выбранному экзамену
    const ACH_ICONS = OGE ? ['💡', '⚙️', '🌡️', '⚡', '🔭'] : ['⚙️', '🌡️', '⚡', '⚛️'];
    const ACH_TITLES = OGE ? ['Знаток понятий', 'Механик', 'Теплотехник', 'Электрик', 'Оптик'] : ['Механик', 'Термодинамик', 'Электрик', 'Квантовик'];
    window.achCtx = () => {
      const p = prog(), log = window.tgLog;
      if (!p || !log) return null;
      const ks = kimStats(p, log);
      return { exam: EXAM, p, log, rv: window.tgReveals || [], byId, bank, lessons: allLessons,
        kimDone: Object.keys(KP).filter(k => ks[k].state === 'done').length,
        groups: PROGRESS_GROUPS.map((g, i) => {
          const ts = bank.filter(t => g.sections.includes(t.section));
          return { name: g.name, title: ACH_TITLES[i], icon: ACH_ICONS[i], total: ts.length, solved: ts.filter(t => p[t.id] && p[t.id].ok > 0).length };
        }) };
    };
    // для teacher.js: готовность ученика по номерам КИМ тем же правилом, что в «Моём прогрессе»
    // ex — экзамен ученика ('ЕГЭ' или 'ОГЭ', у 9 класса — ОГЭ), по умолчанию ЕГЭ
    window.bankStats = { kimStats: (p, log, ex) => kimStats(p, log, ex || 'ЕГЭ'), topics: topicsBy['ЕГЭ'], topicsBy, byId, KIM_MIN_SOLVED,
      KIM_NEED: (k, ex) => KIM_NEED(k, ex || 'ЕГЭ'), KIM_MIN_ACC, KIM_WINDOW, KIM_STALE_DAYS };
    // для hw.js: показать задачи ДЗ списком и узнать, решена ли задача
    window.bankView = {
      show(title, ids, plain) { view = { title, ids, plain }; apply(); $('viewbar').scrollIntoView({ behavior: 'smooth' }); },
      solved: id => !!(prog() && prog()[id] && prog()[id].ok > 0),
      has: id => !!byId[id],
      task: id => byId[id],
      // для lesson.js: карточки задач ДЗ урока (задачи банка и свои задачи урока) — те же, что в банке
      cards: tasks => tasks.map(t => card({ ...t, kim: t.kim ?? '' })),
    };
    document.dispatchEvent(new CustomEvent('bank-ready'));
  }

  // пробные варианты наверху: решённые (история пробников в этом браузере, exam.js) отмечены лучшим тестовым баллом
  function markExams() {
    let hist = [];
    try { hist = JSON.parse(localStorage.getItem(OGE ? 'exams_oge' : 'exams')) || []; } catch (e) { return; }
    const best = {};
    hist.forEach(e => { if (e.n) best[e.n] = Math.max(best[e.n] ?? 0, e.score); });
    document.querySelectorAll('#exams-top [data-v]').forEach(a => {
      const b = best[a.dataset.v];
      if (b === undefined) return;
      a.classList.add('done');
      a.title = OGE ? `решён: отметка ${ogeMark(b)}` : `решён: ${testScore(b)} тестовых`;
      a.insertAdjacentHTML('beforeend', `<small>${OGE ? `«${ogeMark(b)}»` : testScore(b)}</small>`);
    });
  }

  // переключатель «ЕГЭ / ОГЭ»: выбор запоминается, страница открывается заново уже по другому экзамену
  function setupExamSwitch() {
    document.querySelectorAll('#exam-switch [data-exam]').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.exam === EXAM));
      b.addEventListener('click', () => {
        if (b.dataset.exam === EXAM) return;
        window.switchExam(b.dataset.exam);
      });
    });
    $('exam-title').textContent = EXAM;
    document.title = document.title.replace('ЕГЭ', EXAM);
    // пробники ОГЭ — та же страница exam.html с #oge в адресе
    if (OGE) {
      const box = $('exams-top');
      box.setAttribute('aria-label', 'Пробные варианты ОГЭ');
      box.querySelector('h2').textContent = 'Пробные варианты ОГЭ';
      box.querySelectorAll('a.vbtn').forEach(a => { a.href = a.getAttribute('href').replace('#', '#oge&'); });
    }
  }

  setupExamSwitch();
  markExams();
  init();
})();

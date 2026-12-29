// Кабинет учителя (вкладка видна только учителю из TEACHER_IDS). Данные — одним запросом action "teacher":
// ДЗ учителя и результаты по каждой паре «ДЗ — ученик», ученики, их журналы ответов и подсказок, итоги пробников.
// Три вида:
// «Проверка» — ответы на 2 часть, ждущие балла учителя: ученик → ДЗ → задача (номер в ДЗ, условие, ответ, решение, балл).
// «Ученики» — сводка по выбранным ученикам (какие номера КИМ и темы проваливаются) и список учеников;
//   у раскрытого ученика всё о нём: готовность по 26 номерам, проблемные темы, все его ДЗ (от учителя и уроков),
//   пробники, сколько ответов 2 части ждёт проверки, правка имени и «Мои ученики».
//   Балл учителя важнее самооценки: в таблицах ДЗ задача с неполным баллом учителя — нерешённая.
// «Задания» — ДЗ учителя (новые сверху), потом ДЗ уроков в порядке курса; у каждого таблица учеников с отметками по задачам.
// «Ошибки» — сообщения учеников об ошибках в задачах (кнопка «⚠ Ошибка в задаче»), кнопка «Исправлено».
// Фильтр по классу, «Мои / Остальные» и поиск (фамилия или название задания) общие для обоих видов.
// «Мои ученики» — открывшие личную ссылку учителя или его ДЗ либо отмеченные вручную; остальные — в «Остальных».
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').toLowerCase().replace(/ё/g, 'е');
  const day = s => new Date(s).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  const month = s => { const m = new Date(s).toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' }).replace(' г.', ''); return m[0].toUpperCase() + m.slice(1); };
  const pctOf = (a, b) => b ? Math.round(100 * a / b) : 0;
  const name = s => [s.last_name, s.first_name].filter(Boolean).join(' ') || 'Без имени';
  const tg = () => window.Telegram && window.Telegram.WebApp;
  const { credit, testScore, ogeMark, KIM_POINTS, hwStars, starsText, lessonHwResult, lessonHwIds, cleanSolved, hwExam, examBadge, gradeExam, OGE_POINTS, examTrend } = window.taskRender;
  // фильтр «ЕГЭ и ОГЭ / Только ЕГЭ / Только ОГЭ» (запоминается): ученики по классу (9 — ОГЭ), ДЗ по задачам или уроку
  const exSel = () => $('t-exam').value;
  const lessonExam = L => L.exam || 'ЕГЭ';
  const itemExam = x => x.L ? lessonExam(x.L) : hwExam(x.ids);
  const exOk = ex => !exSel() || !ex || ex === exSel();
  const exCls = ex => ex === 'ОГЭ' ? 'ex-o' : 'ex-e';
  // звёзды ученика за ДЗ (help есть у результатов, только когда функция уже обновлена)
  // ДЗ урока дополнили, а ученик сделал его раньше: отметки по всем задачам, а счёт по старому составу —
  // r.n задач, из них решено r.k, звёзды r.st (lessonResult)
  const starsOf = (r, n) => r.st ?? hwStars(n, r.ok.length, (r.help || []).length);
  const okOf = r => r.k ?? r.ok.length;
  const allDone = (r, n) => okOf(r) >= (r.n || n);
  // номера КИМ и максимум первичного балла по экзамену ученика: ЕГЭ — 26 заданий (45 б.), ОГЭ — 22 (39 б.)
  const KP = ex => ex === 'ОГЭ' ? OGE_POINTS : KIM_POINTS;
  const KIMS_OF = ex => Object.keys(KP(ex));
  const MAX_OF = ex => ex === 'ОГЭ' ? 39 : 45;
  const forecast = (ex, p) => ex === 'ОГЭ' ? `«${ogeMark(p)}»` : `${testScore(p)} тб`;
  // экзамен ученика: по классу из анкеты (9 — ОГЭ, как gradeExam), без класса — по тому, каких задач больше в его журнале
  function examOf(s, log) {
    if (/\d/.test(s.grade || '')) return gradeExam(s.grade);
    const B = window.bankStats;
    let oge = 0;
    (log || []).forEach(([t]) => { const x = B && B.byId[t]; if (x && x.exam === 'ОГЭ') oge++; });
    return oge * 2 > (log || []).length && oge ? 'ОГЭ' : 'ЕГЭ';
  }

  // постоянные пробные варианты: номер варианта узнаём по составу задач
  let variantOf = {};
  ['exams/variants.json', 'exams/variants_oge.json'].forEach(f => fetch(f, { cache: 'no-cache' }).then(r => r.json())
    .then(vs => { vs.forEach(v => { variantOf[v.ids.join()] = v.n; }); }).catch(() => {}));
  // пробник ОГЭ узнаём по числу заданий (22); его итог — отметка, а не тестовый балл
  // у пробника, внесённого учителем (миграция 014), экзамен записан в kind
  const isOgeExam = e => e.kind ? e.kind === 'ОГЭ' : (e.task_ids || []).length === 22;
  const isExt = e => e.source === 'ext';
  const examRes = e => isOgeExam(e) ? `ОГЭ «${ogeMark(e.score)}»` : `${testScore(e.score)}`;
  // уроки (для ДЗ уроков): грузит lesson.js
  let lessons = null, lessonsAsked = false;
  function loadLessons() {
    if (lessonsAsked) return;
    lessonsAsked = true;
    (window.lessonsLoad || fetch('out/lessons.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => []))
      .then(L => { lessons = (L || []).filter(l => (l.hw || []).length); if (data) render(); });
  }
  let firstLoad = true, data = null, loading = false, viewMode = 'students', openId = null, confirmDel = null, who = null, editId = null, sumOpen = false;
  let exFormId = null; // у какого ученика открыта форма «Добавить пробник»
  const BOT = 'physics_is_phun_bot';

  // ---- вкладка «Кабинет учителя» (сами вкладки переключает app.js) ----
  const setTab = t => window.setTab(t);
  document.addEventListener('tab', e => { if (e.detail === 'teacher' && !data) load(); });

  function showTabs() {
    if (!window.tgTeacher) return;
    document.querySelector('#tabs [data-tab="teacher"]').hidden = false;
  }
  document.addEventListener('tg-progress', showTabs);
  document.addEventListener('tg-hw', showTabs);

  // код личной ссылки учителя — для ссылок на уроки (lesson.js); без загрузки всего кабинета, если он ещё не открыт
  let invP = null;
  const fetchT = () => invP || (invP = window.tgApi ? window.tgApi('teacher').then(r => { if (!r) invP = null; return r; }) : Promise.resolve(null));
  window.teacherInvite = () => data ? Promise.resolve(data.invite) : fetchT().then(r => r && r.invite);
  // для «Задать как ДЗ» (hw.js, lesson.js): свои ученики (если своих ещё нет — все) с группами
  window.teacherRoster = () => (data ? Promise.resolve(data) : fetchT()).then(r => {
    if (!r) return null;
    const mine = Array.isArray(r.mine) ? new Set(r.mine.map(String)) : r.mine instanceof Set ? r.mine : null;
    const gr = r.groups || {};
    const list = r.students.filter(s => !mine || !mine.size || mine.has(String(s.tg_id)))
      .map(s => ({ tg_id: s.tg_id, name: name(s), grade: s.grade || '', grp: gr[s.tg_id] || '' }));
    return { students: list, groups: r.groups !== null && r.groups !== undefined };
  });

  function load() {
    if (loading || !window.tgApi) return;
    loading = true;
    window.tgApi('teacher').then(r => {
      loading = false;
      if (!r) { $('t-body').innerHTML = '<p class="status">Не удалось загрузить. Попробуйте открыть вкладку ещё раз.</p>'; return; }
      data = r;
      loadLessons();
      data.byId = Object.fromEntries(r.students.map(s => [s.tg_id, s]));
      data.exams = r.exams || [];
      data.logs = r.logs || {};
      data.rlogs = r.rlogs || {};
      // ответы на 2 часть: {tg_id: [[task_id, ответ, свой балл, балл учителя, максимум, время], ...]}; null — нет таблицы part2
      data.p2 = r.p2 || null;
      // mine: null — таблицы своих учеников ещё нет, тогда показываем всех
      data.mine = Array.isArray(r.mine) ? new Set(r.mine.map(String)) : null;
      // группы своих учеников {tg_id: группа}; null — нет колонки grp (миграция 010)
      data.groups = r.groups || null;
      if (who === null) who = data.mine && data.mine.size ? 'mine' : 'all';
      if (firstLoad) { firstLoad = false; if (data.p2 && studentsShown().some(x => waitOf(x.tg_id).length)) viewMode = 'check'; }
      fillGrades();
      fillWho();
      renderInvite();
      render();
    });
  }
  // новое ДЗ задано — при следующем открытии вкладки данные загрузятся заново
  document.addEventListener('hw-changed', () => { data = null; invP = null; if (!$('teacher').hidden) load(); });

  function fillGrades() {
    const sel = $('t-grade'), cur = sel.value;
    const grades = [...new Set(data.students.map(s => s.grade).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru', { numeric: true }));
    const groups = [...new Set(Object.values(data.groups || {}))].sort((a, b) => a.localeCompare(b, 'ru', { numeric: true })).map(g => 'g:' + g);
    sel.innerHTML = '<option value="">Все классы</option>' + grades.map(g => `<option value="${esc(g)}">${esc(g)}</option>`).join('') +
      (groups.length ? `<optgroup label="Группы">${groups.map(g => `<option value="${esc(g)}">${esc(g.slice(2))}</option>`).join('')}</optgroup>` : '');
    sel.value = grades.includes(cur) || groups.includes(cur) ? cur : '';
  }

  // ---- свои ученики и остальные ----
  const isMine = s => !!data.mine && data.mine.has(String(s.tg_id));
  const whoOk = s => !data.mine || who === 'all' || (who === 'mine') === isMine(s);
  function fillWho() {
    const sel = $('t-who');
    sel.hidden = !data.mine;
    if (!data.mine) return;
    const n = data.students.filter(isMine).length;
    sel.innerHTML = `<option value="mine">Мои ученики (${n})</option><option value="other">Остальные (${data.students.length - n})</option>` +
      `<option value="all">Все (${data.students.length})</option>`;
    sel.value = who;
  }
  const inviteLink = () => `https://t.me/${BOT}?startapp=t_${data.invite}`;
  function renderInvite() {
    const box = $('t-invite');
    box.hidden = !(data.mine && data.invite);
    if (box.hidden) return;
    box.innerHTML = `<span class="small">Ваша ссылка для учеников: кто откроет её, попадёт в «Мои ученики». Кто открыл ваше ДЗ, попадает туда сам.</span>
      <span class="hwa"><button class="btn" type="button" data-inv="share">Отправить ссылку</button>
      <button class="btn" type="button" data-inv="copy">Скопировать</button></span>`;
  }
  $('t-invite').addEventListener('click', e => {
    const b = e.target.closest('[data-inv]');
    if (!b) return;
    const url = inviteLink(), t = tg();
    if (b.dataset.inv === 'share' && t && t.openTelegramLink) {
      t.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent('Задачи ЕГЭ по физике: банк, пробники и ДЗ')}`);
      return;
    }
    const done = () => { b.textContent = 'Скопировано'; setTimeout(() => { b.textContent = 'Скопировать'; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, () => prompt('Ссылка:', url));
    else prompt('Ссылка:', url);
  });
  // под учеником: исправить имя (форма) и «мои ученики»
  function myBtn(s) {
    const edit = editId === String(s.tg_id)
      ? `<div class="t-edit"><input id="te-last" placeholder="Фамилия" maxlength="50" value="${esc(s.last_name)}">
          <input id="te-first" placeholder="Имя" maxlength="50" value="${esc(s.first_name)}">
          <input id="te-grade" placeholder="Класс" maxlength="10" value="${esc(s.grade)}">
          <span class="hwa"><button class="btn" type="button" data-act="name-save">Сохранить</button>
          <button class="btn" type="button" data-act="name-no">Отмена</button></span></div>`
      : `<p class="hwa"><button class="btn" type="button" data-act="name-edit">✎ Изменить имя и класс</button></p>`;
    return edit + myBtnMine(s);
  }
  function saveName(tgId) {
    const v = id => $(id).value.trim();
    const body = { tg_id: Number(tgId), last_name: v('te-last'), first_name: v('te-first'), grade: v('te-grade') };
    const t = tg(), say = m => (t && t.showAlert ? t.showAlert(m) : alert(m));
    if (!body.last_name && !body.first_name) { say('Укажите фамилию или имя.'); return; }
    window.tgApi('student_set', body).then(r => {
      if (!r || !r.student) { say('Не получилось сохранить. Если не помогает, обновите код функции в Supabase.'); return; }
      Object.assign(data.byId[tgId] || {}, r.student);
      editId = null;
      fillGrades();
      render();
    });
  }
  function myBtnMine(s) {
    if (!data.mine) return '';
    // группа для групповых занятий: по ней удобно задавать ДЗ сразу нескольким ученикам
    const names = [...new Set(Object.values(data.groups || {}))].sort((a, b) => a.localeCompare(b, 'ru', { numeric: true }));
    const grp = data.groups ? `<p class="hwa t-grp"><label>Группа <input data-grp list="t-grp-list" maxlength="40" placeholder="например, «Группа ср 18:00»"
        value="${esc(data.groups[s.tg_id] || '')}"></label><button class="btn" type="button" data-act="grp-save">Сохранить</button>
        <datalist id="t-grp-list">${names.map(g => `<option value="${esc(g)}">`).join('')}</datalist></p>` : '';
    return grp + (isMine(s)
      ? `<p class="hwa"><span class="cnt">Ваш ученик</span> <button class="btn" type="button" data-act="my-off">Убрать из моих</button></p>`
      : `<p class="hwa"><button class="btn" type="button" data-act="my-on">Добавить в мои ученики</button></p>`);
  }
  function saveGroup(tgId, el) {
    const grp = el.value.trim();
    window.tgApi('my_group', { tg_id: Number(tgId), grp }).then(r => {
      if (!r) { const t = tg(); if (t && t.showAlert) t.showAlert('Не получилось сохранить, попробуйте ещё раз.'); return; }
      if (grp) data.groups[tgId] = grp; else delete data.groups[tgId];
      data.mine.add(String(tgId));
      invP = null;
      fillGrades();
      fillWho();
      render();
    });
  }
  function setMine(tgId, on) {
    window.tgApi('my_set', { tg_id: Number(tgId), on }).then(r => {
      if (!r) { const t = tg(); if (t && t.showAlert) t.showAlert('Не получилось сохранить, попробуйте ещё раз.'); return; }
      if (on) data.mine.add(String(tgId)); else data.mine.delete(String(tgId));
      fillWho();
      render();
    });
  }
  function emptyWho() {
    return who === 'mine'
      ? '<p class="status">В «Моих учениках» пока никого. Отправьте ученикам свою ссылку (она выше) или добавьте их из «Остальных».</p>'
      : '<p class="status">Ничего не нашлось.</p>';
  }

  // ученики ДЗ (с учётом фильтра класса) и их результат
  const lessonOfHw = hw => (window.lessonByHw ? window.lessonByHw(hw.task_ids, hw.title) : null);
  function hwRows(hw) {
    const res = data.results[hw.id] || {}, g = $('t-grade').value;
    // ДЗ, заданное из урока, считаем как ДЗ урока: по всем ответам, прогресс общий с уроком
    const L = lessonOfHw(hw);
    return Object.keys(res).map(id => ({ s: data.byId[id] || { tg_id: id }, r: L ? lessonResult(id, L) : fixR(id, hw.task_ids, res[id], Date.parse(hw.created_at) / 1000) }))
      .filter(x => !g || x.s.grade === g)
      .sort((a, b) => (a.s.grade || '').localeCompare(b.s.grade || '', 'ru', { numeric: true }) || name(a.s).localeCompare(name(b.s), 'ru'));
  }

  function bar(p) { return `<div class="bar"><span style="width:${p}%"></span></div>`; }

  // ---- 2 часть: ответ ученика, его балл и балл учителя ----
  const has = x => x !== null && x !== undefined;
  const p2List = sid => (data.p2 && data.p2[sid]) || [];
  const p2Get = (sid, t) => p2List(sid).find(e => e[0] === t);
  // балл учителя важнее самооценки: полный — задача решена, неполный — нет
  function fixR(sid, ids, r, since) {
    const out = { ok: [...r.ok], bad: [...r.bad], retry: [...(r.retry || [])], help: [...(r.help || [])], part: [] };
    // 1 часть на 2 балла: нет верного ответа, но был ответ с одной ошибкой — «частично» (журнал с ответами — новая функция)
    const task = window.bankStats && window.bankStats.byId, lg = data.logs[sid] || [];
    out.bad.forEach(t => { if (!out.part.includes(t) && task && task[t] && lg.some(e => e[0] === t && !e[1] && e[3] && (since === undefined || e[2] >= since)
      && window.taskRender.isPartial(task[t], e[3]))) out.part.push(t); });
    // пересдача: задача, перерешанная без подсказки через RETRY_DAYS, уже не «с подсказкой» (сервер этого не знает)
    if (since !== undefined && data.rlogs[sid]) out.help = out.help.filter(t => !cleanSolved(t, data.logs[sid] || [], data.rlogs[sid], since));
    ids.forEach(t => {
      const e = p2Get(sid, t);
      if (!e || !has(e[3])) return;
      const drop = k => { out[k] = out[k].filter(x => x !== t); };
      if (e[3] === e[4]) { drop('bad'); if (!out.ok.includes(t)) out.ok.push(t); }
      else { drop('ok'); drop('retry'); drop('help'); if (!out.bad.includes(t)) out.bad.push(t); if (e[3] > 0) out.part.push(t); }
    });
    return out;
  }
  // в карточке ученика — только сколько ждёт проверки; проверка во вкладке «Проверка»
  function p2Note(s) {
    const w = waitOf(s.tg_id).length;
    return w ? `<p class="small"><b class="waitc">2 часть: не проверено ${w}</b> <button class="btn" type="button" data-act="go-check">Проверить</button></p>` : '';
  }
  // marks — пометки пером на фото решения (из просмотра фото); без них прежние пометки не трогаются
  function gradeP2(sid, task, score, marks) {
    const body = { tg_id: Number(sid), task_id: task, score };
    if (marks !== undefined) body.marks = marks;
    return window.tgApi('p2_grade', body).then(r => {
      if (!r) {
        const t = tg();
        if (marks === undefined && t && t.showAlert) t.showAlert('Не получилось сохранить балл. Если не помогает, обновите код функции в Supabase.');
        return false;
      }
      const e = p2Get(sid, task);
      // задача пробника: сервер поменял итог последнего пробника с ней (examAdjust) — то же здесь, до перезагрузки
      if (e && /\(пробник\)\s*$/.test(e[1])) {
        const d = score - (has(e[3]) ? e[3] : has(e[2]) ? e[2] : 0);
        const ex = data.exams.filter(x => String(x.tg_id) === String(sid) && (x.task_ids || []).includes(task))
          .sort((a, b) => Date.parse(b.finished_at) - Date.parse(a.finished_at))[0];
        if (ex && d) { ex.p2 = Math.max(0, Math.min(17, ex.p2 + d)); ex.score = ex.p1 + ex.p2; }
      }
      if (e) { e[3] = score; if (marks !== undefined) e[7] = marks; }
      (data.logs[sid] || (data.logs[sid] = [])).unshift([task, score === e[4] ? 1 : 0, Math.floor(Date.now() / 1000)]);
      render();
      return true;
    });
  }
  // фото решения во весь экран: перо, ластик и балл внизу
  function checkPhotos(sid, task) {
    const e = p2Get(sid, task), s = data.byId[sid];
    if (!e || !e[6]) return;
    window.p2Photo.view({ photos: e[6], marks: e[7], edit: true, max: e[4], score: has(e[3]) ? e[3] : null,
      title: s ? name(s) : '', onScore: (g, marks) => gradeP2(sid, task, g, marks) });
  }

  // ---- вид «Проверка»: ответы на 2 часть, которые ждут балла учителя ----
  // ученик → его ДЗ (от учителя, урок или пробник) → задачи с номером в ДЗ, условием, ответом, решением и кнопками балла
  const taskOf = id => (window.bankStats && window.bankStats.byId[id])
    || (lessons || []).reduce((f, L) => f || (L.tasks || []).find(t => t.id === id), null);
  const waitOf = sid => p2List(sid).filter(e => !has(e[3]));
  const waitCount = () => !data ? 0 : studentsShown().reduce((a, s) => a + waitOf(s.tg_id).length, 0);
  // куда относится ответ: последнее ДЗ учителя с этой задачей, иначе урок, иначе пробник или банк
  function placeOf(sid, e) {
    const t = e[0];
    if (/\(пробник\)\s*$/.test(e[1])) return { key: 'exam', title: 'Пробник', ids: null };
    const hw = data.homework.filter(h => h.task_ids.includes(t) && data.results[h.id] && data.results[h.id][sid])
      .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))[0];
    if (hw) return { key: 'h' + hw.id, title: `${hw.title} (ДЗ от ${day(hw.created_at)})`, ids: hw.task_ids };
    const L = (lessons || []).find(x => x.hw.includes(t));
    if (L) return { key: 'l' + (L.id || L.topic), title: lessonName(L), ids: L.hw };
    return { key: 'bank', title: 'Задачи из банка', ids: null };
  }
  const shortDate = ts => new Date(ts * 1000).toLocaleDateString('ru-RU', { day: 'numeric', month: 'numeric' });
  const checkOpen = new Set(), shownSol = new Set();
  let checkedOpen = false;
  function checkItem(sid, e, place) {
    const [t, a, self, tch, max, ts] = e, task = taskOf(t), R = window.taskRender;
    const n = place.ids ? place.ids.indexOf(t) + 1 : 0;
    const cond = task ? R.conditionHtml(task) : null, key = sid + '|' + t;
    return `<div class="q-item" data-task="${esc(t)}">
      <div class="q-head">${n ? `<span class="chip num">№ ${n} из ${place.ids.length}</span>` : ''}${task ? `<span class="chip kim">КИМ ${task.kim}</span>` : ''}<span class="cnt">сдано ${shortDate(ts)}</span></div>
      ${cond ? `<div class="cond">${cond.html}</div>${cond.rest.length ? `<div class="figs">${cond.rest.map(src => `<img src="${src}" alt="Рисунок к задаче">`).join('')}</div>` : ''}` : `<p class="muted small">Задачи ${esc(t)} больше нет в банке.</p>`}
      <div class="q-ans"><b>Ответ ученика</b>${esc(a.replace(/\s*\(пробник\)\s*$/, '')) || '—'}</div>
      ${e[6] && e[6].length && window.p2Photo ? `<div class="q-ph"><span class="p2-ths">${window.p2Photo.thumbs(e[6], e[7])}</span>
        <button class="btn hint" type="button" data-act="p2ph">✏ Проверить фото (${e[6].length})</button></div>` : ''}
      ${task && R.hasSol(task) ? `<details class="q-sol" data-key="${esc(key)}" data-task="${esc(t)}"${shownSol.has(key) ? ' open' : ''}><summary>Решение</summary><div class="cond">${task.solution ? R.solutionHtml(task) : ''}</div></details>` : ''}
      <div class="q-row"><span class="cnt">Сам поставил: ${has(self) ? `<b>${self} из ${max}</b>` : 'не поставил'}. Ваш балл:</span>${Array.from({ length: max + 1 }, (_, g) =>
        `<button class="btn" type="button" data-act="p2g" data-score="${g}" aria-pressed="${tch === g}">${g}</button>`).join('')}</div></div>`;
  }
  function renderCheck(q) {
    if (!data.p2) return '<p class="status">Проверка заработает, когда в Supabase будет выполнен 008_part2.sql и обновлён код функции.</p>';
    const studs = studentsShown().filter(s => !q || norm(name(s)).includes(q));
    const groups = studs.map(s => ({ s, list: waitOf(s.tg_id).sort((a, b) => a[5] - b[5]) })).filter(x => x.list.length);
    // раскрыт хотя бы один ученик: проверили последнего у раскрытого — раскрывается следующий
    if (groups.length && !groups.some(x => checkOpen.has(String(x.s.tg_id)))) checkOpen.add(String(groups[0].s.tg_id));
    const body = groups.map(({ s, list }) => {
      const sid = String(s.tg_id), parts = {};
      list.forEach(e => { const pl = placeOf(sid, e); (parts[pl.key] || (parts[pl.key] = { pl, items: [] })).items.push(e); });
      Object.values(parts).forEach(p => { if (p.pl.ids) p.items.sort((a, b) => p.pl.ids.indexOf(a[0]) - p.pl.ids.indexOf(b[0])); });
      return `<details class="t-item q-st" data-id="s${esc(sid)}"${checkOpen.has(sid) ? ' open' : ''}>
        <summary><b>${esc(name(s))}${s.grade ? `, ${esc(s.grade)}` : ''}</b><span class="cnt">не проверено ${list.length}</span></summary>
        ${Object.values(parts).map(p => `<div class="q-hw"><h4>${esc(p.pl.title)}</h4>${p.items.map(e => checkItem(sid, e, p.pl)).join('')}</div>`).join('')}</details>`;
    }).join('');
    // недавно проверенные: можно поправить балл
    const done = studs.flatMap(s => p2List(s.tg_id).filter(e => has(e[3])).map(e => ({ s, e }))).sort((a, b) => b.e[5] - a.e[5]).slice(0, 20);
    const doneHtml = done.length ? `<details class="q-done" id="q-done"${checkedOpen ? ' open' : ''}><summary>Проверенные (последние ${done.length})</summary>${done.map(({ s, e }) => {
      const pl = placeOf(String(s.tg_id), e);
      return `<div class="t-item" data-id="s${esc(s.tg_id)}"><p class="small"><b>${esc(name(s))}</b> · ${esc(pl.title)}</p>${checkItem(String(s.tg_id), e, pl)}</div>`;
    }).join('')}</details>` : '';
    return (body || '<p class="status">Всё проверено. Новые ответы на задачи 2 части появятся здесь, когда ученики их сдадут.</p>') + doneHtml;
  }

  // ученики ДЗ и их отметки по задачам: клетки с номером задачи переносятся по строкам (на телефоне не уходят за край)
  function marksTable(ids, rows, note) {
    if (!rows.length) return `<p class="muted small">${note}</p>`;
    const n = ids.length;
    // клетка задачи: [класс, подсказка, значок после номера]; для 2 части — балл учителя или самооценка с «?»
    const cell = (sid, r, t) => {
      const e = p2Get(sid, t);
      if (e && has(e[3])) return [e[3] === e[4] ? 'ok' : e[3] ? 'part' : 'bad', `балл учителя ${e[3]} из ${e[4]}`, `: ${e[3]} б`];
      if (e) return [has(e[2]) && e[2] > 0 && e[2] < e[4] ? 'wait part' : 'wait', `${has(e[2]) ? `самооценка ${e[2]} из ${e[4]}, ` : ''}ждёт проверки`, `: ${has(e[2]) ? e[2] : ''}?`];
      return (r.help || []).includes(t) ? ['help', 'решена после подсказки или ответа', '💡']
        : (r.retry || []).includes(t) ? ['retry', 'решена после ошибки', ' ✓']
        : r.ok.includes(t) ? ['ok', 'решена сам с первой попытки', ' ✓']
        : r.bad.includes(t) ? ['bad', 'только неверные ответы', ' ✗'] : ['', 'не решал', ''];
    };
    return `<div class="hwr-list">${rows.map(({ s, r }) => { const st = starsOf(r, n); return `<div class="hwr-st">
        <p class="hwr-name"><b>${esc(name(s))}${s.grade ? `, ${esc(s.grade)}` : ''}</b> <span class="cnt wrap">${okOf(r)}/${r.n || n}${st ? ` <span class="stars">${starsText(st)}</span>` : ''}</span></p>
        <span class="mks">${ids.map((t, i) => { const [c, tt, x] = cell(s.tg_id, r, t);
          return `<span class="${c}" title="№ ${i + 1}: ${tt}">${i + 1}${x}</span>`; }).join('')}</span></div>`; }).join('')}</div>
      <p class="muted small"><b class="okc">✓</b> сам с первой попытки, <b class="retryc">✓</b> после ошибки, 💡 после подсказки или показанного ответа, ✗ только неверные ответы, оранжевый — решена частично (балл меньше полного), серый номер — не решал. У задач 2 части — балл учителя, а до проверки самооценка ученика со знаком «?». Звёзды по доле решённого: 3 от 90%, 2 от 60%, 1 от 30%; задача после подсказки или ответа считается за половину.</p>`;
  }

  // порядок ДЗ: сначала обычные ДЗ (новые первыми), потом ДЗ уроков (и заданные из урока) в порядке курса
  const lessonIdx = x => { const L = x.L || (x.hw && window.lessonByHw ? window.lessonByHw(x.hw.task_ids, x.hw.title) : null);
    return L ? (lessons || []).findIndex(y => y.topic === L.topic) : -1; };
  const byLessonOrder = (a, b) => { const i = lessonIdx(a), j = lessonIdx(b);
    return (i >= 0) - (j >= 0) || (i >= 0 ? i - j : b.key - a.key); };
  // ---- вид «Задания»: ДЗ учителя и ДЗ уроков одним списком ----
  function taskItems(q) {
    const studs = studentsShown(), qs = q ? studs.filter(s => norm(name(s)).includes(q)) : null;
    const byQ = rows => !qs || !qs.length ? rows : rows.filter(x => qs.includes(x.s));
    const okRow = x => whoOk(x.s);
    const hws = data.homework.map(hw => ({ id: hw.id, hw, title: hw.title, ids: hw.task_ids, sub: `ДЗ от ${day(hw.created_at)}`,
      rows: byQ(hwRows(hw).filter(okRow)), key: Date.parse(hw.created_at) / 1000 }));
    const les = (lessons || []).map(L => {
      const rows = byQ(studs.map(s => ({ s, r: lessonResult(s.tg_id, L) })).filter(x => touched(x.r)));
      const last = Math.max(0, ...rows.map(x => { const set = new Set(L.hw), e = (data.logs[x.s.tg_id] || []).find(y => set.has(y[0])); return e ? e[2] : 0; }));
      return { id: 'l' + (L.id || L.topic), L, title: lessonName(L), ids: L.hw, sub: 'ДЗ урока', rows, key: last };
    }).filter(x => x.rows.length);
    return hws.concat(les)
      .map(x => ({ ...x, ex: itemExam(x) })).filter(x => exOk(x.ex))
      .filter(x => !q || (qs && qs.length && x.rows.length) || norm(x.title).includes(q))
      .sort(byLessonOrder);
  }
  function renderTasks(q) {
    const list = taskItems(q);
    if (!list.length) return data.homework.length || (lessons || []).length
      ? '<p class="status">Ничего не нашлось. Свои ДЗ задаются из подборки в банке кнопкой «Задать как ДЗ».</p>'
      : '<p class="status">Заданий пока нет. Соберите подборку в банке и нажмите «Задать как ДЗ».</p>';
    return `<ul class="t-list">${list.map(x => {
      const n = x.ids.length, full = x.rows.filter(y => allDone(y.r, n)).length;
      const avg = x.rows.length ? Math.round(x.rows.reduce((a, y) => a + pctOf(okOf(y.r), y.r.n || n), 0) / x.rows.length) : 0;
      const open = openId === x.id;
      return `<li class="t-item ${exCls(x.ex)}${open ? ' open' : ''}" data-id="${esc(x.id)}">
        <button class="t-head" type="button" data-act="toggle" aria-expanded="${open}">
          <span class="t-title">${examBadge(x.ex)} <b>${esc(x.title)}</b> <span class="cnt">${x.sub} · задач ${n}</span></span>
          <span class="cnt">${x.hw ? 'открыли' : 'решают'} ${x.rows.length} · сделали всё ${full} · в среднем ${avg}%</span>${bar(avg)}
        </button>${open ? `<div class="t-detail">${marksTable(x.ids, x.rows, x.hw ? 'Ссылку ещё никто не открыл.' : 'Никто ещё не решал.')}${taskActions(x)}</div>` : ''}</li>`;
    }).join('')}</ul>`;
  }
  function taskActions(x) {
    if (x.L) return `<div class="hwa"><button class="btn" type="button" data-act="lesson-open">Открыть урок</button></div>`;
    const del = confirmDel === x.hw.id
      ? `<button class="btn danger" type="button" data-act="del-yes">Точно удалить</button><button class="btn" type="button" data-act="del-no">Отмена</button>`
      : `<button class="btn danger-o" type="button" data-act="del">Удалить ДЗ</button>`;
    return `<div class="hwa"><button class="btn" type="button" data-act="open">Открыть задачи</button>
      <button class="btn" type="button" data-act="share">Отправить ссылку</button>${del}</div>`;
  }

  // пробники ученика, новые сверху; isOgeExam — по числу заданий
  const exVal = (e, ex) => ex === 'ОГЭ' ? e.score : testScore(e.score);
  const examsOf = (s, ex) => data.exams.filter(e => String(e.tg_id) === String(s.tg_id) && isOgeExam(e) === (ex === 'ОГЭ'));
  const asTrend = e => ({ ts: Math.floor(Date.parse(e.finished_at) / 1000), score: e.score, graded: e.graded, p1: e.p1, p2: e.p2, ext: isExt(e), title: e.title });
  const has2 = e => Number.isInteger(e.p1) && Number.isInteger(e.p2);
  const exPlace = e => isExt(e) ? esc(e.title || 'не в приложении') : variantOf[(e.task_ids || []).join()] ? `вариант ${variantOf[(e.task_ids || []).join()]}` : 'случайный';
  // форма: пробник, написанный не в приложении (в школе, на курсах)
  function exForm(s, kind) {
    const today = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    return `<div class="t-edit t-exf" data-kind="${kind}">
      <label>Дата <input type="date" id="tx-date" value="${today}" max="${today}"></label>
      <label>Экзамен <select id="tx-kind"><option${kind === 'ЕГЭ' ? ' selected' : ''}>ЕГЭ</option><option${kind === 'ОГЭ' ? ' selected' : ''}>ОГЭ</option></select></label>
      <input id="tx-title" maxlength="60" placeholder="Где писали, например «Пробник в школе»">
      <span class="tx-pts"><label>Часть 1 <input id="tx-p1" type="number" inputmode="numeric" min="0"></label>
      <label>Часть 2 <input id="tx-p2" type="number" inputmode="numeric" min="0"></label>
      <label>или всего <input id="tx-sum" type="number" inputmode="numeric" min="0"></label></span>
      <span class="cnt" id="tx-res"></span>
      <span class="hwa"><button class="btn" type="button" data-act="ex-save">Сохранить</button>
      <button class="btn" type="button" data-act="ex-no">Отмена</button></span></div>`;
  }
  const exMax = kind => kind === 'ОГЭ' ? [23, 16] : [28, 17];
  // разбор формы: { body } или { err }
  function exRead(tgId) {
    const kind = $('tx-kind').value, [m1, m2] = exMax(kind);
    const num = id => { const v = $(id).value.trim(); return v === '' ? null : Number(v); };
    const p1 = num('tx-p1'), p2 = num('tx-p2'), sum = num('tx-sum');
    const ok = (v, m) => Number.isInteger(v) && v >= 0 && v <= m;
    const body = { tg_id: Number(tgId), kind, date: $('tx-date').value, title: $('tx-title').value.trim() };
    if (!/^\d{4}-\d{2}-\d{2}$/.test(body.date)) return { err: 'Укажите дату.' };
    if (p1 !== null || p2 !== null) {
      if (!ok(p1, m1) || !ok(p2 ?? 0, m2)) return { err: `Часть 1 — от 0 до ${m1}, часть 2 — от 0 до ${m2} первичных баллов.` };
      return { body: { ...body, p1, p2: p2 ?? 0 } };
    }
    if (!ok(sum, m1 + m2)) return { err: `Укажите баллы: по частям или всего (от 0 до ${m1 + m2} первичных).` };
    return { body: { ...body, score: sum } };
  }
  function exPreview() {
    const box = $('tx-res');
    if (!box) return;
    const kind = $('tx-kind').value, v = id => $(id).value.trim();
    const p = v('tx-p1') !== '' || v('tx-p2') !== '' ? Number(v('tx-p1') || 0) + Number(v('tx-p2') || 0) : v('tx-sum') !== '' ? Number(v('tx-sum')) : null;
    box.textContent = p === null || !Number.isFinite(p) ? '' : kind === 'ОГЭ' ? `${p} из 39 · отметка «${ogeMark(p)}»` : `${p} из 45 · ${testScore(p)} тестовых`;
  }
  function exSave(tgId) {
    const t = tg(), say = m => (t && t.showAlert ? t.showAlert(m) : alert(m));
    const r = exRead(tgId);
    if (r.err) { say(r.err); return; }
    window.tgApi('exam_ext_add', r.body).then(res => {
      if (!res || !res.exam) { say('Не получилось сохранить. Если не помогает: выполните в Supabase 014_exams_ext.sql и обновите код функции.'); return; }
      data.exams.push(res.exam);
      data.exams.sort((a, b) => Date.parse(b.finished_at) - Date.parse(a.finished_at));
      exFormId = null;
      render();
    });
  }
  function exDel(tgId, fin) {
    window.tgApi('exam_ext_del', { tg_id: Number(tgId), finished_at: fin }).then(res => {
      if (!res) { const t = tg(); if (t && t.showAlert) t.showAlert('Не получилось удалить, попробуйте ещё раз.'); return; }
      data.exams = data.exams.filter(e => !(String(e.tg_id) === String(tgId) && e.finished_at === fin));
      render();
    });
  }
  // динамика по экзамену ученика (линия баллов) и список всех его пробников (и ЕГЭ, и ОГЭ), внесённые учителем — с «×»
  function studentExams(s, kind) {
    const es = data.exams.filter(e => String(e.tg_id) === String(s.tg_id));
    const mine = examsOf(s, kind), other = kind === 'ОГЭ' ? 'ЕГЭ' : 'ОГЭ', theirs = examsOf(s, other);
    const trend = (mine.length ? examTrend(mine.map(asTrend), kind === 'ОГЭ') : '') +
      (theirs.length ? `${mine.length ? `<p class="small">${other}:</p>` : ''}${examTrend(theirs.map(asTrend), other === 'ОГЭ')}` : '');
    const form = exFormId === String(s.tg_id) ? exForm(s, kind)
      : `<p class="hwa"><button class="btn" type="button" data-act="ex-add">+ Пробник не в приложении</button></p>`;
    return `<h4 class="t-h">Пробники</h4>${trend}${es.length ? `<ul class="t-sub">${es.map(e => `<li><span>${day(e.finished_at)}, ${exPlace(e)}${e.graded ? '' : ' <span class="cnt">вторая часть не оценена</span>'}${isExt(e)
        ? ` <button class="btn x" type="button" data-act="ex-del" data-fin="${esc(e.finished_at)}" title="Удалить" aria-label="Удалить">×</button>` : ''}</span>
      <span class="cnt">${isOgeExam(e) ? `ОГЭ, отметка <b>${ogeMark(e.score)}</b> · ${e.score} из 39` : `<b>${testScore(e.score)}</b> тб · ${e.score} перв.`}${has2(e) ? ` (${e.p1} + ${e.p2})` : ''}</span>${bar(isOgeExam(e) ? Math.round(e.score / 39 * 100) : testScore(e.score))}</li>`).join('')}</ul>` : ''}${form}`;
  }

  // ---- прогресс: те же правила освоения номера, что у ученика в «Моём прогрессе» (app.js) ----
  // по журналу ответов ученика: готовность по номерам, прогноз балла и темы, где много ошибок
  function studentStats(s) {
    const B = window.bankStats, log = data.logs[s.tg_id] || [], ex = examOf(s, log);
    const p = {}, tp = {};
    log.forEach(e => {
      const [t, ok] = e;
      const r = p[t] || (p[t] = { n: 0, ok: 0 });
      r.n++; if (ok) r.ok++;
      const task = B.byId[t];
      if (!task) return;
      // доля верных по теме: частично верный ответ — половина
      const x = tp[task.topic] || (tp[task.topic] = { n: 0, ok: 0 });
      x.n++; x.ok += credit(e, task);
    });
    const ks = B.kimStats(p, log, ex);
    const done = KIMS_OF(ex).filter(k => ks[k].state === 'done');
    const primary = done.reduce((a, k) => a + KP(ex)[k], 0);
    const weak = Object.entries(tp).filter(([, x]) => x.n >= WEAK_MIN && x.ok / x.n < WEAK_ACC)
      .sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).slice(0, 5);
    return { ex, log, ks, done: done.length, primary, weak, tp, solved: Object.values(p).filter(r => r.ok).length, last: log.length ? log[0][2] : 0 };
  }
  // тема «проблемная», если по ней не меньше WEAK_MIN ответов и верных меньше WEAK_ACC
  const WEAK_MIN = 3, WEAK_ACC = 0.6;
  const pc = x => Math.round(100 * x);
  const topicName = c => `${c} ${(window.bankStats.topics || {})[c] || ''}`.trim();
  const ago = ts => {
    const d = Math.floor((Date.now() / 1000 - ts) / 86400);
    return d <= 0 ? 'сегодня' : d === 1 ? 'вчера' : `${d} дн. назад`;
  };

  function kimGrid(ks, ex) {
    const B = window.bankStats;
    return `<div class="kgrid">${KIMS_OF(ex).map(k => {
      const s = ks[k], need = B.KIM_NEED(k, ex);
      const hint = !s.n ? 'не начат' : `решено ${s.solved} разных задач (нужно ${need}), верных ${pc(s.acc)}%` +
        (s.state === 'stale' ? ', пора повторить' : s.state === 'done' ? ', освоен' : '');
      return `<span class="kc ${s.state}" title="№ ${k}: ${hint}"><b>${k}</b><small>${s.n ? pc(s.acc) + '%' : '—'}</small></span>`;
    }).join('')}</div>`;
  }

  // ученики под фильтрами класса и «Мои / Остальные»
  function studentsShown() {
    const g = $('t-grade').value;
    // фильтр: класс ученика или группа учителя («g:<группа>»)
    const inG = s => !g || (g.startsWith('g:') ? (data.groups || {})[s.tg_id] === g.slice(2) : s.grade === g);
    const inEx = s => !exSel() || !s.grade || gradeExam(s.grade) === exSel();
    return data.students.filter(s => whoOk(s) && inG(s) && inEx(s))
      .sort((a, b) => (a.grade || '').localeCompare(b.grade || '', 'ru', { numeric: true }) || name(a).localeCompare(name(b), 'ru'));
  }

  // достижения ученика (число полученных ступеней, сохранённых сервером) и его псевдоним в общем рейтинге
  const achNote = s => !Array.isArray(s.ach) ? '' : `<p class="small">🏅 Достижений: <b>${s.ach.length}</b>${s.nick ? ` · в рейтинге: «${esc(s.nick)}»` : ''}</p>`;
  // ---- вид «Ученики»: сводка и все сведения об ученике в одной карточке ----
  function renderStudents(q) {
    if (!window.bankStats) return '<p class="status">Загружаю банк задач…</p>';
    if (!data.students.length) return '<p class="status">Учеников пока нет: они появятся, когда войдут в приложение через Телеграм.</p>';
    const g = $('t-grade').value;
    const all = studentsShown().map(s => ({ s, st: studentStats(s) }));
    const list = all.filter(x => !q || norm(name(x.s)).includes(q));
    if (!all.length) return emptyWho();
    const active = all.filter(x => x.st.log.length);

    // сводка по выбранным ученикам: по каждому номеру — сколько освоили и средняя доля верных
    // среди тех, кто его решал; номера, где верных меньше 60%, — красные
    // у ЕГЭ и ОГЭ разные номера: сетка по каждому экзамену, который есть среди выбранных учеников
    const kinds = ['ЕГЭ', 'ОГЭ'].filter(ex => active.some(x => x.st.ex === ex));
    const grid = kinds.map(ex => {
      const act = active.filter(x => x.st.ex === ex);
      const cls = KIMS_OF(ex).map(k => {
        const tried = act.filter(x => x.st.ks[k].n);
        const acc = tried.length ? tried.reduce((a, x) => a + x.st.ks[k].acc, 0) / tried.length : 0;
        return { k, tried: tried.length, done: tried.filter(x => x.st.ks[k].state === 'done').length, acc };
      });
      // пробники: сколько учеников писали и средний результат последнего пробника
      const last = all.filter(x => x.st.ex === ex).map(x => examsOf(x.s, ex)[0]).filter(Boolean);
      const avg = last.length ? Math.round(last.reduce((a, e) => a + e.score, 0) / last.length) : 0;
      return `${kinds.length > 1 ? `<h4 class="t-h">${ex}</h4>` : ''}<div class="kgrid">${cls.map(c => `<span class="kc ${!c.tried ? 'none' : c.acc < WEAK_ACC ? 'bad' : c.acc < 0.8 ? 'mid' : 'good'}"
      title="№ ${c.k}: решали ${c.tried}, освоили ${c.done}, верных в среднем ${pc(c.acc)}%"><b>${c.k}</b><small>${c.tried ? pc(c.acc) + '%' : '—'}</small></span>`).join('')}</div>${last.length
        ? `<p class="small">Пробники: писали <b>${last.length}</b>, последний в среднем <b>${ex === 'ОГЭ' ? `«${ogeMark(avg)}» · ${avg} из 39` : `${testScore(avg)} из 100`}</b></p>` : ''}`;
    }).join('');
    const whom = g ? `Класс ${esc(g)}` : who === 'mine' && data.mine ? 'Мои ученики' : who === 'other' && data.mine ? 'Остальные' : 'Все ученики';
    const whomEx = exSel() ? `${g ? whom : whom === 'Все ученики' ? 'Ученики' : whom} ${exSel()}` : whom;
    const summary = `<details class="t-sum" id="t-sum"${sumOpen ? ' open' : ''}>
      <summary><b>Сводка: ${whomEx}</b></summary>
      ${active.length ? `${grid}
      <p class="legend"><span class="kc good"></span> верных 80% и больше <span class="kc mid"></span> 60–80% <span class="kc bad"></span> меньше 60% <span class="kc none"></span> не решали</p>
`
      : '<p class="muted small">Пока никто из них не решал задачи в Телеграме.</p>'}</details>`;

    const rows = list.map(({ s, st }) => {
      const open = openId === 's' + s.tg_id;
      const es = examsOf(s, st.ex), ex = es[0];
      const dEx = es[1] ? exVal(ex, st.ex) - exVal(es[1], st.ex) : 0;
      const wait = p2List(s.tg_id).filter(e => !has(e[3])).length;
      return `<li class="t-item${open ? ' open' : ''}" data-id="s${esc(s.tg_id)}">
        <button class="t-head" type="button" data-act="toggle" aria-expanded="${open}">
          <span class="t-title"><b>${esc(name(s))}</b> <span class="cnt">${esc(s.grade || 'класс не указан')}</span></span>
          <span class="cnt">${st.log.length ? `${st.ex === 'ОГЭ' ? 'ОГЭ · ' : ''}освоено ${st.done} из ${KIMS_OF(st.ex).length} · прогноз ${forecast(st.ex, st.primary)} · ${ago(st.last)}` : 'ещё не решал'}${ex ? ` · пробник ${examRes(ex)}${es[1] && dEx ? ` (${dEx > 0 ? '+' : '−'}${Math.abs(dEx)})` : ''}` : ''}${wait ? ` · <b class="waitc">на проверку ${wait}</b>` : ''}</span>${bar(pctOf(st.done, KIMS_OF(st.ex).length))}
        </button>${open ? `<div class="t-detail">${st.log.length ? `${kimGrid(st.ks, st.ex)}
          <p class="legend"><span class="kc done"></span> освоен <span class="kc stale"></span> пора повторить <span class="kc work"></span> в работе <span class="kc none"></span> не начат</p>
          <p class="small">Прогноз: <b>${st.primary} из ${MAX_OF(st.ex)} / ${st.ex === 'ОГЭ' ? `«${ogeMark(st.primary)}»` : `${testScore(st.primary)} из 100`}</b></p>`
          : '<p class="muted small">Задач в Телеграме ещё не решал.</p>'}
          ${achNote(s)}${p2Note(s)}${studentExams(s, st.ex)}<h4 class="t-h">Домашние задания</h4>${studentWork(s)}
          <p class="hwa"><button class="btn" type="button" data-act="report">📄 Отчёт для родителей</button></p>${myBtn(s)}</div>` : ''}</li>`;
    }).join('');
    return summary + (list.length ? `<ul class="t-list">${rows}</ul>` : '<p class="status">Ничего не нашлось.</p>');
  }
  document.addEventListener('bank-ready', () => { if (viewMode === 'students' && !$('teacher').hidden) render(); });

  // ---- ДЗ уроков: считаем по журналу ответов и открытым подсказкам (все, без даты выдачи) ----
  // r: ok — решённые, из них help — после подсказки или ответа, retry — после неверного ответа; bad — только неверные
  const lessonResult = (id, L) => {
    const log = data.logs[id] || [], rv = data.rlogs[id] || [], ids = lessonHwIds(L, log, rv);
    const full = fixR(id, L.hw, lessonHwResult(L.hw, log, rv));
    if (ids === L.hw) return full;
    const old = fixR(id, ids, lessonHwResult(ids, log, rv));
    return { ...full, n: ids.length, k: old.ok.length, st: starsOf(old, ids.length) };
  };
  const touched = r => r.ok.length + r.bad.length > 0;
  const lessonName = L => window.lessonName ? window.lessonName(L) : `Урок ${L.topic}. ${L.title}`;
  // отметки по задачам ДЗ одной строкой: номер задачи на цветном фоне, как в таблице ДЗ
  const markOf = (r, t) => (r.part || []).includes(t) ? ['part', 'решена частично (балл учителя не полный)']
    : (r.help || []).includes(t) ? ['help', '💡 после подсказки или ответа']
    : (r.retry || []).includes(t) ? ['retry', 'решена после ошибки'] : r.ok.includes(t) ? ['ok', 'решена с первой попытки']
    : r.bad.includes(t) ? ['bad', 'только неверные ответы'] : ['', 'не решал'];
  const marks = (ids, r) => `<span class="mks">${ids.map((t, i) => { const [c, tt] = markOf(r, t);
    return `<span class="${c}" title="№ ${i + 1}: ${tt}">${i + 1}${c === 'help' ? '💡' : ''}</span>`; }).join('')}</span>`;
  // всё ДЗ ученика в одном списке: обычные ДЗ (новые первыми), потом ДЗ уроков в порядке курса;
  // workOf[ученик] — тот же список для кнопок «Открыть» и «Задачи с ошибками»
  const workOf = {};
  const errIds = (ids, r) => ids.filter(t => ['bad', 'part', 'retry', 'help'].includes(markOf(r, t)[0]));
  function studentWork(s) {
    const log = data.logs[s.tg_id] || [];
    const lastOf = ids => { const set = new Set(ids), e = log.find(x => set.has(x[0])); return e ? e[2] : 0; };
    // ДЗ, заданное учителем из урока, и ДЗ этого урока — одна строка (прогресс по всем ответам, как у урока);
    // если урок задавали несколько раз, остаётся последняя выдача
    const seen = new Set();
    const items = data.homework.filter(hw => data.results[hw.id] && data.results[hw.id][s.tg_id])
      .map(hw => { const L = lessonOfHw(hw), at = Date.parse(hw.created_at) / 1000;
        return { hw, L, title: L ? lessonName(L) : hw.title, sub: `ДЗ от ${day(hw.created_at)}`, ids: L ? L.hw : hw.task_ids,
          r: L ? lessonResult(s.tg_id, L) : fixR(s.tg_id, hw.task_ids, data.results[hw.id][s.tg_id], at),
          last: lastOf(hw.task_ids), key: Math.max(lastOf(hw.task_ids), at), at }; })
      .sort((a, b) => b.at - a.at)
      .filter(x => !x.L || (!seen.has(x.L.id || x.L.topic) && seen.add(x.L.id || x.L.topic)))
      .concat((lessons || []).filter(L => !seen.has(L.id || L.topic)).map(L => ({ L, title: lessonName(L), sub: 'ДЗ урока', ids: L.hw, r: lessonResult(s.tg_id, L), last: lastOf(L.hw), key: lastOf(L.hw) }))
        .filter(x => touched(x.r)))
      .sort(byLessonOrder)
      .map(x => ({ ...x, ex: itemExam(x) })).filter(x => exOk(x.ex));
    workOf[s.tg_id] = items;
    if (!items.length) return '<p class="muted small">ДЗ ещё не решал.</p>';
    const inBank = id => window.bankStats && window.bankStats.byId[id];
    return `<ul class="t-sub t-work">${items.map(({ L, title, sub, ids, r, last, ex }, k) => {
      const n = ids.length, st = starsOf(r, n), errs = errIds(ids, r).filter(inBank);
      return `<li class="${exCls(ex)}"><span>${examBadge(ex)} <b>${esc(title)}</b> <span class="cnt">${sub}${last ? ` · решал ${ago(last)}` : ''}</span></span>
        <span class="cnt wrap ${allDone(r, n) ? 'okc' : ''}">${st ? `<span class="stars">${starsText(st)}</span> ` : ''}решено ${okOf(r)} из ${r.n || n}${r.bad.length - (r.part || []).length ? `, не решено ${r.bad.length - (r.part || []).length}` : ''}${(r.part || []).length ? `, частично ${r.part.length}` : ''}${(r.help || []).length ? `, с подсказкой ${r.help.length}` : ''}</span>
        ${marks(ids, r)}
        <span class="hwa"><button class="btn" type="button" data-act="w-open" data-k="${k}">${L ? 'Открыть урок' : 'Открыть ДЗ'}</button>${errs.length ? `<button class="btn" type="button" data-act="w-err" data-k="${k}">Задачи с ошибками (${errs.length})</button>` : ''}</span></li>`;
    }).join('')}</ul>
    <p class="muted small"><b class="okc">зелёный</b> — с первой попытки, <b class="retryc">жёлтый</b> — после ошибки, 💡 — после подсказки, <b class="badc">красный</b> — только неверные ответы, <b class="partc">оранжевый</b> — решена частично, серый — не решал.</p>`;
  }
  // ---- отчёт для родителей (report.html): снимок данных ученика уходит в адрес страницы (#d=…, base64url JSON),
  // на сервер он не попадает — страница рисует отчёт сама, его можно распечатать, сохранить в PDF или переслать ссылкой
  function reportData(s) {
    const st = studentStats(s), B = window.bankStats, ex = st.ex, now = Date.now() / 1000;
    const tnames = (B.topicsBy && B.topicsBy[ex]) || B.topics || {};
    // по дням (номер дня от 1970 по местному времени): ответов, верных и частично верных
    const off = new Date().getTimezoneOffset() * 60, dayOf = ts => Math.floor((ts - off) / 86400);
    const days = {}, secs = {}, cls = {};
    let ok = 0;
    st.log.forEach(e => {
      const [t, , ts] = e, task = B.byId[t], c = credit(e, task), m = window.taskRender.classMark(e);
      ok += c;
      // работа на занятии (итоги учителя на доске): по дням — сам, с подсказкой, не решил, номера КИМ
      if (m) { const x = cls[dayOf(ts)] || (cls[dayOf(ts)] = [dayOf(ts), 0, 0, 0, []]);
        x[{ self: 1, help: 2, no: 3 }[m]]++; if (task && task.kim && !x[4].includes(+task.kim)) x[4].push(+task.kim); }
      const d = days[dayOf(ts)] || (days[dayOf(ts)] = [dayOf(ts), 0, 0, 0]);
      d[1]++; if (c === 1) d[2]++; else if (c) d[3]++;
      if (!task || !task.section) return;
      const x = secs[task.section] || (secs[task.section] = { n: 0, ok: 0, solved: new Set() });
      x.n++; x.ok += c; if (c === 1) x.solved.add(t);
    });
    const topics = Object.entries(st.tp).filter(([, x]) => x.n >= WEAK_MIN)
      .map(([c, x]) => [`${c} ${tnames[c] || ''}`.trim(), x.n, x.ok]);
    const acc = x => x[2] / x[1];
    const strong = topics.filter(x => acc(x) >= 0.8).sort((a, b) => acc(b) - acc(a) || b[1] - a[1]).slice(0, 4);
    const weak = topics.filter(x => acc(x) < WEAK_ACC).sort((a, b) => acc(a) - acc(b) || b[1] - a[1]).slice(0, 4);
    studentWork(s);
    const work = (workOf[s.tg_id] || []).filter(x => x.ex === ex || !x.ex);
    return {
      v: 1, name: name(s), grade: s.grade || '', ex, at: Math.floor(now),
      fc: st.primary, done: st.done, nk: KIMS_OF(ex).length,
      kims: KIMS_OF(ex).map(k => { const x = st.ks[k]; return [+k, x.state, x.n ? pc(x.acc) : -1, x.solved || 0]; }),
      n: st.log.length, ok, solved: st.solved,
      days: Object.values(days).sort((a, b) => a[0] - b[0]).slice(-400),
      secs: Object.entries(secs).map(([nm, x]) => [nm, x.n, x.ok, x.solved.size]),
      strong, weak,
      exams: examsOf(s, ex).slice(0, 24).map(e => [Math.floor(Date.parse(e.finished_at) / 1000), e.score, has2(e) ? e.p1 : null, has2(e) ? e.p2 : null,
        isExt(e) ? 1 : 0, isExt(e) ? (e.title || '') : variantOf[(e.task_ids || []).join()] ? `вариант ${variantOf[(e.task_ids || []).join()]}` : '']),
      // занятия: [день, сам, с подсказкой, не решил, [номера КИМ]], новые первыми
      cls: Object.values(cls).sort((a, b) => b[0] - a[0]).slice(0, 40).map(x => [...x.slice(0, 4), x[4].sort((a, b) => a - b)]),
      // ДЗ: решено, всего, звёзды, частично
      hw: work.slice(0, 40).map(x => [x.title, okOf(x.r), x.r.n || x.ids.length, starsOf(x.r, x.ids.length), (x.r.part || []).length]),
    };
  }
  const b64u = str => { const b = new TextEncoder().encode(str); let bin = ''; b.forEach(c => { bin += String.fromCharCode(c); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  function openReport(sid) {
    const s = data.byId[sid];
    if (!s || !window.bankStats) return;
    const url = new URL('report.html#d=' + b64u(JSON.stringify(reportData(s))), location.href).href;
    const t = tg();
    // в Телеграме печать недоступна — отчёт открывается в браузере
    if (t && t.initData && t.openLink) t.openLink(url); else window.open(url, '_blank');
  }

  function render() {
    if (!data) return;
    document.querySelectorAll('#teacher [data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === viewMode)));
    const q = norm($('t-q').value.trim());
    const nw = waitCount(), badge = document.querySelector('#teacher [data-view="check"] .badge');
    if (badge) { badge.textContent = nw; badge.hidden = !nw; }
    const nr = (data.reports || []).filter(r => !r.resolved_at).length, rb = document.querySelector('#teacher [data-view="reports"] .badge');
    if (rb) { rb.textContent = nr; rb.hidden = !nr; }
    $('t-body').innerHTML = viewMode === 'tasks' ? renderTasks(q) : viewMode === 'check' ? renderCheck(q)
      : viewMode === 'reports' ? renderReports(q) : renderStudents(q);
  }

  // ---- вид «Ошибки»: сообщения учеников об ошибках в задачах (кнопка «⚠ Ошибка в задаче» на карточке) ----
  function reportItem(r) {
    const s = data.byId[r.tg_id] || { tg_id: r.tg_id }, task = taskOf(r.task_id), R = window.taskRender;
    const cond = task ? R.conditionHtml(task) : null;
    return `<li class="t-item rp-item${r.resolved_at ? ' done' : ''}" data-id="r${r.id}">
      <div class="q-head"><b>${esc(r.task_id)}</b>${task && task.kim ? ` <span class="chip kim">КИМ ${task.kim}</span>` : ''}
        <span class="cnt">${esc(name(s))}${s.grade ? ', ' + esc(s.grade) : ''} · ${day(r.created_at)}</span></div>
      <p class="rp-text">${esc(r.text)}</p>
      <p class="cnt wrap">${r.answer ? `Ответ ученика: <b>${esc(r.answer)}</b> · ` : ''}${task ? `В банке: <b>${R.answerHtml(task)}</b>` : 'Задачи нет в банке.'}</p>
      ${cond ? `<details><summary>Условие</summary><div class="cond">${cond.html}</div>${cond.rest.length ? `<div class="figs">${cond.rest.map(src => `<img src="${src}" alt="Рисунок к задаче">`).join('')}</div>` : ''}</details>` : ''}
      <div class="hwa">${task ? '<button class="btn" type="button" data-act="rp-open">Открыть в банке</button>' : ''}
        <button class="btn" type="button" data-act="${r.resolved_at ? 'rp-undo' : 'rp-done'}">${r.resolved_at ? 'Вернуть в список' : '✓ Исправлено'}</button></div></li>`;
  }
  function renderReports(q) {
    if (!data.reports) return '<p class="status">Сообщения об ошибках заработают, когда в Supabase будет выполнен 009_reports.sql и обновлён код функции.</p>';
    const hit = r => !q || norm(name(data.byId[r.tg_id] || {})).includes(q) || norm(r.task_id).includes(q) || norm(r.text).includes(q);
    const open = data.reports.filter(r => !r.resolved_at && hit(r)), done = data.reports.filter(r => r.resolved_at && hit(r));
    return `${open.length ? `<ul class="t-list">${open.map(reportItem).join('')}</ul>`
      : '<p class="status">Новых сообщений об ошибках нет. Ученики отправляют их кнопкой «⚠ Ошибка в задаче» под задачей.</p>'}
      ${done.length ? `<details class="rp-done"><summary>Исправленные (${done.length})</summary><ul class="t-list">${done.map(reportItem).join('')}</ul></details>` : ''}
      <p class="muted small">Перешлите текст ошибки в тред проекта, и задачу исправят в банке; потом нажмите «Исправлено».</p>`;
  }
  function resolveReport(id, on) {
    const r = data.reports.find(x => String(x.id) === id);
    if (!r) return;
    window.tgApi('report_resolve', { id: r.id, on }).then(res => {
      if (!res) { const t = tg(); if (t && t.showAlert) t.showAlert('Не получилось сохранить, попробуйте ещё раз.'); return; }
      r.resolved_at = on ? new Date().toISOString() : null;
      render();
    });
  }

  // из списка ДЗ ученика: урок открываем на вкладке «Уроки», ДЗ от учителя и задачи с ошибками — в банке
  function openWork(sid, k, onlyErr) {
    const it = (workOf[sid] || [])[k];
    if (!it) return;
    if (!onlyErr && it.L) { location.hash = '#lesson=' + (it.L.id || it.L.topic); return; }
    const s = data.byId[sid] || {}, ids = onlyErr ? errIds(it.ids, it.r).filter(id => window.bankStats.byId[id]) : it.ids;
    setTab('bank');
    if (onlyErr) window.bankView.show(`✗ ${name(s)}, ошибки в «${it.title}»`, ids, true);
    else window.bankView.show(it.title, ids);
  }

  function del(hw) {
    window.tgApi('hw_delete', { id: hw.id }).then(r => {
      if (!r) { const t = tg(); if (t && t.showAlert) t.showAlert('Не получилось удалить, попробуйте ещё раз.'); return; }
      confirmDel = null; openId = null;
      data.homework = data.homework.filter(x => x.id !== hw.id);
      delete data.results[hw.id];
      render();
      window.tgReloadHw && window.tgReloadHw();
    });
  }

  // сводка в «Учениках» остаётся раскрытой или свёрнутой между перерисовками
  $('t-body').addEventListener('toggle', e => {
    const d = e.target;
    if (d.id === 't-sum') sumOpen = d.open;
    if (d.id === 'q-done') checkedOpen = d.open;
    if (d.classList.contains('q-st')) { const sid = d.dataset.id.slice(1); if (d.open) checkOpen.add(sid); else checkOpen.delete(sid); }
    if (d.classList.contains('q-sol')) {
      if (d.open) shownSol.add(d.dataset.key); else shownSol.delete(d.dataset.key);
      // решение догружается при первом раскрытии (файлы решений, taskRender.loadSol)
      const task = taskOf(d.dataset.task), box = d.querySelector('.cond');
      if (d.open && task && !box.innerHTML) window.taskRender.loadSol([task]).then(() => {
        box.innerHTML = task.solution ? window.taskRender.solutionHtml(task) : '<p class="muted small">Не удалось загрузить решение.</p>';
      });
    }
  }, true);
  $('t-body').addEventListener('click', e => {
    const th = e.target.closest('.q-ph [data-ph]');
    if (th) { checkPhotos(th.closest('.t-item').dataset.id.slice(1), th.closest('[data-task]').dataset.task); return; }
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const id = b.closest('.t-item').dataset.id, act = b.dataset.act;
    const hw = data.homework.find(x => x.id === id);
    if (act === 'rp-done' || act === 'rp-undo') { resolveReport(id.slice(1), act === 'rp-done'); return; }
    if (act === 'rp-open') { const r = data.reports.find(x => 'r' + x.id === id); setTab('bank'); window.bankView.show('Ошибка в задаче ' + r.task_id, [r.task_id], true); return; }
    if (act === 'p2ph') { checkPhotos(id.slice(1), b.closest('[data-task]').dataset.task); return; }
        if (act === 'p2g') { gradeP2(id.slice(1), b.closest('[data-task]').dataset.task, +b.dataset.score); return; }
    if (act === 'go-check') { viewMode = 'check'; checkOpen.add(id.slice(1)); openId = null; render(); return; }
    if (act === 'lesson-open') { location.hash = '#lesson=' + id.slice(1); return; }
    if (act === 'toggle') { openId = openId === id ? null : id; confirmDel = null; editId = null; exFormId = null; render(); return; }
    if (act === 'name-edit') { editId = id.slice(1); render(); return; }
    if (act === 'ex-add') { exFormId = id.slice(1); render(); return; }
    if (act === 'ex-no') { exFormId = null; render(); return; }
    if (act === 'ex-save') { exSave(id.slice(1)); return; }
    if (act === 'ex-del') { exDel(id.slice(1), b.dataset.fin); return; }
    if (act === 'report') { openReport(id.slice(1)); return; }
    if (act === 'name-no') { editId = null; render(); return; }
    if (act === 'name-save') { saveName(id.slice(1)); return; }
    if (act === 'grp-save') { saveGroup(id.slice(1), b.closest('.t-grp').querySelector('[data-grp]')); return; }
    if (act === 'my-on' || act === 'my-off') { setMine(id.slice(1), act === 'my-on'); return; }
    if (act === 'w-open' || act === 'w-err') { openWork(id.slice(1), +b.dataset.k, act === 'w-err'); return; }
    if (!hw) return;
    if (act === 'open') { setTab('bank'); window.bankView.show(hw.title, hw.task_ids); }
    if (act === 'share') window.hwShare(hw);
    if (act === 'del') { confirmDel = hw.id; render(); }
    if (act === 'del-no') { confirmDel = null; render(); }
    if (act === 'del-yes') del(hw);
  });
  document.querySelectorAll('#teacher [data-view]').forEach(b => b.addEventListener('click', () => {
    viewMode = b.dataset.view; openId = null; confirmDel = null; render();
  }));
  $('t-grade').addEventListener('change', render);
  try { const v = localStorage.getItem('tExam'); if (v === 'ЕГЭ' || v === 'ОГЭ') $('t-exam').value = v; } catch (e) { /* по умолчанию оба */ }
  $('t-exam').addEventListener('change', () => { try { localStorage.setItem('tExam', exSel()); } catch (e) { /* только до перезагрузки */ } openId = null; render(); });
  $('t-who').addEventListener('change', () => { who = $('t-who').value; openId = null; render(); });
  $('t-q').addEventListener('input', render);
  $('t-body').addEventListener('input', e => { if (e.target.closest('.t-exf')) exPreview(); });
  $('t-body').addEventListener('change', e => { if (e.target.id === 'tx-kind') exPreview(); });
})();

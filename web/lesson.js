// Уроки по темам курса (out/lessons.json, собирает build_bank.py из lessons/<тема>.md) — вкладка «Уроки».
// Адрес #lessons — список уроков, #lesson=<id> — урок: видео, конспект и задачи ДЗ.
// id урока ЕГЭ — код темы (3.1.7), урока ОГЭ — «oge-<тема>» (коды тем ОГЭ те же, что у ЕГЭ).
// В списке — уроки выбранного экзамена (window.EXAM); урок другого экзамена по ссылке переключает экзамен.
// ДЗ собрано из задач банка; в темах, где их мало, — свои задачи урока (lessons/tasks, в банк не входят).
// Карточки задач те же, что в банке (их делает app.js), ответы так же идут в прогресс.
// Конспект написан в LaTeX, как условия задач: рамки defbox/notebox/warningbox/solutionbox,
// \keyformula{…} и \section{…} переводятся здесь, остальное — texToHtml (tex.js).
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const load = fetch('out/lessons.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => []);
  window.lessonsLoad = load; // кабинет учителя считает по ним ДЗ уроков

  // ---- конспект ----
  const BOX = { defbox: 'Определение', notebox: '', warningbox: 'Внимание', solutionbox: 'Разбор задачи', critbox: 'Критерии оценивания' };

  // s[i] === '{' → [содержимое, позиция после парной скобки]
  function braced(s, i) {
    let d = 0;
    for (let j = i; j < s.length; j++) {
      if (s[j] === '{') d++;
      else if (s[j] === '}' && --d === 0) return [s.slice(i + 1, j), j + 1];
    }
    return [s.slice(i + 1), s.length];
  }

  function conspectHtml(src) {
    const slots = [];
    const put = html => `@@${slots.push(html) - 1}@@`;
    let s = src;
    // рамки (внутри них — тот же конспект: формулы, списки, картинки)
    s = s.replace(/\\begin\{(defbox|notebox|warningbox|solutionbox|critbox)\}(?:\[[^\]]*\])?([\s\S]*?)\\end\{\1\}/g, (m, kind, body) =>
      '\n\n' + put(`<div class="lbox ${kind}">${BOX[kind] ? `<div class="lbox-t">${BOX[kind]}</div>` : ''}${conspectHtml(body)}</div>`) + '\n\n');
    // \keyformula{$…$} — главная формула в рамке
    let out = '', i = 0, m;
    const kf = /\\keyformula\s*(?=\{)/g;
    while ((m = kf.exec(s))) {
      const [arg, j] = braced(s, m.index + m[0].length);
      const tex = arg.trim().replace(/^\$+|\$+$/g, '');
      out += s.slice(i, m.index) + '\n\n' + put(`<div class="kf">${window.renderMath(tex, true)}</div>`) + '\n\n';
      i = kf.lastIndex = j;
    }
    s = out + s.slice(i);
    // заголовки разделов
    s = s.replace(/\\(sub)?section\*?\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g, (m, sub, t) =>
      '\n\n' + put(`<h3 class="lsec${sub ? ' sub' : ''}">${window.texToHtml(t).replace(/^<p>|<\/p>$/g, '')}</h3>`) + '\n\n');
    // картинки: [[img адрес]]
    s = s.replace(/\[\[img ([^\]]+)\]\]/g, (m, src) => '\n\n' + put(`<div class="lfig"><img src="${esc(src)}" alt="Рисунок" loading="lazy"></div>`) + '\n\n');
    // интерактивная анимация: [[anim имя]] (web/anim.js)
    s = s.replace(/\[\[anim ([\w-]+)\]\]/g, (m, name) => '\n\n' + put(`<div class="lanim" data-anim="${esc(name)}"></div>`) + '\n\n');
    let html = window.texToHtml(s);
    html = html.replace(/<p>\s*(@@\d+@@\s*)+<\/p>/g, p => p.replace(/<\/?p>/g, ''));
    let prev;
    do { prev = html; html = html.replace(/@@(\d+)@@/g, (x, n) => slots[+n]); } while (html !== prev);
    return html;
  }

  // анимации (web/anim.js) грузим, только если в конспекте они есть; адрес с ?v=хеш — в <template id="anim-src"> index.html
  let animLoad = null;
  function mountAnims(root) {
    if (!root.querySelector('.lanim')) return null;
    if (!animLoad) animLoad = new Promise((ok, no) => {
      const tpl = document.getElementById('anim-src'), src = tpl && tpl.content.querySelector('script')?.getAttribute('src');
      const sc = document.createElement('script');
      sc.src = src || 'web/anim.js';
      sc.onload = ok; sc.onerror = () => { animLoad = null; no(); };
      document.head.appendChild(sc);
    });
    return animLoad.then(() => window.lessonAnims.mount(root)).catch(() => {});
  }

  // ---- видео: YouTube и VK встраиваются плеером, остальное — ссылкой ----
  function videoSrc(url) {
    let m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{6,})/);
    if (m) return { name: 'YouTube', src: `https://www.youtube.com/embed/${m[1]}` };
    m = url.match(/vk(?:video)?\.(?:com|ru)\/(?:video|clip)(-?\d+)_(\d+)/);
    if (m) return { name: 'VK Видео', src: `https://vk.com/video_ext.php?oid=${m[1]}&id=${m[2]}&hd=2` };
    return null;
  }
  const frame = src => `<iframe src="${esc(src)}" title="Видео к уроку" allowfullscreen loading="lazy"
    allow="accelerometer; encrypted-media; fullscreen; gyroscope; picture-in-picture"></iframe>`;

  // одно видео на нескольких площадках: один плеер и переключатель (у кого-то не открывается YouTube)
  function videoHtml(urls) {
    const vs = urls.map(videoSrc).filter(Boolean);
    const links = urls.filter(u => !videoSrc(u)).map(u => `<p><a href="${esc(u)}" target="_blank" rel="noopener">Видео к уроку</a></p>`).join('');
    if (!vs.length) return links;
    const seg = vs.length > 1 ? `<div class="seg lvsrc">${vs.map((v, i) =>
      `<button type="button" data-src="${esc(v.src)}" aria-pressed="${!i}">${v.name}</button>`).join('')}</div>` : '';
    return `<div class="lvideo">${frame(vs[0].src)}</div>${seg}${links}`;
  }

  // задачи банка появляются после загрузки банка (app.js)
  const bankReady = new Promise(ok => {
    if (window.bankView) ok();
    else document.addEventListener('bank-ready', ok, { once: true });
  });

  function hwTasks(L) {
    const own = Object.fromEntries((L.tasks || []).map(t => [t.id, t]));
    return L.hw.map(id => own[id] || window.bankView.task(id)).filter(Boolean);
  }

  // итог ученика по ДЗ урока (только в Телеграме, где есть журнал ответов): звёзды, как у ДЗ от учителя
  function hwRes(L) {
    if (!window.tgLog || !L.hw.length) return null;
    const { lessonHwResult, lessonHwIds, hwStars } = window.taskRender, rv = window.tgReveals || [];
    // ДЗ дополнили, а ученик решил его раньше — считаем по старому составу, новые задачи по желанию
    const ids = lessonHwIds(L, window.tgLog, rv), r = lessonHwResult(ids, window.tgLog, rv);
    const st = hwStars(ids.length, r.ok.length, r.help.length);
    const more = ids === L.hw ? 0 : L.hw.length - ids.length;
    return { ok: r.ok.length, n: ids.length, st, more, note: st < 3 ? window.taskRender.retryNote(r.help, rv) : '' };
  }
  function renderRes() {
    const box = $('lesson'), L = list.find(x => x.id === box.dataset.topic), el = box.querySelector('.lhw-res');
    const r = L && hwRes(L);
    if (el) {
      el.hidden = !r;
      const T = window.taskRender;
      if (r) el.innerHTML = `${r.st ? `<span class="stars" title="${T.STARS_RULE}">${T.starsText(r.st)}</span> ` : ''}${r.ok === r.n ? `Все задачи решены.${r.note ? ' ' + r.note : ''}` : `Решено ${r.ok} из ${r.n}. ${T.STARS_RULE}`}${r.more ? ` ДЗ дополнено: ${r.more > 1 ? `№ ${L.hw.length - r.more + 1}–${L.hw.length}` : `№ ${L.hw.length}`} — по желанию.` : ''}`;
    }
    if (list.length && !$('lessons-list').hidden) renderList();
  }
  ['tg-progress', 'tg-attempt'].forEach(ev => document.addEventListener(ev, renderRes));

  // учителю (в Телеграме): ссылка на урок для учеников. Кто откроет её, попадёт в «Мои ученики»
  // и сразу увидит урок; как решают ДЗ урока, видно в кабинете («Задания» и у ученика).
  const BOT = 'physics_is_phun_bot';
  function renderTeach() {
    const box = $('lesson'), el = box.querySelector('.lteach');
    if (!el || !window.tgTeacher || el.dataset.done) return;
    el.dataset.done = '1';
    el.hidden = false;
    el.innerHTML = `<span class="small">Задать ученикам: отметьте учеников или группу — ДЗ урока сразу появится у них. Или отправьте ссылку на урок: кто откроет её, попадёт в «Мои ученики».</span>
      <span class="hwa"><button class="btn solid" type="button" data-ls="assign">Задать ученикам</button>
      <button class="btn" type="button" data-ls="share">Отправить ссылку</button>
      <button class="btn" type="button" data-ls="copy">Скопировать</button></span>
      <div class="lassign" hidden><div class="hw-who"></div>
        <span class="hwa"><button class="btn solid" type="button" data-ls="go">Задать</button></span><span class="msg small"></span></div>`;
  }
  document.addEventListener('tg-progress', renderTeach);

  // ---- режим занятия (web/class.js): учителю — задачи занятия на весь экран и доска ----
  // Кнопку видит учитель в Телеграме и тот, кто уже открывал режим занятия в этом браузере (ссылкой).
  // Это не защита: задачи занятия — задачи открытого банка, адрес #class=<урок> откроется у любого.
  const SITE = 'https://yasackowalex-cmd.github.io/mini-app-tg/';
  const classTeacher = () => { try { return !!window.tgTeacher || localStorage.getItem('cmTeacher') === '1'; } catch (e) { return !!window.tgTeacher; } };
  // свободных задач в банке может не быть (векторы, волновая оптика) — тогда занятие ведётся по листам теории
  const hasClass = L => !!((L.class || []).length || L.conspect || L.conspect_url);
  function renderClass() {
    const box = $('lesson'), el = box.querySelector('.lclass'), L = list.find(x => x.id === box.dataset.topic);
    if (!el || !L || !hasClass(L) || !classTeacher()) return;
    const inTg = !!(window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData);
    el.hidden = false;
    el.innerHTML = `<button class="btn solid orange" type="button" data-cl="open">Режим занятия</button>
      ${inTg ? `<a class="btn" href="#class=${esc(L.id)}">Открыть здесь</a>` : ''}
      ${inTg ? '<button class="btn" type="button" data-cl="copy">Ссылка для компьютера</button>' : ''}
      <span class="small">${(L.class || []).length ? 'задач: ' + L.class.length : 'только теория'}</span>`;
  }
  document.addEventListener('tg-progress', renderClass);
  $('lesson').addEventListener('click', e => {
    const b = e.target.closest('[data-cl]');
    if (!b) return;
    if (b.dataset.cl === 'open') { addToBoard(['lesson:' + $('lesson').dataset.topic]); return; }
    const url = SITE + '#class=' + $('lesson').dataset.topic;
    const done = () => { b.textContent = 'Скопировано'; setTimeout(() => { b.textContent = 'Ссылка для компьютера'; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, () => prompt('Ссылка:', url));
    else prompt('Ссылка:', url);
  });
  // теория для доски — разделы конспекта; разборы и вопросы для самопроверки не берём: на занятии вместо них задачи
  function theoryOf(src) {
    const level = /\\section\*?\{/.test(src) ? '\\section' : '\\subsection';
    return src.split(new RegExp(`(?=\\${level}\\*?\\{)`)).filter(p => p.trim()).map((p, i) => {
      const at = p.indexOf('{');
      return { title: p.trim().startsWith(level) ? braced(p, at)[0].trim() : `Начало ${i + 1}`, html: conspectHtml(p) };
    }).filter(s => !/^(Разбор|Проверь себя)/.test(s.title));
  }
  const conspectLoad = L => L.conspect != null || !L.conspect_url ? Promise.resolve(L.conspect || '')
    : fetch(L.conspect_url).then(r => r.json()).then(c => (L.conspect = c.conspect || ''));
  let classLoad = null;
  const script = (tplId, file) => new Promise((ok, no) => {
    const tpl = document.getElementById(tplId), src = tpl && tpl.content.querySelector('script')?.getAttribute('src');
    const sc = document.createElement('script');
    sc.src = src || file;
    sc.onload = ok; sc.onerror = no;
    document.head.appendChild(sc);
  });
  const loadClass = () => {
    if (!classLoad) {
      classLoad = Promise.all([script('live-src', 'web/live.js'), script('class-src', 'web/class.js'), script('calc-src', 'web/calc.js')]);
      classLoad.catch(() => { classLoad = null; });
    }
    return classLoad;
  };
  const getJson = (k, no) => { try { return JSON.parse(localStorage.getItem(k)) || no; } catch (e) { return no; } };
  const setJson = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* без хранилища — до закрытия страницы */ } };
  // Общая доска. Ключ учителя (cmKey) приходит из Телеграма в адресе (&k=…) один раз на браузер и сразу из адреса убирается.
  // cmLive: {урок или доска: код общей доски} — открытая ученикам доска остаётся открытой и в следующий раз.
  const shareOf = id => ({
    id: getJson('cmLive', {})[id],
    key: () => getJson('cmKey', null),
    url: live => SITE + '#live=' + live,
    tg: live => `https://t.me/${BOT}?startapp=b_${live}`,   // доска откроется в приложении, имя — из профиля (tg.js)
    remember(live) { this.id = live; setJson('cmLive', { ...getJson('cmLive', {}), [id]: live }); },
    forget() { this.id = null; const all = getJson('cmLive', {}); delete all[id]; setJson('cmLive', all); },
  });
  const own = tid => { for (const L of list) { const t = (L.tasks || []).find(x => x.id === tid); if (t) return t; } return null; };
  const tasksOf = ids => ids.map(tid => own(tid) || window.bankView.task(tid)).filter(Boolean);
  // ученик открыл ссылку #live=<код>: сначала узнаём, из чего собрана доска, потом собираем такую же
  function openLive(p) {
    const id = p.get('live');
    Promise.all([loadClass(), bankReady, load]).then(() => window.boardLive.peek(id)).then(async r => {
      if (new URLSearchParams(location.hash.slice(1)).get('live') !== id) return;
      const m = r.meta, L = m && m.lesson && list.find(x => x.id === m.lesson);
      if (!m) { liveNote(r.fail === 404 || r.fail === 400 ? 'Эта доска закрыта. Попросите у учителя новую ссылку.' : 'Не получилось открыть доску. Проверьте интернет и обновите страницу.'); return; }
      let by = getJson('cmBy', null);
      if (!/^s[a-z0-9]{12}$/.test(by)) { by = 's' + Array.from(crypto.getRandomValues(new Uint8Array(12)), x => (x % 36).toString(36)).join(''); setJson('cmBy', by); }
      const live = { id, by, blank: m.blank };
      if (L) window.classMode.open({ ...L, live, share: null }, tasksOf(L.class || []), theoryOf(await conspectLoad(L).catch(() => '')));
      else window.classMode.open({ id: 'live', title: 'Доска занятия', exam: m.exam, board: true, back: '', live, ids: m.ids || [], items: await boardItems(m.ids || []) });
      liveNote('');
    }).catch(() => liveNote('Не получилось открыть доску. Проверьте интернет и обновите страницу.'));
    liveNote('Открываю доску…');
  }
  function liveNote(text) {
    let el = document.getElementById('live-note');
    if (!el) { el = document.createElement('div'); el.id = 'live-note'; el.className = 'live-note'; document.body.appendChild(el); }
    el.textContent = text;
    el.hidden = !text;
  }
  function openClass(L) {
    // не загрузился конспект — занятие откроется с одними задачами
    Promise.all([loadClass(), conspectLoad(L).catch(() => ''), bankReady]).then(([, src]) => {
      if (new URLSearchParams(location.hash.slice(1)).get('class') !== L.id) return;
      window.classMode.open({ ...L, share: shareOf(L.id) }, tasksOf(L.class || []), theoryOf(src));
    }).catch(() => {});
  }

  // ---- доски: у каждого ученика своя, ещё бывают доска по подборке без ученика и пустая ----
  // Список досок — в этом браузере (cmBoards: [{id, title, ids, at, who}], последние первыми; who — доска ученика),
  // записи — в classMode под тем же id. ids — состав доски по порядку: 'day:2026-12-27' — заголовок занятия,
  // 'lesson:1.1.3' — урок целиком (теория и задачи занятия), остальное — задачи.
  // Адреса: #board=<id>; #add=<состав через запятую> — спросить, на чью доску это добавить (так доску открывают из Телеграма).
  let boardsMem = [], boardBack = '', boardAt = null;
  const getBoards = () => getJson('cmBoards', boardsMem);
  const setBoards = l => { boardsMem = l; setJson('cmBoards', l); };
  const dayOf = at => new Date(at).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });
  const today = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return `day:${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; };
  const dayName = tok => new Date(tok.slice(4) + 'T12:00').toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/ г\.$/, '');
  const taskCount = ids => ids.filter(x => !/^(day|lesson):/.test(x)).length;
  const newBoard = (ids, title) => ({ id: 'b' + Date.now().toString(36), title: title || `${ids.length ? 'Задачи' : 'Доска'} ${dayOf(Date.now())}`, ids, at: Date.now(), ...(title ? { who: true } : {}) });
  const tgApp = () => { const t = window.Telegram && window.Telegram.WebApp; return t && t.initData ? t : null; };
  // at — код, с которого начать показ
  function goBoard(b, at) {
    setBoards([b, ...getBoards().filter(x => x.id !== b.id)]);
    if (!/^#(add|board|class)=/.test(location.hash)) boardBack = location.hash;
    boardAt = at || null;
    location.hash = '#board=' + b.id;
  }
  // подборка без ученика: те же задачи — та же доска; к сегодняшней доске, если подборку дополнили, новые задачи добавляются
  function boardOf(ids) {
    const l = getBoards().filter(b => !b.who), has = b => b.ids.length && b.ids.every(id => ids.includes(id));
    const b = l.find(b => has(b) && b.ids.length === ids.length) || l.find(b => has(b) && new Date(b.at).toDateString() === new Date().toDateString()) || newBoard(ids);
    b.ids = ids;
    return b;
  }
  // добавить в конец доски ученика; что на ней уже есть, второй раз не добавляем. Ответ — код, с которого показывать, или null (нет места)
  const BOARD_MAX = 300;   // столько частей состава принимает сервер (cleanMeta)
  function addTo(b, toks) {
    const fresh = toks.filter(x => !b.ids.includes(x)), days = b.ids.filter(x => /^day:/.test(x));
    if (fresh.length) {
      const more = days[days.length - 1] === today() ? fresh : [today(), ...fresh];
      if (b.ids.length + more.length > BOARD_MAX) return null;
      b.ids = [...b.ids, ...more];
      b.at = Date.now();
    }
    return fresh[0] || toks[0];
  }
  // состав кодами → блоки столбца
  async function boardItems(ids) {
    const lessonOf = tok => list.find(x => x.id === tok.slice(7)), seen = new Set(), out = [];
    const src = Object.fromEntries(await Promise.all(ids.filter(x => /^lesson:/.test(x)).map(async tok => {
      const L = lessonOf(tok);
      return [tok, L ? theoryOf(await conspectLoad(L).catch(() => '')) : []];
    })));
    const head = (tok, kind, name) => out.push({ key: 's:' + tok, tok, head: kind, name, th: { html: `<h2 class="cm-h cm-h-${kind}">${esc(name)}</h2>` } });
    const task = (t, tok) => { if (!seen.has(t.id)) { seen.add(t.id); out.push({ key: 't:' + t.id, tok, t }); } };
    ids.forEach(tok => {
      if (/^day:/.test(tok)) { head(tok, 'day', dayName(tok)); return; }
      const L = /^lesson:/.test(tok) && lessonOf(tok);
      if (!L) { tasksOf([tok]).forEach(t => task(t, tok)); return; }
      head(tok, 'lesson', `Урок ${L.topic}. ${L.title}`);
      src[tok].forEach(th => out.push({ key: `s:${L.id}:${th.title}`.slice(0, 300), tok, th }));
      tasksOf(L.class || []).forEach(t => task(t, tok));
    });
    return out;
  }
  function boardExam(ids) {
    const tasks = ids.filter(x => !/^(day|lesson):/.test(x)), lessons = ids.filter(x => /^lesson:/.test(x));
    return lessons.length ? (/^lesson:oge-/.test(lessons[lessons.length - 1]) ? 'ОГЭ' : 'ЕГЭ') : (tasks.length && window.taskRender.hwExam(tasks)) || window.EXAM;
  }
  function openBoard(p) {
    const id = p.get('board').replace(/[^\w-]/g, ''), at = boardAt;
    boardAt = null;
    Promise.all([loadClass(), bankReady, load]).then(async () => {
      const b = getBoards().find(x => x.id === id);
      if (!b) { location.hash = '#boards'; return; }   // доска из другого браузера
      const items = await boardItems(b.ids);
      if (new URLSearchParams(location.hash.slice(1)).get('board') !== p.get('board')) return;
      const keep = f => { const now = getBoards(), x = now.find(y => y.id === id); if (x) { f(x); setBoards(now); } };
      const who = whoOf(id, keep);   // итоги задач — и на доске ученика, и на доске группы
      window.classMode.open({
        id, title: b.title, exam: boardExam(b.ids), board: true, named: !!b.who, back: boardBack, share: shareOf(id), items, ids: b.ids, at, who,
        rename: title => keep(x => { x.title = title; }), setIds: ids => keep(x => { x.ids = ids; }),
      });
      if (who) who.resend();
    }).catch(() => {});
  }

  // ---- работа на занятии: доска связана с учениками из приложения (kids — [[tg_id, имя]], на занятии в группе — несколько),
  // итоги задач — marks: {задача: {tg_id: {m: 'self' | 'help' | 'no' | null, at — время итога (с), sent — дошёл до сервера}}};
  // m null — итог сняли. Итог пишется ученику в журнал ответов (сервер board "mark"); не дошёл — отправится при следующем открытии доски.
  function whoOf(id, keep) {
    const b = () => getBoards().find(x => x.id === id) || {};
    const key = () => getJson('cmKey', null);
    const send = (sid, tid, x) => window.boardLive.req({ board: 'mark', key: key(), tg_id: sid, task_id: tid, mark: x.m, at: x.at }).then(r => r.fail === undefined);
    const done = (tid, sid, x) => keep(y => { const z = y.marks && y.marks[tid] && y.marks[tid][sid]; if (z && z.at === x.at && z.m === x.m) z.sent = true; });
    const w = {
      kids: () => b().kids || [],
      key,
      marks: () => b().marks || {},
      // итог задачи; day — день занятия 'ГГГГ-ММ-ДД': итог, поставленный позже, записывается днём занятия
      async mark(tid, sid, m, day) {
        const now = Date.now(), d = day ? new Date(day + 'T12:00') : null;
        const at = Math.floor((d && d.toDateString() !== new Date(now).toDateString() && d < now ? +d : now) / 1000);
        const x = { m, at, sent: false };
        keep(y => { const all = y.marks || (y.marks = {}); all[tid] = { ...(all[tid] || {}), [sid]: x }; });
        if (!key()) return false;
        const ok = await send(sid, tid, x);
        if (ok) done(tid, sid, x);
        return ok;
      },
      // кто на занятии: у убранных из списка итоги снимаются и с сервера
      async link(kids) {
        const was = w.kids(), gone = was.filter(k => !kids.some(n => n[0] === k[0])).map(k => k[0]), at = Math.floor(Date.now() / 1000);
        keep(y => { y.kids = kids; Object.values(y.marks || {}).forEach(mk => gone.forEach(sid => { if (mk[sid]) mk[sid] = { m: null, at, sent: false }; })); });
        return w.resend();
      },
      async resend() {
        if (!key()) return true;
        let ok = true;
        for (const [tid, mk] of Object.entries(w.marks())) for (const [sid, x] of Object.entries(mk)) {
          if (x.sent) continue;
          const sent = await send(+sid, tid, x);
          ok = ok && sent;
          if (sent) done(tid, sid, x);
        }
        // снятые итоги, дошедшие до сервера, больше не нужны
        keep(y => { Object.entries(y.marks || {}).forEach(([tid, mk]) => { Object.keys(mk).forEach(sid => { if (mk[sid].sent && !mk[sid].m) delete mk[sid]; }); if (!Object.keys(mk).length) delete y.marks[tid]; }); });
        return ok;
      },
    };
    return w;
  }

  // ---- «Чья доска?»: на чью доску добавить урок или подборку ----
  let adding = null;   // {toks, back}
  function askBoard(toks) {
    adding = { toks, back: /^#(add|board|class)=/.test(location.hash) ? '' : location.hash };
    let el = document.getElementById('bd-ask');
    if (!el) {
      el = document.createElement('div');
      el.id = 'bd-ask';
      el.className = 'bd-ask';
      document.body.appendChild(el);
      el.addEventListener('click', e => {
        const a = e.target.closest('[data-ask]');
        if (e.target === el || (a && a.dataset.ask === 'close')) { closeAsk(); return; }
        if (!a) return;
        if (a.dataset.ask === 'none') {
          const t = adding.toks, L = /^lesson:/.test(t[0]) ? t[0].slice(7) : null;
          boardBack = adding.back;
          el.hidden = true;
          if (L) location.hash = '#class=' + L; else goBoard(boardOf(t));
        } else { const b = getBoards().find(x => x.id === a.dataset.ask); if (b) choose(b); }
      });
      el.addEventListener('submit', e => {
        e.preventDefault();
        const name = e.target.elements.name.value.trim();
        if (name) choose(getBoards().find(b => b.who && b.title.toLowerCase() === name.toLowerCase()) || newBoard([], name));
      });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !el.hidden) closeAsk(); });
    }
    const choose = b => {
      const at = addTo(b, adding.toks);
      if (!at) { el.querySelector('.bd-msg').textContent = `На доске «${b.title}» больше нет места. Создайте этому ученику новую, например «${b.title} 2».`; return; }
      boardBack = adding.back;
      el.hidden = true;
      goBoard(b, at);
    };
    load.then(() => {
      const L = /^lesson:/.test(toks[0]) && list.find(x => x.id === toks[0].slice(7)), who = getBoards().filter(b => b.who);
      el.innerHTML = `<div class="bd-box" role="dialog" aria-label="Чья доска?"><h2>Чья доска?</h2>
        <p class="small">${L ? `Урок ${esc(L.topic)}. ${esc(L.title)}` : 'Задач из подборки: ' + toks.length}. Добавится в конец доски ученика.</p>
        ${who.map(b => `<button class="bd-who" type="button" data-ask="${esc(b.id)}"><b>${esc(b.title)}</b><span class="small">занятие ${dayOf(b.at)}</span></button>`).join('')}
        <form class="bd-new"><input name="name" maxlength="60" placeholder="Имя нового ученика" autocomplete="off"><button class="btn solid" type="submit">Создать доску</button></form>
        <p class="bd-msg small" role="status"></p>
        <div class="bd-top"><button class="link" type="button" data-ask="none">Без ученика</button><button class="link" type="button" data-ask="close">Отмена</button></div></div>`;
      el.hidden = false;
      if (!who.length) el.querySelector('input').focus();
    });
  }
  function closeAsk() {
    const el = document.getElementById('bd-ask');
    if (el) el.hidden = true;
    if (/^#add=/.test(location.hash)) location.hash = '';
  }

  function renderBoards() {
    const on = classTeacher(), box = $('boards');
    $('pick-board').hidden = $('boards-open').hidden = !on;
    if (!on) box.hidden = true;
    if (box.hidden) return;
    const row = b => { const n = taskCount(b.ids), k = b.ids.filter(x => /^lesson:/.test(x)).length;
      return `<div class="bd-row" data-id="${esc(b.id)}"><button class="link" type="button" data-bd="open">${esc(b.title)}</button>
        <span class="small">${[k ? 'уроков: ' + k : '', n ? 'задач: ' + n : '', dayOf(b.at)].filter(Boolean).join(' · ')}</span>
        <button class="link bd-del" type="button" data-bd="del">Удалить</button></div>`; };
    const all = getBoards(), who = all.filter(b => b.who), rest = all.filter(b => !b.who);
    box.innerHTML = `<form class="bd-new"><input name="name" maxlength="60" placeholder="Имя ученика" autocomplete="off"><button class="btn solid" type="submit">Создать доску ученика</button></form>
      ${who.map(row).join('')}
      <div class="bd-top"><button class="btn" type="button" data-bd="new">+ Пустая доска</button><button class="link" type="button" data-bd="close">Закрыть</button></div>
      ${rest.map(row).join('')}
      <p class="small">Урок добавляется на доску ученика кнопкой «Режим занятия», задачи банка — через подборку и «На доску».</p>`;
  }
  // из Телеграма доска открывается в обычном браузере: там записи, планшет и большой экран
  function addToBoard(toks) {
    const t = tgApp();
    if (t) t.openLink(SITE + '#add=' + toks.map(encodeURIComponent).join(',') + keyHash()); else askBoard(toks);
  }
  $('pick-board').addEventListener('click', () => {
    addToBoard(window.taskRender.pick.get());
  });
  $('boards-open').addEventListener('click', () => {
    const t = tgApp();
    if (t) { t.openLink(SITE + '#boards=1' + keyHash()); return; }
    $('boards').hidden = !$('boards').hidden;
    renderBoards();
  });
  $('boards').addEventListener('click', e => {
    const a = e.target.closest('[data-bd]');
    if (!a) return;
    const act = a.dataset.bd, id = a.closest('[data-id]')?.dataset.id, b = getBoards().find(x => x.id === id);
    if (act === 'close') $('boards').hidden = true;
    else if (act === 'new') goBoard(newBoard([]));
    else if (act === 'open' && b) goBoard(b);
    else if (act === 'del' && b) {
      if (!a.dataset.sure) { a.dataset.sure = '1'; a.textContent = 'Удалить вместе с записями?'; return; }
      const s = shareOf(id);
      setBoards(getBoards().filter(x => x.id !== id));
      loadClass().then(() => { window.classMode.forget(id); if (s.id && s.key()) window.boardLive.close(s.key(), s.id); s.forget(); }).catch(() => {});
      renderBoards();
    }
  });
  $('boards').addEventListener('submit', e => {
    e.preventDefault();
    const name = e.target.elements.name.value.trim();
    if (name) goBoard(getBoards().find(b => b.who && b.title.toLowerCase() === name.toLowerCase()) || newBoard([], name));
  });
  // ключ учителя для браузера берём заранее: окно Телеграм открывает только сразу после нажатия
  let boardKey = '';
  const keyHash = () => (boardKey ? '&k=' + boardKey : '');
  document.addEventListener('tg-progress', () => {
    renderBoards();
    if (window.tgTeacher && !boardKey) window.tgApi('board_key').then(r => { boardKey = (r && r.key) || ''; });
  });
  renderBoards();
  $('lesson').addEventListener('click', e => {
    const b = e.target.closest('[data-ls]');
    if (!b) return;
    const box = $('lesson'), L = list.find(x => x.id === box.dataset.topic);
    if (!L) return;
    // задать ДЗ урока выбранным ученикам: ДЗ из задач урока, у ученика оно открывает урок
    const as = box.querySelector('.lassign');
    if (b.dataset.ls === 'assign') {
      as.hidden = !as.hidden;
      if (!as.hidden && window.hwPicker) lessonPick = window.hwPicker(as.querySelector('.hw-who'), L.exam || 'ЕГЭ');
      return;
    }
    if (b.dataset.ls === 'go') {
      const who = lessonPick ? lessonPick.ids() : [], msg = as.querySelector('.msg');
      if (!who.length) { msg.textContent = 'Отметьте хотя бы одного ученика.'; return; }
      b.disabled = true;
      msg.textContent = 'Задаю…';
      window.tgApi('hw_create', { title: lessonName(L), task_ids: L.hw, tg_ids: who }).then(r => {
        b.disabled = false;
        if (!r) { msg.textContent = 'Не получилось, попробуйте ещё раз.'; return; }
        msg.textContent = `Задано: ${r.assigned ?? who.length} уч. ДЗ уже у них, а результаты — в кабинете.${window.hwNotified ? window.hwNotified(r) : ''}`;
        as.querySelectorAll('[data-s]:checked, [data-g]:checked').forEach(x => { x.checked = false; x.indeterminate = false; });
        if (window.tgReloadHw) window.tgReloadHw();
        document.dispatchEvent(new CustomEvent('hw-changed'));
      });
      return;
    }
    const t = window.Telegram && window.Telegram.WebApp;
    // в адресе Телеграма нельзя точки: 3.1.7 → 3-1-7
    const linkOf = code => `https://t.me/${BOT}?startapp=l_${L.id.replace(/\./g, '-')}${code ? '_' + code : ''}`;
    const text = `ДЗ: ${lessonName(L).replace(/^У/, 'у')}`;
    const copy = url => {
      const done = () => { b.textContent = 'Скопировано'; setTimeout(() => { b.textContent = 'Скопировать'; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(text + '\n' + url).then(done, () => prompt('Ссылка:', url));
      else prompt('Ссылка:', url);
    };
    // окно «Поделиться» Телеграм открывает только сразу после нажатия, поэтому код учителя берём заранее
    const go = code => {
      const url = linkOf(code);
      if (b.dataset.ls === 'share' && t && t.openTelegramLink)
        t.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`);
      else copy(url);
    };
    if (inviteCode !== undefined) { go(inviteCode); return; }
    const label = b.textContent;
    b.textContent = 'Секунду…';
    getInvite().then(c => { b.textContent = label; go(c); });
  });
  let inviteCode, lessonPick = null;
  const getInvite = () => (window.teacherInvite ? window.teacherInvite() : Promise.resolve(null)).then(c => (inviteCode = c || null));
  document.addEventListener('tg-progress', () => { if (window.tgTeacher) getInvite(); });

  // для hw.js и «На сегодня»: ДЗ, заданное из урока (тот же набор задач), — урок
  // «Урок 1.1.2. …», у ОГЭ — «Урок ОГЭ 1.1.2. …» (учитель видит ДЗ обоих экзаменов вместе)
  const lessonName = L => `Урок ${L.exam === 'ОГЭ' ? 'ОГЭ ' : ''}${L.topic}. ${L.title}`;
  window.lessonName = lessonName;
  // title — название ДЗ: ДЗ урока потом дополняют, и выданное раньше ДЗ (прежний состав) узнаём по названию,
  // если все его задачи ещё есть в ДЗ урока
  window.lessonByHw = (ids, title) => {
    const key = [...ids].sort().join();
    return list.find(L => L.hw.length && [...L.hw].sort().join() === key)
      || (title && ids.length && list.find(L => lessonName(L) === title && ids.every(id => L.hw.includes(id))))
      || null;
  };

  // list — все уроки (ДЗ уроков ищут по нему), mine — уроки выбранного экзамена (список, «Предыдущий/Следующий»)
  let list = [], mine = [];
  function show(topic) {
    const box = $('lesson'), lst = $('lessons-list');
    const L = topic && list.find(x => x.id === topic);
    lst.hidden = !!L;
    box.hidden = !L;
    if (!L) { box.innerHTML = ''; box.dataset.topic = ''; return; }
    if (box.dataset.topic === topic) return;
    box.dataset.topic = topic;
    const i = mine.indexOf(L), prev = i < 0 ? null : mine[i - 1], next = i < 0 ? null : mine[i + 1];
    box.innerHTML = `<p class="lback"><a href="#lessons">← Все уроки</a></p>
      <h2>Урок ${esc(L.topic)}. ${esc(L.title)}</h2>
      ${L.keywords ? `<p class="lkw">${window.texToHtml(L.keywords).replace(/^<p>|<\/p>$/g, '')}</p>` : ''}
      ${videoHtml(L.video)}
      <details class="lconspect" open><summary>${esc(L.label || 'Конспект')}</summary><div class="cond">${L.conspect != null ? conspectHtml(L.conspect) : '<p class="status">Загружаю…</p>'}</div></details>
      <div class="lclass" hidden></div>
      ${L.hw.length ? `<h3 class="lhw" id="lesson-hw">Домашнее задание</h3><div class="lteach" hidden></div><p class="lhw-res cnt" hidden></p><div class="lhw-list"><p class="status">Загружаю задачи…</p></div>` : ''}
      ${prev || next ? `<p class="lnext">${prev ? `<a class="btn" href="#lesson=${esc(prev.id)}">← Предыдущий<small>${esc(prev.topic)} ${esc(prev.title)}</small></a>` : '<span></span>'}${next ? `<a class="btn nx" href="#lesson=${esc(next.id)}">Следующий →<small>${esc(next.topic)} ${esc(next.title)}</small></a>` : '<span></span>'}</p>` : ''}`;
    box.querySelector('.lvsrc')?.addEventListener('click', e => {
      const b = e.target.closest('[data-src]');
      if (!b) return;
      box.querySelectorAll('.lvsrc [data-src]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      box.querySelector('.lvideo').innerHTML = frame(b.dataset.src);
    });
    // конспект — отдельный файл урока (out/lessons/<тема>.json), чтобы список уроков грузился быстро
    if (L.conspect == null && L.conspect_url) fetch(L.conspect_url).then(r => r.json()).then(c => {
      L.conspect = c.conspect || '';
      if (box.dataset.topic === topic) { box.querySelector('.lconspect .cond').innerHTML = conspectHtml(L.conspect); mountAnims(box); }
    }).catch(() => {
      if (box.dataset.topic === topic) box.querySelector('.lconspect .cond').innerHTML = '<p class="status">Не удалось загрузить конспект. Проверьте интернет и откройте урок ещё раз.</p>';
    });
    mountAnims(box);
    renderRes();
    renderTeach();
    renderClass();
    if (L.hw.length) bankReady.then(() => {
      if (box.dataset.topic !== topic) return;
      const hw = box.querySelector('.lhw-list');
      hw.innerHTML = '';
      // номер задачи в ДЗ — чтобы ученик мог сказать, с какой задачей проблема
      window.bankView.cards(hwTasks(L)).forEach((el, i) => {
        el.querySelector('.meta')?.insertAdjacentHTML('afterbegin', `<span class="chip num">№ ${i + 1}</span>`);
        hw.appendChild(el);
      });
    });
  }

  // 1 задание, 2 задания, 5 заданий
  const tasksWord = n => n % 10 === 1 && n % 100 !== 11 ? 'задание'
    : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'задания' : 'заданий';

  // в списке уроков: звёзды за ДЗ или сколько решено
  function resText(L) {
    const r = hwRes(L);
    return !r || !r.ok ? '' : ` · ${r.st ? `<span class="stars">${window.taskRender.starsText(r.st)}</span> ` : ''}решено ${r.ok}`;
  }

  function renderList() {
    $('lessons-list').innerHTML = mine.length ? `<h2>Уроки по темам</h2>
      <div class="lpick">${mine.map(L => `<a class="lbtn" href="#lesson=${esc(L.id)}"><b>${esc(L.topic)}</b> ${esc(L.title)}
        <small>${L.video.length ? 'видео · ' : ''}${esc((L.label || 'Конспект').toLowerCase())}${L.hw.length ? ` · ДЗ: ${L.hw.length} ${tasksWord(L.hw.length)}` : ''}${resText(L)}</small></a>`).join('')}</div>`
      : '<p class="status">Уроков пока нет.</p>';
  }

  // адрес → вкладка: #lessons или #lesson=<тема> открывают «Уроки» (true), остальное — не наше (false)
  function route() {
    const p = new URLSearchParams(location.hash.slice(1));
    if (p.get('k')) {   // ключ учителя из Телеграма
      if (/^\d+\.[0-9a-f]{40}$/.test(p.get('k'))) setJson('cmKey', p.get('k'));
      history.replaceState(null, '', location.href.replace(/&k=[^&]*/, ''));
      p.delete('k');
    }
    const h = location.hash.slice(1), cls = p.get('class');
    if (p.get('live')) { window.setTab('bank'); openLive(p); return true; }
    liveNote('');
    const ask = document.getElementById('bd-ask');
    if (ask) ask.hidden = true;
    if (p.get('add')) {
      try { localStorage.setItem('cmTeacher', '1'); } catch (e) { /* без хранилища досок не будет */ }
      window.setTab('bank');
      askBoard(p.get('add').split(',').filter(Boolean).slice(0, 200));
      return true;
    }
    if (p.get('board')) { window.setTab('bank'); openBoard(p); return true; }
    const topic = p.get('lesson') || cls;
    if (!cls && window.classMode) window.classMode.close();
    if (/^boards\b/.test(h)) {   // из Телеграма: список досок в браузере
      try { localStorage.setItem('cmTeacher', '1'); } catch (e) { /* без хранилища списка нет */ }
      history.replaceState(null, '', location.pathname + location.search);
      window.setTab('bank');
      $('boards').hidden = false;
      renderBoards();
      return true;
    }
    renderBoards();
    if (!topic && h !== 'lessons') return false;
    // урок другого экзамена (ссылка на урок ОГЭ, а выбран ЕГЭ, или наоборот) — переключаем экзамен
    const ex = topic && /^oge-/.test(topic) ? 'ОГЭ' : topic ? 'ЕГЭ' : null;
    if (ex && window.EXAM && ex !== window.EXAM) {
      try { localStorage.setItem('examKind', ex); location.reload(); return true; } catch (e) { /* без хранилища — откроем как есть */ }
    }
    window.setTab('lessons');
    load.then(() => {
      show(topic);
      renderClass();
      const L = cls && list.find(x => x.id === cls);
      if (L && hasClass(L)) openClass(L); else window.scrollTo(0, 0);
    });
    return true;
  }

  load.then(l => {
    list = l || [];
    list.forEach(L => { L.id = L.id || L.topic; L.exam = L.exam || 'ЕГЭ'; });   // старый lessons.json — без id и exam
    mine = list.filter(L => L.exam === (window.EXAM || 'ЕГЭ'));
    renderList(); window.lessonsLoaded = true; document.dispatchEvent(new CustomEvent('lessons-ready')); });
  // нажали вкладку «Уроки» — в адрес #lessons (или открытый урок), чтобы ссылку можно было отправить
  document.addEventListener('tab', e => {
    if (e.detail !== 'lessons') return;
    const t = $('lesson').dataset.topic;
    if (!/^#(lesson|class=)/.test(location.hash) && !(/tgWebAppData/.test(location.hash) && !window.Telegram)) history.replaceState(null, '', t && !$('lesson').hidden ? '#lesson=' + t : '#lessons');
  });

  window.lessonView = { route, mountAnims };
})();

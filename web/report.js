// Отчёт об ученике для родителей (report.html). Данные — снимок из кабинета учителя (teacher.js, reportData)
// в адресе страницы: #d=<base64url JSON>, комментарий учителя — &c=<текст>. Страница ничего не загружает с сервера:
// её можно распечатать, сохранить в PDF или переслать ссылкой (данные в части адреса после #, на сервер она не уходит).
(function () {
  'use strict';
  const { testScore, ogeMark, starsText } = window.taskRender;
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const plural = (n, one, few, many) => { const a = n % 10, b = n % 100;
    return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many; };
  const dateLong = ts => new Date(ts * 1000).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).replace(' г.', '');
  const ddmm = ts => { const d = new Date(ts * 1000); return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`; };
  const ddmmyy = ts => `${ddmm(ts)}.${String(new Date(ts * 1000).getFullYear()).slice(2)}`;

  function readHash() {
    const p = new URLSearchParams(location.hash.slice(1));
    const d = p.get('d');
    if (!d) return null;
    try {
      const bin = atob(d.replace(/-/g, '+').replace(/_/g, '/'));
      return { data: JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)))), note: p.get('c') || '' };
    } catch (e) { return null; }
  }

  // ---- данные ----
  const hash = readHash();
  if (!hash || !hash.data || hash.data.v !== 1) {
    $('sheet').innerHTML = '<p class="muted">Отчёт не открылся: ссылка неполная. Откройте его заново из кабинета учителя.</p>';
    document.querySelector('.controls').hidden = true;
    return;
  }
  const D = hash.data, OGE = D.ex === 'ОГЭ';
  // итог по первичному баллу: ЕГЭ — тестовый из 100, ОГЭ — отметка
  const val = p => OGE ? p : testScore(p);
  const MAXV = OGE ? 39 : 100;

  // по дням: [номер дня, ответов, верных]; неделя — с понедельника (день 0 = четверг 1.01.1970)
  const off = new Date().getTimezoneOffset() * 60;
  const today = Math.floor((D.at - off) / 86400);
  const weekOf = d => d - (d + 3) % 7;
  const dayTs = d => d * 86400 + off;
  const last30 = D.days.filter(x => x[0] > today - 30);
  const sum = (a, i) => a.reduce((s, x) => s + x[i], 0);

  // ---- плитки ----
  function tiles() {
    const ex = D.exams, e0 = ex[0], e1 = ex[1];
    const d = e0 && e1 ? val(e0[1]) - val(e1[1]) : 0;
    const fc = OGE ? `«${ogeMark(D.fc)}»` : testScore(D.fc);
    const t = [
      ['Прогноз', fc, OGE ? `отметка · ${D.fc} из 39 перв.` : 'тестовых из 100'],
      ['Последний пробник', e0 ? (OGE ? `«${ogeMark(e0[1])}»` : val(e0[1])) : '—',
        e0 ? `${ddmmyy(e0[0])}${e1 ? ` · <b class="${d > 0 ? 'up' : d < 0 ? 'down' : ''}">${d > 0 ? '+' : d < 0 ? '−' : '±'}${Math.abs(d)}</b>` : ''}` : 'пока не писал'],
      ['Освоено номеров', `${D.done}<small> из ${D.nk}</small>`, `<span class="mini"><span style="width:${pct(D.done, D.nk)}%"></span></span>`],
      ['Решено задач', D.solved, `верных ответов ${pct(D.ok, D.n)}%`],
    ];
    return `<section class="tiles">${t.map(([h, v, s]) => `<div class="tile"><div class="th">${h}</div><div class="tv">${v}</div><div class="ts">${s}</div></div>`).join('')}</section>`;
  }

  // ---- пробники: линия баллов (полые кружки — написаны не в приложении) и таблица ----
  function exams() {
    const list = D.exams;
    if (!list.length) return '';
    const pts = list.slice(0, 12).reverse();
    const W = 680, H = 200, L = 30, R = 16, T = 22, B = 26, P = 22; // P — отступ крайних точек от осей
    const x = i => pts.length === 1 ? (L + W - R) / 2 : L + P + i * (W - L - R - 2 * P) / (pts.length - 1);
    const y = v => T + (H - T - B) * (1 - v / MAXV);
    const grid = (OGE ? [[10, '«3»'], [20, '«4»'], [30, '«5»']] : [[20, '20'], [40, '40'], [60, '60'], [80, '80'], [100, '100']])
      .map(([v, t]) => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="g"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" class="ax">${t}</text>`).join('');
    const path = pts.length > 1 ? `<path class="ln" d="${pts.map((e, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(val(e[1])).toFixed(1)}`).join(' ')}"/>` : '';
    const dots = pts.map((e, i) => `<g><title>${ddmmyy(e[0])}${e[5] ? `, ${esc(e[5])}` : ''}: ${OGE ? `«${ogeMark(e[1])}», ${e[1]} из 39` : `${val(e[1])} из 100`}</title>
      <circle cx="${x(i).toFixed(1)}" cy="${y(val(e[1])).toFixed(1)}" r="5" class="${e[4] ? 'ext' : 'app'}"/>
      <text x="${x(i).toFixed(1)}" y="${(y(val(e[1])) - 10).toFixed(1)}" text-anchor="middle" class="v">${val(e[1])}</text>
      <text x="${x(i).toFixed(1)}" y="${H - 6}" text-anchor="middle" class="ax">${ddmm(e[0])}</text></g>`).join('');
    const ext = list.some(e => e[4]), app = list.some(e => !e[4]);
    const leg = ext && app ? '<p class="legend"><span class="dot app"></span> в приложении <span class="dot ext"></span> в школе и на курсах</p>' : '';
    const best = list.reduce((a, e) => e[1] > a[1] ? e : a, list[0]);
    const rows = list.map(e => `<tr><td>${ddmmyy(e[0])}</td><td>${e[4] ? esc(e[5] || 'не в приложении') : `приложение${e[5] ? `, ${esc(e[5])}` : ''}`}</td>
      <td class="n">${e[2] ?? '—'}</td><td class="n">${e[3] ?? '—'}</td><td class="n">${e[1]}</td><td class="n"><b>${OGE ? `«${ogeMark(e[1])}»` : val(e[1])}</b></td></tr>`).join('');
    return `<section class="blk"><h2>Пробные экзамены</h2>
      <p class="sub">Написано: <b>${list.length}</b>${list.length > 1 ? ` · лучший результат <b>${OGE ? `«${ogeMark(best[1])}» (${best[1]} из 39)` : `${val(best[1])} из 100`}</b>` : ''}</p>
      <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Баллы за пробные экзамены">${grid}${path}${dots}</svg>${leg}
      <table class="tbl"><thead><tr><th>Дата</th><th>Где</th><th class="n">Часть 1</th><th class="n">Часть 2</th><th class="n">Первичный</th><th class="n">${OGE ? 'Отметка' : 'Тестовый'}</th></tr></thead>
      <tbody>${rows}</tbody></table></section>`;
  }

  // ---- занятия по неделям: верные, частично верные и неверные ответы стопкой, последние 12 недель ----
  function activity() {
    const N = 12, w0 = weekOf(today);
    const weeks = Array.from({ length: N }, (_, i) => ({ d: w0 - (N - 1 - i) * 7, n: 0, ok: 0, half: 0 }));
    D.days.forEach(([d, n, ok, half]) => { const i = N - 1 - (w0 - weekOf(d)) / 7;
      if (i >= 0 && i < N) { weeks[i].n += n; weeks[i].ok += ok; weeks[i].half += half || 0; } });
    const max = Math.max(10, ...weeks.map(w => w.n));
    const W = 680, H = 170, L = 30, R = 8, T = 14, B = 24, bw = (W - L - R) / N;
    const y = v => T + (H - T - B) * (1 - v / max);
    const step = max > 200 ? 100 : max > 80 ? 50 : max > 40 ? 20 : 10;
    let grid = '';
    for (let v = step; v <= max; v += step) grid += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="g"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" class="ax">${v}</text>`;
    const bars = weeks.map((w, i) => {
      const x0 = L + i * bw + bw * 0.18, wd = bw * 0.64;
      const lbl = `<text x="${(x0 + wd / 2).toFixed(1)}" y="${H - 7}" text-anchor="middle" class="ax">${ddmm(dayTs(w.d))}</text>`;
      if (!w.n) return lbl;
      // снизу вверх: верные (синие), частично верные (оранжевые), неверные (серые); между частями просвет 2px
      let top = 0;
      const seg = (v, cls) => { if (!v) return ''; const y1 = y(top + v), y0 = y(top), gap = top ? 2 : 0; top += v;
        return `<rect x="${x0.toFixed(1)}" y="${y1.toFixed(1)}" width="${wd.toFixed(1)}" height="${Math.max(0, y0 - y1 - gap).toFixed(1)}" class="${cls}" rx="2"/>`; };
      const rects = seg(w.ok, 'ok') + seg(w.half, 'half') + seg(w.n - w.ok - w.half, 'bad');
      return `<g><title>Неделя с ${ddmm(dayTs(w.d))}: ответов ${w.n}, верных ${w.ok}${w.half ? `, частично верных ${w.half}` : ''}</title>
        ${rects}<text x="${(x0 + wd / 2).toFixed(1)}" y="${(y(w.n) - 4).toFixed(1)}" text-anchor="middle" class="v">${w.n}</text></g>${lbl}`;
    }).join('');
    const n30 = sum(last30, 1), ok30 = sum(last30, 2) + last30.reduce((a, x) => a + (x[3] || 0), 0) / 2;
    return `<section class="blk"><h2>Регулярность занятий</h2>
      <p class="sub">За 30 дней: занимался <b>${last30.length}</b> ${plural(last30.length, 'день', 'дня', 'дней')}, ответов <b>${n30}</b>${n30 ? `, верных <b>${pct(ok30, n30)}%</b>` : ''}</p>
      <svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Ответы по неделям">${grid}<line x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}" class="base"/>${bars}</svg>
      <p class="legend"><span class="sq ok"></span> верные ответы${weeks.some(w => w.half) ? ' <span class="sq half"></span> частично верные' : ''} <span class="sq bad"></span> неверные</p></section>`;
  }

  // ---- готовность по номерам экзамена ----
  const ST = { done: 'освоен', stale: 'пора повторить', work: 'в работе', none: 'не начат' };
  function kims() {
    const cells = D.kims.map(([k, s, acc, solved]) => `<span class="kc ${s}" title="№ ${k}: ${ST[s] || ''}${acc >= 0 ? `, верных ${acc}%, решено ${solved}` : ''}"><b>${k}</b><small>${acc >= 0 ? acc + '%' : '—'}</small></span>`).join('');
    return `<section class="blk"><h2>Готовность по заданиям ${OGE ? 'ОГЭ' : 'ЕГЭ'}</h2>
      <div class="kgrid">${cells}</div>
      <p class="legend">${Object.entries(ST).map(([c, t]) => `<span class="kc ${c}"></span> ${t}`).join(' ')}</p></section>`;
  }

  // ---- разделы физики: доля верных ответов ----
  function sections() {
    if (!D.secs.length) return '';
    const rows = D.secs.map(([nm, n, ok, solved]) => { const p = pct(ok, n);
      return `<li><span class="nm">${esc(nm)}</span><span class="hb"><span class="${p >= 80 ? 'good' : p >= 60 ? 'mid' : 'low'}" style="width:${p}%"></span></span>
        <span class="pv"><b>${p}%</b> <small>${solved} ${plural(solved, 'задача', 'задачи', 'задач')}</small></span></li>`; }).join('');
    const list = (h, xs) => xs.length ? `<div><h3>${h}</h3><ul class="tl">${xs.map(([t, n, ok]) => `<li>${esc(t)} <small>${pct(ok, n)}%</small></li>`).join('')}</ul></div>` : '';
    const two = list('Получается', D.strong) + list('Над чем работаем', D.weak);
    return `<section class="blk"><h2>Разделы физики</h2><p class="sub">Доля верных ответов</p><ul class="hbars">${rows}</ul>
      ${two ? `<div class="cols">${two}</div>` : ''}</section>`;
  }

  // ---- работа на занятиях: итоги задач, которые учитель отметил на доске ----
  function lessons() {
    const L = D.cls || [];
    if (!L.length) return '';
    const t = [1, 2, 3].map(i => L.reduce((a, x) => a + x[i], 0)), all = t[0] + t[1] + t[2];
    const rows = L.slice(0, 12).map(([d, a, b, c, ks]) => { const n = a + b + c;
      return `<li><span class="nm">${ddmmyy(dayTs(d))}${ks.length ? ` <small>№ ${ks.join(', ')}</small>` : ''}</span>
        <span class="hb st"><span class="good" style="width:${pct(a, n)}%"></span><span class="mid" style="width:${pct(b, n)}%"></span><span class="low" style="width:${pct(c, n)}%"></span></span>
        <span class="pv"><b>${a} из ${n}</b> сам${b ? ` <small>с подсказкой ${b}</small>` : ''}${c ? ` <small>не решил ${c}</small>` : ''}</span></li>`; }).join('');
    return `<section class="blk"><h2>Работа на занятиях</h2>
      <p class="sub">${L.length} ${plural(L.length, 'занятие', 'занятия', 'занятий')}, задач <b>${all}</b>: сам <b>${t[0]}</b>, с подсказкой <b>${t[1]}</b>, не решил <b>${t[2]}</b></p>
      <ul class="hbars hw">${rows}</ul>${L.length > 12 ? `<p class="sub">и ещё ${L.length - 12}</p>` : ''}
      <p class="legend"><span class="sq cg"></span> сам <span class="sq cm"></span> с подсказкой <span class="sq cl"></span> не решил</p></section>`;
  }

  // ---- домашние задания ----
  function homework() {
    if (!D.hw.length) return '';
    const full = D.hw.filter(([, ok, n]) => ok === n).length;
    const rows = D.hw.slice(0, 10).map(([t, ok, n, st, part]) => `<li><span class="nm">${esc(t)}</span><span class="hb"><span class="${ok === n ? 'good' : 'mid'}" style="width:${pct(ok, n)}%"></span></span>
      <span class="pv"><b>${ok} из ${n}</b>${part ? ` <small>частично ${part}</small>` : ''} ${st ? `<span class="stars">${starsText(st)}</span>` : ''}</span></li>`).join('');
    return `<section class="blk"><h2>Домашние задания</h2>
      <p class="sub">Выполнено полностью: <b>${full} из ${D.hw.length}</b></p><ul class="hbars hw">${rows}</ul>
      ${D.hw.length > 10 ? `<p class="sub">и ещё ${D.hw.length - 10}</p>` : ''}</section>`;
  }

  function note() {
    return `<section class="blk note${hash.note ? '' : ' empty'}"><h2>Комментарий преподавателя</h2>
      <textarea id="note" rows="4" placeholder="Напишите несколько слов для родителей — они попадут в отчёт и в ссылку">${esc(hash.note)}</textarea>
      <div id="note-print" class="note-print">${esc(hash.note)}</div></section>`;
  }

  document.title = `Отчёт: ${D.name} · Саня дай сотку`;
  $('sheet').innerHTML = `<header class="rh">
      <img src="web/logo.svg" alt="" class="logo"><div><div class="brand">САНЯ ДАЙ СОТКУ</div><div class="kind">Подготовка к ${D.ex} по физике</div></div>
      <div class="date">${dateLong(D.at)}</div></header>
    <h1>${esc(D.name)}</h1><p class="who">${D.grade ? `${esc(D.grade)} класс · ` : ''}отчёт об успехах</p>
    ${D.n ? tiles() : '<p class="sub">В приложении задач ещё не решал.</p>'}
    ${exams()}${D.n ? activity() + kims() + sections() : ''}${lessons()}${homework()}${note()}
    <footer class="rf">Отчёт составлен ${dateLong(D.at)} по ответам в Телеграм-приложении @physics_is_phun_bot${(D.cls || []).length ? " и итогам занятий" : ""}</footer>`;

  // комментарий — в адрес (чтобы попал в пересылаемую ссылку) и в печатную версию
  let tmr = 0;
  $('note').addEventListener('input', e => {
    const v = e.target.value;
    $('note-print').textContent = v;
    e.target.closest('.note').classList.toggle('empty', !v.trim());
    clearTimeout(tmr);
    tmr = setTimeout(() => {
      const p = new URLSearchParams(location.hash.slice(1));
      if (v.trim()) p.set('c', v); else p.delete('c');
      history.replaceState(null, '', '#' + p.toString());
    }, 300);
  });
  $('print').addEventListener('click', () => window.print());
  $('copy').addEventListener('click', () => {
    const done = () => { $('copied').hidden = false; setTimeout(() => { $('copied').hidden = true; }, 2500); };
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, () => prompt('Ссылка на отчёт:', location.href));
    else prompt('Ссылка на отчёт:', location.href);
  });
})();

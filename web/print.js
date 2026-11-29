// Страница подборки: задачи из адреса (#ids=a,b,c&t=Заголовок) для печати и сохранения в PDF.
(function () {
  'use strict';
  const { solutionHtml, conditionHtml, answerHtml, pick } = window.taskRender;
  const $ = id => document.getElementById(id);
  const OPTS = ['name', 'kim', 'id', 'line', 'space', 'ans', 'sol'];
  let byId = {}, ids = [];
  const MM = 96 / 25.4;
  // клетка ≈5 мм векторными линиями (SVG): в PDF и при печати линии чёткие, а не размытая картинка-градиент.
  // Размер клетки подгоняется под ширину поля, чтобы по горизонтали помещалось целое число клеток.
  function cellOf(b) { const w = b.clientWidth; return w / Math.max(1, Math.round(w / (5 * MM))); }
  function drawGrid(b) {
    const w = b.clientWidth, h = b.clientHeight, c = cellOf(b);
    let l = '';
    for (let x = c; x < w - 1; x += c) l += `<line x1="${x.toFixed(2)}" y1="0" x2="${x.toFixed(2)}" y2="${h}"/>`;
    for (let y = c; y < h - 1; y += c) l += `<line x1="0" y1="${y.toFixed(2)}" x2="${w}" y2="${y.toFixed(2)}"/>`;
    b.innerHTML = `<svg class="p2grid" width="${w}" height="${h}">${l}</svg>`;
  }

  function readHash() {
    const p = new URLSearchParams(location.hash.slice(1));
    ids = (p.get('ids') || '').split(',').map(s => s.trim()).filter(Boolean);
    if (!ids.length) ids = pick.get();
    if (p.get('t')) $('title').value = p.get('t');
  }

  function writeHash() {
    const p = new URLSearchParams();
    p.set('ids', ids.join(','));
    if ($('title').value !== 'Домашнее задание') p.set('t', $('title').value);
    history.replaceState(null, '', '#' + p.toString().replace(/%2C/g, ','));
  }

  function opt(k) { return $('o-' + k).checked; }

  function render() {
    writeHash();
    const tasks = ids.map(id => byId[id]).filter(Boolean);
    const missing = ids.length - tasks.length;
    document.title = ($('title').value || 'Подборка задач') + ' · Саня дай сотку';
    $('h-title').textContent = $('title').value;
    $('h-name').hidden = !opt('name');
    // колонтитул слева: ЕГЭ или ОГЭ (если в подборке оба — оба через косую черту)
    const exams = [...new Set(tasks.map(t => t.exam))].sort();
    const exam = exams.length ? exams.join(' / ') : 'ЕГЭ';
    $('rh-exam').textContent = exam;
    $('rh-style').textContent = `@media print { @page { @top-left { content: "${exam}"; vertical-align: bottom; padding-bottom: 2pt; margin-bottom: 6mm; border-bottom: .4pt solid #000; font: italic 10pt "CMU Serif", serif; } } @page :first { @top-left { content: none; border: 0; } } }`;
    $('status').textContent = !tasks.length ? 'Подборка пуста. Добавьте задачи кнопкой «В подборку» в банке.'
      : missing ? `Не нашлось задач: ${missing} (возможно, их убрали из банка).` : '';

    $('tasks').innerHTML = tasks.map((t, i) => {
      const c = conditionHtml(t);
      const figs = c.rest.map(src => `<img src="${src}" alt="Рисунок к задаче">`).join('');
      // подпись внизу задачи: КИМ и номер на сайте (номер в подборке уже стоит у задачи)
      const meta = [opt('kim') ? `КИМ ${t.kim}` : '', opt('id') ? t.id : ''].filter(Boolean).join(' · ');
      // у задачи с клеткой подпись стоит над клеткой, чтобы не оторваться от неё на новую страницу
      const space = opt('space') && (t.exam === 'ОГЭ' ? t.kim >= 17 : t.kim >= 21);
      const metaHtml = meta ? `<p class="pmeta">${meta}</p>` : '';
      // задача второй части с клеткой начинается с новой страницы (кроме первой задачи листа)
      return `<li class="ptask${space ? ' p2' : ''}${space && i ? ' newpage' : ''}" data-id="${t.id}">
        <span class="pnum">${i + 1}</span>
        <button class="rm" type="button" title="Убрать из подборки" aria-label="Убрать из подборки">✕</button>
        <div class="cond">${c.html}</div>
        ${figs ? `<div class="figs">${figs}</div>` : ''}
        ${opt('line') && t.kim <= 20 ? `<p class="ans-line">Ответ:<span class="fill"></span>${t.unit ? t.unit : ''}</p>` : ''}
        ${space ? '' : metaHtml}
        ${space ? `${metaHtml}<div class="p2space${t.exam !== 'ОГЭ' && t.kim >= 25 ? ' big' : ''}" aria-hidden="true"></div>` : ''}
      </li>`;
    }).join('');

    $('answers').innerHTML = opt('ans') && tasks.length ? `<h2>Ответы</h2><table class="atable"><tbody>${
      tasks.map((t, i) => `<tr><td>${i + 1}</td><td>${answerHtml(t)}</td><td class="pid">${t.id}</td></tr>`).join('')}</tbody></table>` : '';
    const sols = tasks.map((t, i) => [t, i]).filter(([t]) => t.solution);
    $('solutions').innerHTML = opt('sol') && sols.length ? `<h2>Решения</h2>${
      sols.map(([t, i]) => `<div class="psol"><h3>Задача ${i + 1}</h3><div class="cond">${solutionHtml(t)}</div></div>`).join('')}` : '';
    fitWhenReady();
  }

  // клетка второй части занимает всё место до низа страницы: задача с клеткой начинается с новой страницы,
  // поэтому высоту клетки можно посчитать заранее. Лист на экране шириной с A4 (поля 18 мм, как при печати),
  // текст и рисунки занимают столько же места, сколько на бумаге. На узком экране оставляем высоту из CSS.
  function fitGrids() {
    const sheet = document.querySelector('.sheet');
    const boxes = [...document.querySelectorAll('.p2space')];
    boxes.forEach(b => { b.style.height = ''; });
    if (!sheet || Math.abs(sheet.offsetWidth - 210 * MM) > 3) { boxes.forEach(drawGrid); return; }
    const top0 = sheet.getBoundingClientRect().top + 14 * MM;        // начало текста первой страницы
    boxes.forEach(b => {
      const li = b.closest('.ptask');
      const first = !li.classList.contains('newpage');
      // высота текста страницы: A4 минус поля (у первой страницы верхнее поле меньше)
      const page = (first ? 297 - 13 - 18 : 297 - 22 - 18) * MM;
      const used = b.getBoundingClientRect().top - (first ? top0 : li.getBoundingClientRect().top);
      const free = page - used - 5 * MM;                               // запас на округления
      const c = cellOf(b), border = b.offsetHeight - b.clientHeight;
      if (free >= 50 * MM) b.style.height = Math.floor((free - border) / c) * c + border + 'px';  // целое число клеток
      drawGrid(b);
    });
  }
  function fitWhenReady() {
    const imgs = [...document.querySelectorAll('.sheet img')].map(i => i.complete ? null : new Promise(r => { i.onload = i.onerror = r; }));
    Promise.all([document.fonts ? document.fonts.ready : null, ...imgs]).then(fitGrids);
  }
  window.addEventListener('beforeprint', fitGrids);

  $('tasks').addEventListener('click', e => {
    const b = e.target.closest('.rm');
    if (!b) return;
    const id = b.closest('.ptask').dataset.id;
    ids = ids.filter(x => x !== id);
    pick.set(pick.get().filter(x => x !== id));
    render();
  });
  OPTS.forEach(k => $('o-' + k).addEventListener('change', render));
  $('title').addEventListener('input', render);
  $('print').addEventListener('click', () => window.print());
  $('copy').addEventListener('click', () => {
    const ok = () => { $('msg').textContent = 'Ссылка скопирована'; };
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(ok, () => { $('msg').textContent = location.href; });
    else $('msg').textContent = location.href;
  });

  readHash();
  fetch('out/bank.json', { cache: 'no-cache' }).then(r => r.json()).then(b => {
    b.forEach(t => { byId[t.id] = t; });
    render();
    // решения для листа: догружаем файлы решений задач подборки и перерисовываем
    window.taskRender.loadSol(ids.map(id => byId[id])).then(render);
  }).catch(() => { $('status').textContent = 'Не удалось загрузить банк задач. Обновите страницу.'; });
})();

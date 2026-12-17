// Страница подборки: задачи из адреса (#ids=a,b,c&t=Заголовок) для печати и сохранения в PDF.
(function () {
  'use strict';
  const { solutionHtml, conditionHtml, answerHtml, pick } = window.taskRender;
  const $ = id => document.getElementById(id);
  const OPTS = ['name', 'kim', 'id', 'line', 'space', 'ans', 'sol'];
  let byId = {}, ids = [];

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
      return `<li class="ptask" data-id="${t.id}">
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
    // на листе все рисунки грузим сразу: «ленивые» картинки за экраном браузер при печати
    // не успевает загрузить, и в бумаге/PDF на их месте пусто
    document.querySelectorAll('.sheet img').forEach(img => { img.loading = 'eager'; });
  }

  // печать только после загрузки всех рисунков листа
  function whenImagesReady() {
    const imgs = [...document.querySelectorAll('.sheet img')].filter(img => !img.complete);
    return Promise.all(imgs.map(img => new Promise(ok => {
      img.addEventListener('load', ok, { once: true });
      img.addEventListener('error', ok, { once: true });
    })));
  }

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
  $('print').addEventListener('click', () => {
    const b = $('print');
    b.disabled = true;
    whenImagesReady().then(() => { b.disabled = false; window.print(); });
  });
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

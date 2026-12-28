// Фото решений 2 части (миграция 016, действия p2_photo / p2_photo_del / p2_grade с marks в функции tg-auth).
// Ученик снимает решение на бумаге и сдаёт его к задаче; учитель открывает фото во весь экран,
// делает пометки пером и ставит балл. Пометки — векторные линии поверх фото: координаты 0…10000
// от ширины и высоты фото, толщина в тысячных долях ширины, поэтому на любом экране они ложатся на те же места.
// window.p2Photo: compress(file) → base64 JPEG; view({photos, marks, edit, max, score, title, onScore}); thumbs(photos, marks).
(function () {
  const MAX_SIDE = 1600, MAX_B64 = 2.5 * 1024 * 1024;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // сжать фото с телефона (часто 4000 px и 5 МБ) до 1600 px по длинной стороне; поворот по EXIF браузер учитывает сам
  function compress(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const k = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.naturalWidth * k));
        c.height = Math.max(1, Math.round(img.naturalHeight * k));
        const g = c.getContext('2d');
        g.fillStyle = '#fff';
        g.fillRect(0, 0, c.width, c.height);
        g.drawImage(img, 0, 0, c.width, c.height);
        let q = 0.82, b64 = c.toDataURL('image/jpeg', q);
        while (b64.length > MAX_B64 && q > 0.4) { q -= 0.12; b64 = c.toDataURL('image/jpeg', q); }
        resolve(b64.replace(/^data:image\/jpeg;base64,/, ''));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('image')); };
      img.src = url;
    });
  }

  // линии пометок в SVG поверх фото: viewBox по пропорциям фото (ширина 1000)
  const pathD = (pts, h) => {
    let d = '';
    for (let i = 0; i < pts.length; i += 2) d += (i ? 'L' : 'M') + (pts[i] / 10).toFixed(1) + ' ' + (pts[i + 1] / 10000 * h).toFixed(1);
    if (pts.length === 2) d += 'l0.01 0';   // точка
    return d;
  };
  const strokeEl = (s, h, i) => `<path d="${pathD(s[2], h)}" stroke="${esc(s[0])}" stroke-width="${s[1]}" data-i="${i}"/>`;
  function drawMarks(svg, list, h) {
    svg.setAttribute('viewBox', `0 0 1000 ${h}`);
    svg.innerHTML = (list || []).map((s, i) => strokeEl(s, h, i)).join('');
  }
  // высота viewBox: по настоящим размерам фото, когда оно загрузится
  const hOf = img => img.naturalWidth ? 1000 * img.naturalHeight / img.naturalWidth : 1414;

  // миниатюры под задачей (у ученика и в кабинете): ✎ — на фото есть пометки учителя
  function thumbs(photos, marks, del) {
    return (photos || []).map(([n, url], i) => `<span class="p2-th" data-ph="${i}">${url
      ? `<img src="${esc(url)}" alt="Фото решения ${i + 1}" loading="lazy">` : '<span class="muted small">нет ссылки</span>'}${
      marks && marks[n] && marks[n].length ? '<b class="p2-mk" title="Есть пометки учителя">✎</b>' : ''}${
      del ? `<button type="button" class="p2-del" data-phdel="${esc(n)}" aria-label="Убрать фото">✕</button>` : ''}</span>`).join('');
  }

  // Просмотр во весь экран. edit — учитель: перо, ластик (стирает линию целиком), отмена, баллы внизу.
  // onScore(балл, пометки) вызывается кнопкой балла; закрытие без балла пометки не сохраняет.
  let open = null;
  function view(o) {
    if (open) open.close();
    const marks = JSON.parse(JSON.stringify(o.marks || {})), hist = [];
    let tool = 'pen', color = '#e0261b', cur = null, dirty = false;
    const box = document.createElement('div');
    box.className = 'pv' + (o.edit ? ' pv-edit' : '');
    box.innerHTML = `<div class="pv-bar">${o.edit ? `
        <button type="button" class="btn" data-tool="pen" aria-pressed="true">✏ Перо</button>
        <span class="pv-col"><button type="button" data-col="#e0261b" aria-pressed="true" style="--c:#e0261b" aria-label="Красный"></button><button type="button" data-col="#1f9d3a" aria-pressed="false" style="--c:#1f9d3a" aria-label="Зелёный"></button></span>
        <button type="button" class="btn" data-tool="erase" aria-pressed="false">Ластик</button>
        <button type="button" class="btn" data-tool="scroll" aria-pressed="false">✋ Листать</button>
        <button type="button" class="btn" data-undo aria-label="Отменить">↶</button>` : `<span class="pv-title">${esc(o.title || 'Фото решения')}</span>`}
        <button type="button" class="btn pv-x" data-close>✕ Закрыть</button></div>
      <div class="pv-body">${o.photos.map(([n, url], i) => `<div class="pv-ph" data-n="${esc(n)}">
        <img src="${esc(url || '')}" alt="Фото решения ${i + 1}" draggable="false"><svg class="pv-svg" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"></svg></div>`).join('')}
        ${o.edit ? '' : Object.keys(marks).length ? '<p class="pv-note">Красным и зелёным — пометки учителя.</p>' : ''}</div>
      ${o.edit ? `<div class="pv-foot"><span>Балл:</span>${Array.from({ length: o.max + 1 }, (_, g) =>
        `<button type="button" class="btn" data-score="${g}" aria-pressed="${o.score === g}">${g}</button>`).join('')}<span class="pv-msg small">из ${o.max} · пометки сохраняются вместе с баллом</span></div>` : ''}`;
    document.body.appendChild(box);
    document.documentElement.classList.add('pv-open');
    const phs = [...box.querySelectorAll('.pv-ph')];
    const redraw = ph => { const img = ph.querySelector('img'); drawMarks(ph.querySelector('svg'), marks[ph.dataset.n], hOf(img)); };
    phs.forEach(ph => { const img = ph.querySelector('img'); redraw(ph); img.addEventListener('load', () => redraw(ph)); });

    function close() {
      box.remove();
      document.documentElement.classList.remove('pv-open');
      document.removeEventListener('keydown', onKey);
      open = null;
    }
    const onKey = e => { if (e.key === 'Escape') close(); if (o.edit && (e.ctrlKey || e.metaKey) && e.key === 'z') undo(); };
    document.addEventListener('keydown', onKey);
    function setTool(t) {
      tool = t;
      box.dataset.tool = t;
      box.querySelectorAll('[data-tool]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tool === t)));
    }
    if (o.edit) setTool('pen');
    function undo() {
      const h = hist.pop();
      if (!h) return;
      const list = marks[h.n] || (marks[h.n] = []);
      if (h.add) list.splice(list.indexOf(h.add), 1); else list.splice(h.i, 0, h.del);
      dirty = true;
      redraw(phs.find(p => p.dataset.n === h.n));
    }
    box.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.close !== undefined) {
        // новые пометки без балла: первое нажатие предупреждает, второе закрывает
        if (o.edit && dirty && !b.dataset.sure) { b.dataset.sure = '1'; b.textContent = '✕ Закрыть без сохранения'; return; }
        close();
        return;
      }
      if (b.dataset.tool) { setTool(b.dataset.tool); return; }
      if (b.dataset.col) {
        color = b.dataset.col;
        box.querySelectorAll('[data-col]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        setTool('pen');
        return;
      }
      if (b.dataset.undo !== undefined) { undo(); return; }
      if (b.dataset.score !== undefined) {
        const out = {};
        for (const [n, l] of Object.entries(marks)) if (l.length && o.photos.some(p => p[0] === n)) out[n] = l;
        const msg = box.querySelector('.pv-msg');
        msg.textContent = 'Сохраняю…';
        box.querySelectorAll('[data-score]').forEach(x => { x.disabled = true; });
        Promise.resolve(o.onScore(+b.dataset.score, Object.keys(out).length ? out : null)).then(ok => {
          if (ok) { close(); return; }
          msg.textContent = 'Не получилось сохранить. Проверьте интернет и нажмите балл ещё раз.';
          box.querySelectorAll('[data-score]').forEach(x => { x.disabled = false; });
        });
      }
    });
    if (!o.edit) return (open = { close });

    // перо и ластик: мышь, стилус планшета и палец (в режиме «Листать» палец листает)
    const at = (ph, e) => {
      const r = ph.querySelector('img').getBoundingClientRect();
      const cl = v => Math.max(0, Math.min(10000, Math.round(v)));
      return [cl((e.clientX - r.left) / r.width * 10000), cl((e.clientY - r.top) / r.height * 10000)];
    };
    // ластик стирает линию целиком: ближайшую к пальцу или перу в пределах 12 px экрана
    function eraseAt(ph, e) {
      const r = ph.querySelector('img').getBoundingClientRect(), n = ph.dataset.n, list = marks[n] || [];
      const x = e.clientX - r.left, y = e.clientY - r.top, kx = r.width / 10000, ky = r.height / 10000;
      let best = -1, bd = 144;
      list.forEach((s, i) => {
        const p = s[2];
        for (let j = 0; j < p.length; j += 2) {
          const d = (p[j] * kx - x) ** 2 + (p[j + 1] * ky - y) ** 2;
          if (d < bd) { bd = d; best = i; }
        }
      });
      if (best < 0) return;
      hist.push({ n, i: best, del: list[best] });
      list.splice(best, 1);
      dirty = true;
      redraw(ph);
    }
    phs.forEach(ph => {
      const svg = ph.querySelector('svg');
      ph.addEventListener('pointerdown', e => {
        if (tool === 'scroll' || (e.pointerType === 'mouse' && e.button !== 0)) return;
        e.preventDefault();
        ph.setPointerCapture(e.pointerId);
        if (tool === 'erase') { cur = { erase: true }; eraseAt(ph, e); return; }
        const w = Math.max(2, Math.round(1000 * 2.5 / ph.getBoundingClientRect().width));   // ~2,5 px на экране учителя
        cur = { ph, s: [color, Math.min(40, w), at(ph, e)] };
        const h = hOf(ph.querySelector('img'));
        svg.insertAdjacentHTML('beforeend', strokeEl(cur.s, h, -1));
        cur.el = svg.lastElementChild;
      });
      ph.addEventListener('pointermove', e => {
        if (!cur) return;
        if (cur.erase) { eraseAt(ph, e); return; }
        const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
        for (const ev of evs.length ? evs : [e]) {
          const [x, y] = at(ph, ev), p = cur.s[2];
          if (Math.abs(x - p[p.length - 2]) + Math.abs(y - p[p.length - 1]) < 8) continue;
          p.push(x, y);
        }
        cur.el.setAttribute('d', pathD(cur.s[2], hOf(ph.querySelector('img'))));
      });
      const end = () => {
        if (!cur) return;
        if (!cur.erase) {
          const n = ph.dataset.n;
          (marks[n] || (marks[n] = [])).push(cur.s);
          hist.push({ n, add: cur.s });
          dirty = true;
          redraw(ph);
        }
        cur = null;
      };
      ph.addEventListener('pointerup', end);
      ph.addEventListener('pointercancel', end);
    });
    return (open = { close });
  }

  window.p2Photo = { compress, view, thumbs };
})();

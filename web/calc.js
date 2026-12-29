// Калькулятор на доске занятия (кнопка в левой панели web/class.js): окно поверх доски, его можно двигать за заголовок.
// window.boardCalc: toggle(куда вставить), hide(), isOpen(), calc(выражение, {deg, ans}) — число или ошибка.
// Выражение разбирается здесь же, без eval. 1,6E-19 — одно число, поэтому 8/1,6E-19 считается так, как ждёт физик.
(() => {
  const FN = {
    sin: (x, u) => clean(Math.sin(x * u)), cos: (x, u) => clean(Math.cos(x * u)),
    tg: (x, u) => { const c = clean(Math.cos(x * u)); return c ? clean(Math.sin(x * u)) / c : NaN; },
    arcsin: (x, u) => Math.asin(x) / u, arccos: (x, u) => Math.acos(x) / u, arctg: (x, u) => Math.atan(x) / u,
    lg: x => Math.log10(x), ln: x => Math.log(x), '√': x => Math.sqrt(x),
  };
  const clean = v => Math.abs(v) < 1e-15 ? 0 : v;   // cos 90° — ровно 0
  const RE = /\s*(?:(\d+(?:\.\d*)?|\.\d+)(?:E([+-]?\d+))?|(arcsin|arccos|arctg|sin|cos|tg|lg|ln|√|Ans|π|[-+*/^()²³]))/y;

  function tokens(src) {
    const s = src.replace(/(\d)\s+(?=\d)/g, '$1').replace(/,/g, '.').replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/[÷:]/g, '/').replace(/[eеЕ]/g, 'E').trim(), out = [];
    RE.lastIndex = 0;
    while (RE.lastIndex < s.length) {
      const m = RE.exec(s);
      if (!m) throw new Error('syntax');
      out.push(m[1] !== undefined ? { v: +(m[1] + (m[2] ? 'e' + m[2] : '')) } : m[3]);
    }
    return out;
  }
  function calc(src, { deg = true, ans = 0 } = {}) {
    const t = tokens(src), u = deg ? Math.PI / 180 : 1;
    let i = 0;
    const sum = () => { let a = prod(); while (t[i] === '+' || t[i] === '-') a = t[i++] === '+' ? a + prod() : a - prod(); return a; };
    const starts = x => x !== undefined && (x === '(' || x === 'π' || x === 'Ans' || FN[x]);
    const prod = () => {
      let a = sign();
      for (;;) {
        if (t[i] === '*') { i++; a *= sign(); }
        else if (t[i] === '/') { i++; a /= sign(); }
        else if (starts(t[i])) a *= power();   // 2π, 3sin(30)
        else return a;
      }
    };
    const sign = () => t[i] === '-' ? (i++, -sign()) : t[i] === '+' ? (i++, sign()) : power();
    const power = () => {
      let a = atom();
      while (t[i] === '²' || t[i] === '³') a = a ** (t[i++] === '²' ? 2 : 3);
      return t[i] === '^' ? (i++, a ** sign()) : a;
    };
    const atom = () => {
      const x = t[i++];
      if (x && typeof x === 'object') return x.v;
      if (x === 'π') return Math.PI;
      if (x === 'Ans') return ans;
      if (x === '(') { const a = sum(); if (t[i] === ')') i++; else if (i < t.length) throw new Error('syntax'); return a; }   // в конце скобку можно не закрывать
      if (FN[x]) return FN[x](t[i] === '(' ? atom() : power(), u);
      throw new Error('syntax');
    };
    const r = sum();
    if (i < t.length) throw new Error('syntax');
    return r;
  }

  // 0,00000016 → 1,6·10⁻⁷; обычные числа — до 10 значащих цифр
  function show(v) {
    if (!isFinite(v)) return 'Не определено';
    const n = +v.toPrecision(10), a = Math.abs(n), ru = s => s.replace('.', ',').replace('-', '−');
    if (!n) return '0';
    if (a < 1e7 && a >= 1e-3) return ru(String(n));
    const [m, e] = n.toExponential().split('e');
    return `${ru(m)}·10<sup>${ru(String(+e))}</sup>`;
  }

  const KEYS = [
    ['deg'], ['(', '('], [')', ')'], ['del', '⌫', 'Удалить'], ['C', 'C', 'Очистить'],
    ['sin(', 'sin'], ['cos(', 'cos'], ['tg(', 'tg'], ['√(', '√', 'Корень'], ['²', 'x²'],
    ['arcsin(', 'arcsin'], ['arccos(', 'arccos'], ['arctg(', 'arctg'], ['^', 'x<sup>y</sup>', 'Степень'], ['^(-1)', '1/x'],
    ['7', '7'], ['8', '8'], ['9', '9'], ['/', '÷'], ['E', '·10<sup>x</sup>', 'Порядок: 1,6E-19 — это 1,6·10⁻¹⁹'],
    ['4', '4'], ['5', '5'], ['6', '6'], ['·', '×'], ['π', 'π'],
    ['1', '1'], ['2', '2'], ['3', '3'], ['-', '−'], ['Ans', 'Ans', 'Прошлый ответ'],
    ['0', '0'], [',', ','], ['+', '+'], ['=', '=', 'Посчитать (Enter)'],
  ];
  let box, inp, res, hist, deg = true, ans = 0, done = false, past = [];

  function build() {
    box = document.createElement('div');
    box.className = 'cm-calc cm-p';
    box.hidden = true;
    box.innerHTML = `<div class="cc-h"><b>Калькулятор</b><button class="cm-b" type="button" data-k="close" aria-label="Закрыть калькулятор" title="Закрыть">✕</button></div>
      <div class="cc-hist"></div>
      <input class="cc-in" type="text" inputmode="none" autocomplete="off" spellcheck="false" aria-label="Выражение">
      <div class="cc-res" role="status"></div>
      <div class="cc-keys">${KEYS.map(([k, t, title]) => `<button class="cm-b${/^[\d,]$/.test(k) ? ' cc-d' : k === '=' ? ' cc-eq' : ''}${k === '0' ? ' cc-0' : ''}" type="button" data-k="${k}"${title ? ` title="${title}" aria-label="${title}"` : ''}>${t || ''}</button>`).join('')}</div>`;
    inp = box.querySelector('.cc-in'); res = box.querySelector('.cc-res'); hist = box.querySelector('.cc-hist');
    box.addEventListener('click', e => {
      e.stopPropagation();
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.h) { inp.value = past[+b.dataset.h].src; done = false; preview(); return; }
      press(b.dataset.k);
    });
    box.addEventListener('pointerdown', e => { if (e.target.closest('.cc-keys, .cc-hist')) e.preventDefault(); });   // курсор остаётся в строке
    box.addEventListener('mousedown', e => { if (e.target.closest('.cc-keys, .cc-hist')) e.preventDefault(); });
    inp.addEventListener('input', () => { done = false; preview(); });
    inp.addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); press('='); }
      else if (e.key === 'Escape') { e.preventDefault(); press('close'); }
      else if (!e.ctrlKey && !e.metaKey && !e.altKey && (e.key === '*' || (done && e.key.length === 1))) { e.preventDefault(); press(e.key === '*' ? '·' : e.key); }
    });
    const head = box.querySelector('.cc-h');
    let grab = null;
    head.addEventListener('pointerdown', e => {
      if (e.target.closest('button')) return;
      const r = box.getBoundingClientRect();
      grab = { x: e.clientX - r.left, y: e.clientY - r.top };
      head.setPointerCapture(e.pointerId);
    });
    head.addEventListener('pointermove', e => { if (grab) place(e.clientX - grab.x, e.clientY - grab.y); });
    ['pointerup', 'pointercancel'].forEach(t => head.addEventListener(t, () => { grab = null; }));
    window.addEventListener('resize', () => { if (!box.hidden && box.style.left) { const r = box.getBoundingClientRect(); place(r.left, r.top); } });
    degKey();
  }
  // окно целиком остаётся на экране
  function place(x, y) {
    box.style.left = Math.max(4, Math.min(window.innerWidth - box.offsetWidth - 4, x)) + 'px';
    box.style.top = Math.max(4, Math.min(window.innerHeight - box.offsetHeight - 4, y)) + 'px';
    box.style.right = box.style.bottom = 'auto';
  }
  function degKey() {
    const b = box.querySelector('[data-k=deg]');
    b.textContent = deg ? 'град' : 'рад';
    b.title = deg ? 'Углы в градусах. Нажмите, чтобы считать в радианах' : 'Углы в радианах. Нажмите, чтобы считать в градусах';
  }
  function preview() {
    let t = '';
    try { if (inp.value.trim()) t = '= ' + show(calc(inp.value, { deg, ans })); } catch (e) { /* выражение ещё не дописано */ }
    res.innerHTML = t;
    res.classList.remove('done');
  }
  function press(k) {
    if (k === 'close') { hide(); return; }
    if (k === 'deg') { deg = !deg; degKey(); if (!done) preview(); return; }
    if (k === 'C') { inp.value = ''; done = false; preview(); return; }
    if (k === '=') {
      let src = inp.value.trim();
      if (!src || done) return;
      src += ')'.repeat(Math.max(0, src.split('(').length - src.split(')').length));
      let v;
      try { v = calc(src, { deg, ans }); } catch (e) { res.textContent = 'Проверьте запись'; return; }
      inp.value = src;
      res.innerHTML = '= ' + show(v);
      if (!isFinite(v)) return;
      res.classList.add('done');
      past = [...past, { src: src.replace(/Ans/g, `(${String(+ans.toPrecision(10)).replace('.', ',').replace('e', 'E')})`), out: show(v) }].slice(-3);
      hist.innerHTML = past.slice(0, -1).map((h, i) => `<button type="button" data-h="${i}" title="Вернуть в строку">${h.src.replace(/[&<>]/g, '')} = ${h.out}</button>`).join('');
      ans = v;
      done = true;
      return;
    }
    // после «=» знак продолжает расчёт с ответа, а цифра начинает новый
    if (done && k !== 'del') { inp.value = /^[-+*/·^²³]/.test(k) ? 'Ans' : ''; inp.setSelectionRange(inp.value.length, inp.value.length); }
    done = false;
    let a = inp.selectionStart, z = inp.selectionEnd;
    if (k === 'del') {
      // функция вместе со скобкой стирается одним нажатием
      if (a === z) a -= (/(?:arcsin|arccos|arctg|sin|cos|tg|√)\($|Ans$|[^]$/.exec(inp.value.slice(0, a)) || [''])[0].length;
      k = '';
    }
    inp.setRangeText(k, a, z, 'end');
    inp.scrollLeft = 1e6;
    preview();
  }

  const isOpen = () => !!box && !box.hidden;
  function hide() { if (box && !box.hidden) { box.hidden = true; inp.blur(); box.dispatchEvent(new CustomEvent('calc', { bubbles: true })); } }
  function toggle(root) {
    if (!box) build();
    if (box.parentNode !== root) root.appendChild(box);
    if (isOpen()) { hide(); return; }
    box.hidden = false;
    inp.focus({ preventScroll: true });
    box.dispatchEvent(new CustomEvent('calc', { bubbles: true }));
  }
  window.boardCalc = { toggle, hide, isOpen, calc, show };
})();

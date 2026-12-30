// Общая доска занятия: связь доски (web/class.js) с сервером и с другими участниками.
// Записи хранит сервер (функция tg-auth, запросы {board: …}, таблицы boards и board_strokes). Чтобы линия появлялась у всех
// сразу, браузеры ещё и пересылают её друг другу через Supabase Realtime (канал board:<код>). Не соединилось — раз в 2 с
// спрашиваем сервер, доска работает и так.
// Изменение — {i: код линии, k: блок столбца, d: линия {m, c, w, p} или null (стёрта), b: автор ('t' — учитель, 's…' — ученик)}.
// Окно учителя ({k, x0, y, x1, y1, z, h, c}, см. class.js) — тоже напрямую, а для тех, у кого прямой связи нет, ещё и на сервере:
// под кодом AT, в виде «линии» из чисел, потому что сервер хранит только линии. На доску она не попадает.
(function () {
  'use strict';
  const AT = 'teacherwindow';
  const packAt = a => ({ i: AT, k: a.k, d: { m: 'pen', c: '#ffffff', w: 0.01, p: [a.x0, a.y, a.z, a.x1, a.y1, a.c, a.h, 0, 0] } });
  const unpackAt = (k, d) => { const p = (d && d.p) || []; return { k, x0: p[0], y: p[1], z: p[2], x1: p[3], y1: p[4], c: p[5], h: p[6] }; };
  const HOST = 'jbvcqegszgggvlbyccwk.supabase.co';
  const API = `https://${HOST}/functions/v1/clever-responder`;
  const post = (body, keepalive) => fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: !!keepalive })
    .then(r => r.json().catch(() => ({})).then(res => (r.ok && res.ok ? res : { fail: r.status })), () => ({ fail: 0 }));

  // создать доску / закрыть её (удалить записи с сервера): ответ сервера или {fail: код}
  const create = (key, meta) => post({ board: 'new', key, meta });
  // из чего собрана доска (для ученика, до её открытия): {meta} или {fail}
  const peek = id => post({ board: id, by: 'speek00000', since: Number.MAX_SAFE_INTEGER });
  const close = (key, id) => post({ board: id, key, close: true });

  // o: {id, key — ключ учителя или null, by — код ученика, meta — у учителя: из чего собрана доска;
  //     onOps(изменения), onMeta(meta), onAt(окно учителя), getAt() — у учителя: его окно сейчас, onCur(код участника, {k, x, y} или null — курсор убран, имя), onPeers(сколько учеников),
  //     name() — у ученика: как он подписан ('' — не знаем), onHi(имя) — у учителя: ученик на связи, onAsk() — у ученика: учителю нужно имя, onState(есть ли связь), onGone()}
  function connect(o) {
    const me = o.key ? 't' : o.by, topic = 'realtime:board:' + o.id;
    let since = 0, first = true, meta = o.meta || null, rt = [], over = false;
    let pending = new Map();                      // код линии → ещё не записанное изменение
    let timer = 0, busy = false, fails = 0;
    let ws = null, joined = false, ref = 0, keyNo = 0, wsFails = 0, beat = 0, wsTimer = 0;
    let atSent = '', atTimer = 0, atSaved = '', saveTimer = 0, atHeard = false;   // atSent — отправлено напрямую, atSaved — записано на сервер
    let cur = null, curTimer = 0, curAt = 0, heard = 0;   // heard — когда последний раз был слышен кто-то ещё
    let quiet = false;                            // есть изменения, которые не удалось переслать напрямую
    const peers = new Map();

    // ---- сервер ----
    function plan(ms) { if (over) return; clearTimeout(timer); timer = setTimeout(sync, ms); }
    const idle = () => plan(fails ? Math.min(20000, 1000 * 2 ** fails) : joined ? 15000 : document.hidden ? 15000 : 2000);
    function batch() {   // не больше 200 линий и примерно 300 КБ за запрос
      const out = [];
      let size = 0;
      for (const op of pending.values()) {
        size += op.d ? op.d.p.length * 6 : 50;
        if (out.length && (out.length >= 200 || size > 300000)) break;
        out.push(op);
      }
      return out;
    }
    async function sync() {
      if (over || busy) return;
      busy = true;
      clearTimeout(timer);
      const ops = batch(), sentMeta = meta, at = o.key && !first ? o.getAt() : null, atNow = JSON.stringify(at);
      const win = at && atNow !== atSaved && /^(s:|t:|b:|free$)/.test(at.k) ? [packAt(at)] : [];
      const res = await post({ board: o.id, since, ops: [...ops, ...win].map(({ i, k, d }) => ({ i, k, d })), ...(o.key ? { key: o.key } : { by: o.by }), ...(sentMeta ? { meta: sentMeta } : {}) });
      busy = false;
      if (over) return;
      if (win.length && (res.fail === undefined || res.fail === 400)) atSaved = atNow;
      if (res.fail !== undefined) {
        if (res.fail === 404 || res.fail === 403) { stop(); o.onGone(); return; }
        // 400 — в пачке испорченная линия: она не должна держать остальные
        if (res.fail === 400 && ops.length) ops.forEach(op => { if (pending.get(op.i) === op) pending.delete(op.i); });
        fails++;
        o.onState(false);
        idle();
        return;
      }
      fails = 0;
      ops.forEach(op => { if (pending.get(op.i) === op) pending.delete(op.i); });
      if (meta === sentMeta) meta = null;
      since = res.seq;
      if (res.rt) rt = res.rt;
      if (!o.key) o.onMeta(res.meta);
      const seen = res.rows.find(r => r[0] === AT);
      const rows = res.rows.filter(r => r[0] !== AT && !pending.has(r[0])).map(([i, k, d, b]) => ({ i, k, d, b }));
      if (rows.length || first) o.onOps(rows, first);
      if (seen && !o.key && !(joined && atHeard)) o.onAt(unpackAt(seen[1], seen[2]));
      o.onState(true);
      if (first) { first = false; open(); }
      if (quiet && joined && !pending.size) { quiet = false; cast('poke', {}); }   // пусть возьмут их с сервера
      if (pending.size || meta) plan(300); else idle();
    }

    // ---- напрямую между браузерами ----
    const raw = (event, payload, t = topic) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify({ topic: t, event, payload, ref: String(++ref) })); };
    const cast = (event, payload) => { if (joined) raw('broadcast', { type: 'broadcast', event, payload: { ...payload, from: me } }); };
    function open() {
      if (over || !rt.length || !window.WebSocket) return;
      try { ws = new WebSocket(`wss://${HOST}/realtime/v1/websocket?apikey=${encodeURIComponent(rt[keyNo % rt.length])}&vsn=1.0.0`); } catch (e) { return; }
      const w = ws;
      w.onopen = () => raw('phx_join', { config: { broadcast: { ack: false, self: false }, presence: { key: '', enabled: false }, private: false } });
      w.onmessage = e => {
        let m;
        try { m = JSON.parse(e.data); } catch (x) { return; }
        if (!m || m.topic !== topic) return;
        if (m.event === 'phx_reply' && !joined) {
          if (!m.payload || m.payload.status !== 'ok') { w.close(); return; }
          joined = true;
          wsFails = 0;
          atSent = '';
          hello();
          sendAt();
          if (o.key) cast('meta', {});   // пока доска была закрыта, на неё могли добавить задачи
          sync();   // пока соединялись, кто-то мог написать
        } else if (m.event === 'broadcast' && m.payload) got(m.payload.event, m.payload.payload || {});
        else if (m.event === 'phx_error' || m.event === 'phx_close') w.close();
      };
      w.onclose = () => {
        if (ws !== w || over) return;
        ws = null;
        if (!joined) keyNo++;   // не пустили с этим ключом — в следующий раз попробуем другой
        joined = false;
        atHeard = false;
        wsFails++;
        clearTimeout(wsTimer);
        wsTimer = setTimeout(open, Math.min(60000, 1000 * 2 ** wsFails));
        idle();
      };
    }
    function got(event, p) {
      heard = Date.now();
      // кто-то вошёл, а у нас есть ещё не сохранённое: с сервера он это не получил и рассылку пропустил — позовём после сохранения
      if (event === 'hi' && (pending.size || busy)) { quiet = true; plan(300); }
      if (event === 'ops' && Array.isArray(p.ops)) {
        // одну линию изменили оба: прав учитель, поэтому ученик своё неотправленное изменение этой линии отменяет
        const ops = p.ops.filter(op => op && (!pending.has(op.i) || (!o.key && p.from === 't' && pending.delete(op.i))));
        if (ops.length) o.onOps(ops, false);
      } else if (event === 'poke') plan(200);
      else if (event === 'at' && !o.key && p.at) { atHeard = true; o.onAt(p.at); }
      else if (event === 'cur') o.onCur(String(p.from), p.cur || null, nameOf(p.n));
      else if (event === 'who' && !o.key && p.from === 't') o.onAsk();
      else if (event === 'meta' && !o.key) plan(100);
      else if (event === 'hi' && o.key) { peers.set(String(p.from), Date.now()); count(); o.onHi(nameOf(p.n)); atSent = ''; sendAt(); }
      else if (event === 'bye') { o.onCur(String(p.from), null); if (o.key) { peers.delete(String(p.from)); count(); } }
    }
    const nameOf = n => (typeof n === 'string' ? n.trim().slice(0, 30) : '');
    let shown = -1;
    function count() {
      for (const [k, t] of peers) if (Date.now() - t > 50000) peers.delete(k);
      if (peers.size !== shown) { shown = peers.size; o.onPeers(shown); }
    }
    const hello = () => { if (!o.key) cast('hi', { n: o.name() }); };
    beat = setInterval(() => { raw('heartbeat', {}, 'phoenix'); hello(); if (o.key) count(); }, 20000);
    function sendAt() {
      atTimer = 0;
      const at = o.key && joined ? o.getAt() : null, s = JSON.stringify(at);
      if (!at || s === atSent) return;
      atSent = s;
      cast('at', { at });
    }

    // ---- для доски ----
    function push(ops) {
      ops.forEach(op => { pending.delete(op.i); pending.set(op.i, op); });
      if (!joined) quiet = true;
      let part = [], size = 0;
      const flush = () => { if (part.length) cast('ops', { ops: part }); part = []; size = 0; };
      if (ops.length > 300) cast('poke', {});   // много сразу (доску только что открыли ученикам) — пусть возьмут с сервера
      else ops.forEach(op => {
        const n = op.d ? op.d.p.length * 7 + 200 : 100;
        if (size + n > 100000) flush();
        part.push(op); size += n;
      });
      flush();
      if (!busy) plan(joined ? 1200 : 300);
    }
    function setMeta(m) { meta = m; if (!busy) plan(200); setTimeout(() => cast('meta', {}), 1200); }
    // окно учителя сдвинулось или на нём что-то написали
    function setAt() {
      if (!atTimer) atTimer = setTimeout(sendAt, 250);
      if (!saveTimer) saveTimer = setTimeout(() => { saveTimer = 0; if (busy) setAt(); else if (JSON.stringify(o.getAt()) !== atSaved) sync(); }, joined ? 3000 : 1000);
    }
    // курсор: только напрямую и не чаще 5 раз в секунду (сообщения Realtime считаются), а если на доске никого — не шлём
    function setCur(c) {
      cur = c;
      if (curTimer || !joined || Date.now() - heard > 50000) return;
      curTimer = setTimeout(() => { curTimer = 0; curAt = Date.now(); cast('cur', { cur, ...(o.key ? {} : { n: o.name() }) }); }, Math.max(0, curAt + 200 - Date.now()));
    }
    // закрывают страницу: несохранённое отправляем одним запросом, который браузер доведёт до конца (не больше 60 КБ)
    function leave() {
      if (over) return;
      cast('bye', {});
      const ops = batch();
      if (!ops.length) return;
      const body = { board: o.id, since, ops: ops.map(({ i, k, d }) => ({ i, k, d })), ...(o.key ? { key: o.key } : { by: o.by }) };
      if (JSON.stringify(body).length < 60000) post(body, true);
    }
    function stop() {
      over = true;
      clearTimeout(timer); clearTimeout(wsTimer); clearTimeout(atTimer); clearTimeout(saveTimer); clearTimeout(curTimer); clearInterval(beat);
      if (ws) ws.close();
    }
    const wake = () => { if (!document.hidden && !busy) plan(0); };
    document.addEventListener('visibilitychange', wake);
    window.addEventListener('online', wake);
    window.addEventListener('pagehide', leave);
    sync();
    return {
      push, setMeta, setAt, setCur, hello,
      rename: () => { hello(); if (cur) setCur(cur); },   // имя сменилось: подписать и курсор, который сейчас стоит
      ask: () => cast('who', {}),
      stop() {
        leave();
        stop();
        document.removeEventListener('visibilitychange', wake);
        window.removeEventListener('online', wake);
        window.removeEventListener('pagehide', leave);
      },
    };
  }

  // запрос учителя без доски (ученики для привязки, итог задачи на занятии): ответ сервера или {fail: код}
  const req = body => post(body);
  window.boardLive = { create, close, peek, connect, req };
})();

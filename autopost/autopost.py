# -*- coding: utf-8 -*-
"""
Автопостинг задач банка в Telegram-канал (и группу ВК).

  python -I autopost/autopost.py due                   пора ли публиковать по расписанию (печатает due=true|false)
  python -I autopost/autopost.py post --dry-run        собрать пост в autopost/preview/, ничего не публиковать
  python -I autopost/autopost.py post                  опубликовать следующую задачу
  python -I autopost/autopost.py post --task <id>      опубликовать конкретную задачу
  python -I autopost/autopost.py post --scheduled      запуск по расписанию (отмечает, что сегодняшний пост вышел)

Настройки — autopost/config.toml, опубликованные задачи — autopost/state.json.
Токены берутся только из переменных окружения TG_BOT_TOKEN и VK_TOKEN (в GitHub — из Secrets)
и нигде не печатаются.
Только стандартная библиотека Python 3.11+; для картинок нужен LaTeX (см. render.py).
"""
import os, sys, json, random, argparse, tomllib, uuid, html, urllib.request, urllib.parse, urllib.error
from datetime import datetime, timedelta, timezone, time as dtime

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
sys.path.insert(0, HERE)
from build_bank import parse_md  # noqa: E402
from render import render_task, RenderError  # noqa: E402

CONFIG = os.path.join(HERE, 'config.toml')
STATE = os.path.join(HERE, 'state.json')
PREVIEW = os.path.join(HERE, 'preview')
DAYS = {'пн': 0, 'вт': 1, 'ср': 2, 'чт': 3, 'пт': 4, 'сб': 5, 'вс': 6}
MAX_TRIES = 5   # сколько задач подряд пробовать, если LaTeX не собирает картинку


class Fail(Exception):
    pass


# ---------- токены: только из окружения, в тексты ошибок не попадают ----------

def secrets():
    return [v for v in (os.environ.get('TG_BOT_TOKEN'), os.environ.get('VK_TOKEN')) if v]


def scrub(text):
    text = str(text)
    for s in secrets():
        text = text.replace(s, '***')
    return text


def log(*a):
    print(scrub(' '.join(str(x) for x in a)), file=sys.stderr, flush=True)


# ---------- конфиг и состояние ----------

def load_config():
    with open(CONFIG, 'rb') as f:
        return tomllib.load(f)


def load_state():
    if os.path.exists(STATE):
        with open(STATE, encoding='utf-8') as f:
            st = json.load(f)
    else:
        st = {}
    for mode in ('test', 'prod'):
        st.setdefault(mode, {})
        st[mode].setdefault('published', [])
        st[mode].setdefault('skipped', {})
        st[mode].setdefault('last_section', '')
        st[mode].setdefault('last_slot', '')
    return st


def save_state(st):
    with open(STATE, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(st, f, ensure_ascii=False, indent=1)
        f.write('\n')


def tz_of(cfg):
    name = cfg['schedule'].get('timezone', 'Europe/Moscow')
    try:
        from zoneinfo import ZoneInfo
        return ZoneInfo(name)
    except Exception:
        # на Windows без пакета tzdata часовых поясов нет; Москва — всегда UTC+3
        if name == 'Europe/Moscow':
            return timezone(timedelta(hours=3), 'MSK')
        raise Fail(f'неизвестный часовой пояс {name}: pip install tzdata')


def hm(s):
    h, m = s.strip().split(':')
    return dtime(int(h), int(m))


# ---------- расписание ----------

def slot_time(cfg, day):
    """Время сегодняшнего поста: начало окна или случайная (но постоянная на этот день) минута в окне."""
    sc = cfg['schedule']
    a, b = (hm(x) for x in sc['window'].split('-'))
    start = a.hour * 60 + a.minute
    length = max(1, b.hour * 60 + b.minute - start)
    off = random.Random(day.isoformat()).randrange(length) if sc.get('random_time', True) else 0
    t = start + off
    return dtime(t // 60, t % 60)


def is_due(cfg, st, now):
    sc = cfg['schedule']
    days = {DAYS[d.strip().lower()[:2]] for d in sc['days']}
    if now.weekday() not in days:
        return False, 'сегодня не день публикации'
    mode = cfg.get('mode', 'test')
    today = now.date().isoformat()
    if st[mode]['last_slot'] == today:
        return False, 'сегодняшний пост уже вышел'
    target = slot_time(cfg, now.date())
    if now.time() < target:
        return False, f'пост сегодня в {target:%H:%M}'
    latest = hm(sc.get('latest', '23:59'))
    if now.time() > latest:
        return False, f'окно публикации прошло ({latest:%H:%M}), пост пропущен'
    return True, f'время поста {target:%H:%M}'


# ---------- выбор задачи ----------

def load_bank():
    tasks = []
    for dirpath, _, files in os.walk(os.path.join(ROOT, 'bank')):
        if os.path.relpath(dirpath, ROOT).replace('\\', '/').startswith('bank/oge'):
            continue
        for fn in files:
            if fn.endswith('.md'):
                t = parse_md(os.path.join(dirpath, fn))
                if t.get('exam') in ('ЕГЭ', 'оба') and t.get('solution'):
                    tasks.append(t)
    tasks.sort(key=lambda t: t['id'])
    return tasks


def candidates(cfg, st, tasks):
    """Раздел следующего поста и задачи из него в порядке попыток."""
    mode = cfg.get('mode', 'test')
    s = st[mode]
    done = {p['id'] for p in s['published']} | set(s['skipped']) | set(cfg['post'].get('exclude', []))
    sections = cfg['post']['sections']
    avail = {sec: [t for t in tasks if t['section'] == sec and t['id'] not in done] for sec in sections}
    last = s['last_section']
    i = sections.index(last) + 1 if last in sections else 0
    order = sections[i:] + sections[:i]
    pick = [sec for sec in order if avail[sec] and sec != last]
    if not pick and avail.get(last):
        log(f'Задачи остались только в разделе «{last}», он идёт второй раз подряд.')
        pick = [last]
    if not pick:
        raise Fail('неопубликованных задач в выбранных разделах не осталось')
    sec = pick[0]
    # порядок внутри раздела случайный, но зависит только от состояния:
    # dry-run и следующая настоящая публикация выберут одну и ту же задачу
    ts = list(avail[sec])
    random.Random(f"{mode}:{len(s['published'])}:{sec}").shuffle(ts)
    return sec, ts


# ---------- текст поста ----------

def topic_names():
    try:
        with open(os.path.join(ROOT, 'out', 'topics.json'), encoding='utf-8') as f:
            return json.load(f)
    except OSError:
        return {}


def task_url(cfg, t):
    return cfg['post']['site_url'].rstrip('/') + '/#id=' + urllib.parse.quote(t['id'])


def topic_of(t):
    name = topic_names().get(str(t.get('topic', '')))
    if name:
        return name
    th = (t.get('theme') or '').strip()
    return th[:1] + th[1:].lower() if th else ''


def caption_tg(cfg, t):
    e = html.escape
    title = f"Задание {t['kim']} ЕГЭ по физике" if t.get('kim') else 'Задача ЕГЭ по физике'
    sub = ' · '.join(x for x in (t.get('section'), topic_of(t)) if x)
    return (f"<b>{e(title)}</b>\n{e(sub)}\n\n"
            f"Решите сами, а потом откройте решение: оно на второй картинке под спойлером.\n"
            f"<a href=\"{e(task_url(cfg, t), quote=True)}\">Решить на сайте с проверкой ответа</a>\n\n"
            f"{e(cfg['post']['hashtags'])}")


def caption_vk(cfg, t):
    title = f"Задание {t['kim']} ЕГЭ по физике" if t.get('kim') else 'Задача ЕГЭ по физике'
    sub = ' · '.join(x for x in (t.get('section'), topic_of(t)) if x)
    return (f"{title}\n{sub}\n\n"
            f"Решите сами и проверьте ответ на сайте, там же разбор решения:\n{task_url(cfg, t)}\n\n"
            f"{cfg['post']['hashtags']}")


# ---------- HTTP без сторонних библиотек ----------

def multipart(fields, files):
    """fields: {имя: строка}, files: {имя: путь}. → (тело, content-type)."""
    b = uuid.uuid4().hex
    out = []
    for k, v in fields.items():
        out.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode('utf-8'))
    for k, path in files.items():
        with open(path, 'rb') as f:
            data = f.read()
        out.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"; filename="{os.path.basename(path)}"\r\n'
                   f'Content-Type: image/png\r\n\r\n'.encode('utf-8') + data + b'\r\n')
    out.append(f'--{b}--\r\n'.encode('utf-8'))
    return b''.join(out), f'multipart/form-data; boundary={b}'


def http_json(url, body=None, ctype=None, what='запрос'):
    req = urllib.request.Request(url, data=body, method='POST' if body is not None else 'GET')
    if ctype:
        req.add_header('Content-Type', ctype)
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.loads(r.read().decode('utf-8'))
    except urllib.error.HTTPError as e:
        try:
            return json.loads(e.read().decode('utf-8'))
        except Exception:
            raise Fail(f'{what}: HTTP {e.code}')
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        # в тексте ошибки сети адреса нет, но на всякий случай чистим токены
        raise Fail(f'{what}: сеть недоступна ({scrub(getattr(e, "reason", e))})')


# ---------- Telegram ----------

def post_telegram(cfg, chat, t, imgs):
    token = os.environ.get('TG_BOT_TOKEN')
    if not token:
        raise Fail('нет TG_BOT_TOKEN (GitHub → Settings → Secrets and variables → Actions)')
    media = [
        {'type': 'photo', 'media': 'attach://condition', 'caption': caption_tg(cfg, t), 'parse_mode': 'HTML'},
        {'type': 'photo', 'media': 'attach://solution', 'has_spoiler': True},
    ]
    body, ctype = multipart({'chat_id': str(chat), 'media': json.dumps(media, ensure_ascii=False)},
                            {'condition': imgs['condition'], 'solution': imgs['solution']})
    r = http_json(f'https://api.telegram.org/bot{token}/sendMediaGroup', body, ctype, 'Telegram')
    if not r.get('ok'):
        raise Fail(f"Telegram: {r.get('error_code')} {r.get('description')}")
    return r['result'][0]['message_id']


# ---------- ВКонтакте ----------

VK_V = '5.199'


def vk(method, params):
    token = os.environ.get('VK_TOKEN')
    data = urllib.parse.urlencode({**params, 'access_token': token, 'v': VK_V}).encode('utf-8')
    r = http_json(f'https://api.vk.com/method/{method}', data, 'application/x-www-form-urlencoded', f'ВК {method}')
    if 'error' in r:
        err = r['error']
        raise Fail(f"ВК {method}: {err.get('error_code')} {err.get('error_msg')}")
    return r['response']


def post_vk(cfg, t, imgs):
    if not os.environ.get('VK_TOKEN'):
        raise Fail('нет VK_TOKEN (GitHub → Settings → Secrets and variables → Actions)')
    gid = int(cfg['vk']['group_id'])
    if not gid:
        raise Fail('в config.toml не указан vk.group_id')
    # ВК не умеет спойлеры: публикуем только условие, решение — по ссылке на сайт
    up = vk('photos.getWallUploadServer', {'group_id': gid})
    body, ctype = multipart({}, {'photo': imgs['condition']})
    u = http_json(up['upload_url'], body, ctype, 'ВК загрузка фото')
    if not u.get('photo') or u.get('photo') == '[]':
        raise Fail('ВК: фото не загрузилось')
    saved = vk('photos.saveWallPhoto', {'group_id': gid, 'photo': u['photo'], 'server': u['server'], 'hash': u['hash']})[0]
    r = vk('wall.post', {'owner_id': -gid, 'from_group': 1, 'message': caption_vk(cfg, t),
                         'attachments': f"photo{saved['owner_id']}_{saved['id']}"})
    return r['post_id']


# ---------- команды ----------

def cmd_due(cfg, now):
    st = load_state()
    ok, why = is_due(cfg, st, now)
    day = next(k for k, v in DAYS.items() if v == now.weekday())
    log(f'{day} {now:%d.%m %H:%M}: {why}')
    print(f"due={'true' if ok else 'false'}")
    return 0


def build(cfg, st, tasks, task_id):
    """Выбрать задачу и собрать картинки. → (задача, раздел, картинки, пропущенные {id: ошибка})."""
    os.makedirs(PREVIEW, exist_ok=True)
    label = ''   # адрес сайта на картинках не пишем (просьба автора)
    if task_id:
        t = next((x for x in tasks if x['id'] == task_id), None)
        if not t:
            raise Fail(f'задачи {task_id} нет в банке ЕГЭ (или у неё нет решения)')
        try:
            return t, t['section'], render_task(t, PREVIEW, label, cfg['post'].get('theme')), {}
        except RenderError as e:
            raise Fail(f'{t["id"]}: картинка не собралась: {e}')
    sec, ts = candidates(cfg, st, tasks)
    skipped = {}
    for t in ts[:MAX_TRIES]:
        try:
            return t, sec, render_task(t, PREVIEW, label, cfg['post'].get('theme')), skipped
        except RenderError as e:
            log(f'{t["id"]}: картинка не собралась, беру другую задачу. {e}')
            skipped[t['id']] = str(e)[:300]
    raise Fail(f'в разделе «{sec}» {MAX_TRIES} задач подряд не собрались: смотрите .tex в autopost/preview/')


def cmd_post(cfg, args, now):
    st = load_state()
    mode = cfg.get('mode', 'test')
    if mode not in ('test', 'prod'):
        raise Fail('mode в config.toml: test или prod')
    s = st[mode]
    chat = cfg['telegram']['test_channel' if mode == 'test' else 'channel']
    if not args.dry_run and not chat:
        raise Fail(f"в config.toml не указан telegram.{'test_channel' if mode == 'test' else 'channel'}")

    tasks = load_bank()
    t, sec, imgs, skipped = build(cfg, st, tasks, args.task)
    url = task_url(cfg, t)
    log(f"Задача {t['id']}: задание {t.get('kim')}, {sec}, {topic_of(t)}\n  {url}")

    if args.dry_run:
        with open(os.path.join(PREVIEW, f"{t['id']}_caption.txt"), 'w', encoding='utf-8') as f:
            f.write('--- Telegram (HTML) ---\n' + caption_tg(cfg, t) + '\n\n--- ВКонтакте ---\n' + caption_vk(cfg, t) + '\n')
        log(f'Dry-run: картинки и подпись в {os.path.relpath(PREVIEW, ROOT)}/, ничего не опубликовано, state.json не менялся.')
        return 0

    if any(p['id'] == t['id'] for p in s['published']):
        log(f"Задача {t['id']} уже публиковалась в режиме {mode}, публикую ещё раз по --task.")
    s['skipped'].update(skipped)
    msg_id = post_telegram(cfg, chat, t, imgs)
    entry = {'id': t['id'], 'section': sec, 'kim': t.get('kim'),
             'date': now.strftime('%Y-%m-%d %H:%M'), 'tg_message_id': msg_id}
    s['published'].append(entry)
    s['last_section'] = sec
    if args.scheduled:
        s['last_slot'] = now.date().isoformat()
    save_state(st)   # Telegram уже опубликован: сохраняем сразу, даже если ВК упадёт
    log(f'Telegram: опубликовано в {chat} (сообщение {msg_id}).')

    if cfg.get('vk', {}).get('enabled'):
        try:
            entry['vk_post_id'] = post_vk(cfg, t, imgs)
            save_state(st)
            log(f"ВК: опубликовано (пост {entry['vk_post_id']}).")
        except Fail as e:
            log(f'ВК не опубликован: {e}')
            return 1
    return 0


def main():
    ap = argparse.ArgumentParser(description='Автопостинг задач ЕГЭ')
    ap.add_argument('command', choices=('due', 'post'))
    ap.add_argument('--dry-run', action='store_true', help='собрать пост в autopost/preview/, не публиковать')
    ap.add_argument('--task', help='id задачи вместо автоматического выбора')
    ap.add_argument('--scheduled', action='store_true', help='запуск по расписанию')
    ap.add_argument('--now', help='подменить текущее время для проверки расписания, «2026-12-15 16:20»')
    args = ap.parse_args()
    try:
        cfg = load_config()
        tz = tz_of(cfg)
        now = datetime.strptime(args.now, '%Y-%m-%d %H:%M').replace(tzinfo=tz) if args.now else datetime.now(tz)
        if args.command == 'due':
            return cmd_due(cfg, now)
        return cmd_post(cfg, args, now)
    except Fail as e:
        log(f'Ошибка: {e}')
        return 1
    except Exception as e:
        # без трейсбека: в нём могли бы оказаться адреса запросов
        log(f'Ошибка: {type(e).__name__}: {e}')
        return 1


if __name__ == '__main__':
    sys.exit(main())

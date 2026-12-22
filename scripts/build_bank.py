# -*- coding: utf-8 -*-
"""
Сборка банка: папка bank/**/*.md → один bank.json для приложения.
Задачи ОГЭ лежат в bank/oge/ (exam: ОГЭ, темы — topics_oge.csv).
Картинки берутся из assets/ (их делает scripts/tikz_to_svg.py).
Запуск: python -I scripts/build_bank.py [--bank bank] [--assets assets] [--out out/bank.json]
"""
import re, os, sys, json, glob, argparse, hashlib
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

INT_FIELDS = ('kim', 'variant')
BOOL_FIELDS = ('has_image', 'author_task')
REQUIRED = ('id', 'exam', 'kim', 'section', 'topic', 'level', 'type', 'answer')



# поля задачи, которые сайт получает не сразу (out/sol/…) или не получает вовсе
SOL_FIELDS = ('solution', 'hint', 'solution_images')
DROP_FIELDS = ('tikz', 'sol_tikz', 'file')


def versioned(assets_dir, path, rel=None):
    # rel: путь файла относительно assets_dir; по умолчанию только имя файла
    with open(os.path.join(assets_dir, rel or os.path.basename(path)), 'rb') as fh:
        return f"{path}?v={hashlib.sha1(fh.read()).hexdigest()[:8]}"

def parse_scalar(v):
    v = v.strip()
    if len(v) >= 2 and v[0] == v[-1] == '"':
        return v[1:-1].replace('\\"', '"')
    if v.startswith('[') and v.endswith(']'):
        return [x.strip() for x in v[1:-1].split(',') if x.strip()]
    return v


def parse_md(path):
    """Шапка YAML (плоская, как пишет parse_bank.py) + разделы «## ...»."""
    raw = open(path, encoding='utf-8').read().replace('\r\n', '\n')
    m = re.match(r'---\n(.*?)\n---\n(.*)', raw, re.S)
    if not m:
        raise ValueError('нет YAML-шапки')
    meta = {}
    for line in m.group(1).split('\n'):
        if not line.strip() or line.lstrip().startswith('#'):
            continue
        k, _, v = line.partition(':')
        v = re.sub(r'\s+#.*$', '', v) if not v.strip().startswith('"') else v
        meta[k.strip()] = parse_scalar(v)
    for k in INT_FIELDS:
        meta[k] = int(meta[k]) if str(meta.get(k, '')).isdigit() else None
    for k in BOOL_FIELDS:
        meta[k] = str(meta.get(k, '')).lower() == 'true'

    sections, cur = {}, None
    for line in m.group(2).split('\n'):
        h = re.match(r'##\s+(.+?)\s*$', line)
        if h:
            cur = h.group(1); sections[cur] = []
        elif cur:
            sections[cur].append(line)
    sections = {k: '\n'.join(v).strip() for k, v in sections.items()}

    tikz_sec = next((v for k, v in sections.items() if k.startswith('Рисунок')), '')
    meta['tikz'] = re.findall(r'```latex\n(.*?)\n```', tikz_sec, re.S)
    meta['condition'] = sections.get('Условие', '')
    sol = sections.get('Решение', '')
    # чертежи внутри решения (рисунок с указанием сил и т. п.): блок ```latex → метка [[рис N]]
    meta['sol_tikz'] = re.findall(r'```latex\n(.*?)\n```', sol, re.S)
    n = iter(range(1, len(meta['sol_tikz']) + 1))
    sol = re.sub(r'```latex\n.*?\n```', lambda _: f'[[рис {next(n)}]]', sol, flags=re.S)
    meta['solution'] = None if sol in ('', 'TODO') else sol
    # подсказка: одна идея, с чего начать (без решения)
    meta['hint'] = sections.get('Подсказка') or None
    meta['unit'] = meta.get('unit', '')
    meta['check'] = check_mode(meta)
    return meta


CHOICE_RE = re.compile(r'соответстви|выбер|цифры в ответе могут повторяться|характер изменения|как измен|как меня', re.I)


def check_mode(t):
    """Как сайт проверяет ответ ученика: number — число, seq — цифры по порядку,
    set — цифры в любом порядке («выберите верные утверждения», КИМ 20), pm — значение и погрешность
    (КИМ 19, ответ «4,4 ± 0,2»), word — слово («вправо», «к наблюдателю»), none — только показать ответ."""
    a = str(t.get('answer', '')).strip()
    if re.fullmatch(r'\d+(?:[.,]\d+)?\s*±\s*\d+(?:[.,]\d+)?', a):
        return 'pm'
    if t.get('exam', 'ЕГЭ') != 'ОГЭ' and str(t.get('kim')) == '20' and re.fullmatch(r'\d+', a):
        return 'set'
    if t.get('type') == 'соответствие/выбор' and re.fullmatch(r'\d+', a):
        cond = t.get('condition', '')
        if re.search(r'выбер|все выбранные цифры|запишите номера', cond, re.I) and not re.search(r'соответстви', cond, re.I):
            return 'set'
        return 'seq'
    if re.fullmatch(r'[-−]?\d+(?:[.,]\d+)?(?:·10[⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?', a):
        return 'number'
    if str(t.get('kim')).isdigit() and int(t['kim']) <= 20 and re.fullmatch(r'[а-яё]+(?: [а-яё]+)*', a):
        return 'word'
    return 'none'


def stamp_index():
    """Ставит в index.html, print.html, exam.html и report.html ?v=<хеш файла> у скриптов и стилей из web/,
    чтобы Телеграм и браузеры брали новую версию сразу после заливки."""
    def sub(m):
        return f'{m.group(1)}="{versioned(ROOT, m.group(2), m.group(2))}"'
    for name in ('index.html', 'print.html', 'exam.html', 'report.html'):
        path = os.path.join(ROOT, name)
        html = open(path, encoding='utf-8').read()
        new = re.sub(r'(src|href)="(web/[^"?]+\.(?:js|css))(?:\?v=[0-9a-f]+)?"', sub, html)
        if new != html:
            open(path, 'w', encoding='utf-8', newline='\n').write(new)


def attach_images(t, rel, assets, problems):
    # фото и сканы, которые не перерисованы в TikZ: assets/<id>_photo<N>.png или .jpg, идут перед чертежами
    imgs = ['assets/' + os.path.basename(p) for p in sorted(
        glob.glob(os.path.join(assets, f"{t['id']}_photo*.png")) + glob.glob(os.path.join(assets, f"{t['id']}_photo*.jpg")))]
    for i in range(1, len(t['tikz']) + 1):
        name = f"{t['id']}_{i}.svg"
        if os.path.exists(os.path.join(assets, name)):
            imgs.append('assets/' + name)
        else:
            problems.append((rel, f'нет SVG {name} (запустить tikz_to_svg.py)'))
    # ?v=<хеш файла>: браузер и Telegram не показывают старую картинку после правки рисунка
    t['images'] = [versioned(assets, p) for p in imgs]
    t['solution_images'] = []
    for i in range(1, len(t['sol_tikz']) + 1):
        name = f"{t['id']}_s{i}.svg"
        if os.path.exists(os.path.join(assets, name)):
            t['solution_images'].append(versioned(assets, 'assets/' + name))
        else:
            problems.append((rel, f'нет SVG {name} (запустить tikz_to_svg.py)'))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--bank', default=os.path.join(ROOT, 'bank'))
    ap.add_argument('--assets', default=os.path.join(ROOT, 'assets'))
    ap.add_argument('--out', default=os.path.join(ROOT, 'out', 'bank.json'))
    ap.add_argument('--strict', action='store_true', help='код выхода 1, если есть проблемы')
    a = ap.parse_args()

    files = sorted(glob.glob(os.path.join(a.bank, '**', '*.md'), recursive=True))
    tasks, problems, ids = [], [], Counter()
    for f in files:
        rel = os.path.relpath(f, a.bank).replace(os.sep, '/')
        try:
            t = parse_md(f)
        except Exception as e:
            problems.append((rel, f'не разобран: {e}')); continue
        t['file'] = rel
        ids[t.get('id')] += 1
        for k in REQUIRED:
            if t.get(k) in (None, '', 'TODO'):
                problems.append((rel, f'пусто поле {k}'))
        attach_images(t, rel, a.assets, problems)
        tasks.append(t)
    for i, n in ids.items():
        if n > 1:
            problems.append((str(i), f'id повторяется {n} раз'))

    # постоянные пробные варианты (exams/variants.json, scripts/make_variants.py): задачи должны быть в банке и стоять на своём номере
    for vname in ('variants.json', 'variants_oge.json'):
        vpath = os.path.join(ROOT, 'exams', vname)
        if not os.path.exists(vpath):
            continue
        kims = {t['id']: t.get('kim') for t in tasks}
        for v in json.load(open(vpath, encoding='utf-8')):
            for i, tid in enumerate(v['ids']):
                if tid not in kims:
                    problems.append(('exams/' + vname, f"вариант {v['n']}: задачи {tid} нет в банке, заменить другой задачей №{i + 1}"))
                elif str(kims[tid]) != str(i + 1):
                    problems.append(('exams/' + vname, f"вариант {v['n']}: {tid} теперь КИМ {kims[tid]}, а стоит на №{i + 1}"))

    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    out_dir = os.path.dirname(a.out)
    # Сайт при открытии грузит только bank.json: условия, ответы, чертежи условий.
    # Решения и подсказки — отдельными файлами out/sol/<экзамен>_<тема>.json, их сайт берёт при первом
    # нажатии «Подсказка»/«Показать ответ» (поле sol у задачи — адрес этого файла с ?v=хеш).
    # Исходники TikZ сайту не нужны (чертежи уже в assets/*.svg) и в bank.json не идут.
    sol_dir = os.path.join(out_dir, 'sol')
    os.makedirs(sol_dir, exist_ok=True)
    for old in glob.glob(os.path.join(sol_dir, '*.json')):
        os.remove(old)
    shards = {}
    for t in tasks:
        part = {k: t[k] for k in SOL_FIELDS if t.get(k)}
        if part:
            ex = {'ЕГЭ': 'ege', 'ОГЭ': 'oge'}.get(t.get('exam'), 'both')
            key = ex + '_' + (re.sub(r'[^0-9.]', '', str(t.get('topic') or '')) or 'x')
            shards.setdefault(key, {})[t['id']] = part
    sol_url = {}
    for key, part in shards.items():
        path = os.path.join(sol_dir, key + '.json')
        with open(path, 'w', encoding='utf-8', newline='\n') as f:
            json.dump(part, f, ensure_ascii=False, separators=(',', ':'))
        for i in part:
            sol_url[i] = versioned(sol_dir, 'out/sol/' + key + '.json', key + '.json')
    lean = []
    for t in tasks:
        x = {k: v for k, v in t.items() if k not in DROP_FIELDS and k not in SOL_FIELDS}
        if t['id'] in sol_url:
            x['sol'] = sol_url[t['id']]
            x['has_hint'] = bool(t.get('hint'))
            x['has_sol'] = bool(t.get('solution'))
        lean.append(x)
    with open(a.out, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(lean, f, ensure_ascii=False, separators=(',', ':'))

    # справочник кодов тем для фильтра на странице банка
    import csv
    with open(os.path.join(ROOT, 'topics.csv'), encoding='utf-8-sig', newline='') as f:
        topics = {r['topic']: r['title'] for r in csv.DictReader(f)}
    with open(os.path.join(os.path.dirname(a.out), 'topics.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump(topics, f, ensure_ascii=False, indent=1)
    # темы курса ОГЭ (topics_oge.csv, коды из архива курса ОГЭ): коды пересекаются с ЕГЭ, поэтому отдельный файл
    with open(os.path.join(ROOT, 'topics_oge.csv'), encoding='utf-8-sig', newline='') as f:
        topics_oge = {r['topic']: r['title'] for r in csv.DictReader(f)}
    with open(os.path.join(os.path.dirname(a.out), 'topics_oge.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump(topics_oge, f, ensure_ascii=False, indent=1)
    for t in tasks:
        known = topics_oge if t.get('exam') == 'ОГЭ' else topics
        if t.get('topic') not in (None, '', 'TODO') and t['topic'] not in known:
            problems.append((t['file'], f"тема {t['topic']} не найдена в {'topics_oge.csv' if t.get('exam') == 'ОГЭ' else 'topics.csv'}"))

    # уроки по темам (lessons/<тема>.md, scripts/import_lesson.py): конспект, видео, задачи ДЗ из банка
    lessons = []
    les_dir = os.path.join(out_dir, 'lessons')
    os.makedirs(les_dir, exist_ok=True)
    for old in glob.glob(os.path.join(les_dir, '*.json')):
        os.remove(old)
    by_id = {t['id'] for t in tasks}
    own = {}
    for f in sorted(glob.glob(os.path.join(ROOT, 'lessons', 'tasks', '*.md'))):
        rel = os.path.relpath(f, ROOT)
        t = parse_md(f)
        t['file'] = rel
        if t['id'] in by_id or t['id'] in own:
            problems.append((rel, f"id {t['id']} уже занят"))
        attach_images(t, rel, a.assets, problems)
        own[t['id']] = t
    # уроки ЕГЭ — lessons/<тема>.md, уроки ОГЭ — lessons/oge/<тема>.md (коды тем пересекаются,
    # поэтому у урока ОГЭ id «oge-<тема>»: по нему адрес #lesson=…, файл конспекта и чертежи)
    les_files = [(f, 'ЕГЭ') for f in sorted(glob.glob(os.path.join(ROOT, 'lessons', '*.md')))] + \
                [(f, 'ОГЭ') for f in sorted(glob.glob(os.path.join(ROOT, 'lessons', 'oge', '*.md')))]
    for f, exam in les_files:
        rel = os.path.relpath(f, ROOT)
        L = parse_md(f)
        lid = L['topic'] if exam == 'ЕГЭ' else 'oge-' + L['topic']
        code = lid.replace('.', '_')
        raw = open(f, encoding='utf-8').read()
        m = re.search(r'## Конспект\n(.*?)(?=\n## |\Z)', raw, re.S)

        def img(m, rel=rel, code=code):
            # [[рис N]] — чертёж TikZ из этого файла, [[файл имя]] — картинка из assets/lessons/
            name = f'lesson_{code}_{m.group(1)}.svg' if m.group(1) else 'lessons/' + m.group(2)
            if not os.path.exists(os.path.join(a.assets, name)):
                problems.append((rel, f'нет картинки {name}'))
                return ''
            return f'[[img {versioned(a.assets, "assets/" + name, name)}]]'
        text = re.sub(r'\[\[рис (\d+)\]\]|\[\[файл ([^\]]+)\]\]', img, m.group(1).strip() if m else '')
        hw = [i for i in (L.get('hw') or []) if i in by_id or i in own]
        for i in set(L.get('hw') or []) - by_id - set(own):
            problems.append((rel, f'задачи ДЗ {i} нет ни в банке, ни в lessons/tasks'))
        # задачи для режима занятия (учитель у доски): из банка, не из ДЗ
        cls = [i for i in (L.get('class') or []) if i in by_id or i in own]
        for i in set(L.get('class') or []) - by_id - set(own):
            problems.append((rel, f'задачи занятия {i} нет ни в банке, ни в lessons/tasks'))
        for i in set(cls) & set(hw):
            problems.append((rel, f'задача {i} и в занятии, и в ДЗ'))
        # конспект — отдельным файлом out/lessons/<тема>.json (грузится, когда урок открыли);
        # в списке уроков out/lessons.json только адрес этого файла с ?v=хеш
        with open(os.path.join(les_dir, lid + '.json'), 'w', encoding='utf-8', newline='\n') as fc:
            json.dump({'conspect': text}, fc, ensure_ascii=False, separators=(',', ':'))
        # ДЗ дополнили: hw_old — состав до дополнения, hw_since — дата. Кто решил старое ДЗ до этой даты,
        # тому ДЗ считается по старому составу, если так у него больше звёзд (taskRender.lessonHwIds)
        extra = {}
        if L.get('hw_old') and L.get('hw_since'):
            extra = {'hw_old': [i for i in L['hw_old'] if i in hw], 'hw_since': str(L['hw_since'])}
        lessons.append({'id': lid, 'exam': exam, 'topic': L['topic'], 'title': L.get('title', ''), 'keywords': L.get('keywords', ''),
                        'video': L.get('video') or [], 'hw': hw, **extra, 'label': L.get('label') or 'Конспект',
                        'conspect_url': versioned(les_dir, 'out/lessons/' + lid + '.json', lid + '.json'),
                        # свои задачи урока (темы, где в банке мало задач): только в уроке, в банк не попадают
                        **({'class': cls} if cls else {}),
                        'tasks': [{k: v for k, v in own[i].items() if k not in DROP_FIELDS} for i in hw + cls if i in own]})
    with open(os.path.join(out_dir, 'lessons.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump(lessons, f, ensure_ascii=False, separators=(',', ':'))

    stamp_index()
    print(f"ЗАДАЧ В БАНКЕ: {len(tasks)}  →  {os.path.relpath(a.out, ROOT)}")
    print(f"с topic: {sum(1 for t in tasks if t.get('topic') not in (None, '', 'TODO'))}, "
          f"с решением: {sum(1 for t in tasks if t['solution'])}, "
          f"с рисунком: {sum(1 for t in tasks if t['tikz'])}")
    for key in ('section', 'topic', 'kim'):
        c = Counter(str(t.get(key)) for t in tasks)
        print(f"-- {key}: " + ', '.join(f'{k}: {v}' for k, v in sorted(c.items())))
    if problems:
        print(f"\nПРОБЛЕМЫ ({len(problems)}):")
        for rel, why in problems:
            print(f"   {rel} | {why}")
    return 1 if problems and a.strict else 0


if __name__ == '__main__':
    sys.exit(main())

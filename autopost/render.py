# -*- coding: utf-8 -*-
"""
Рендер задачи банка в PNG через LaTeX: условие и решение — две отдельные картинки.

Текст задачи в bank/*.md уже написан на LaTeX (формулы в долларах, tabular, \\textbf),
поэтому он вставляется в документ почти как есть. Метки [[рис N]] заменяются
исходником TikZ из той же задачи (или фото assets/<id>_photoN.*), как на сайте:
сначала фото, потом чертежи TikZ.

Нужно: lualatex (TeX Live: latex-extra, pictures, lang-cyrillic, luatex), шрифты PT Sans/PT Serif
(пакет fonts-paratype) и pdftoppm (poppler-utils). Oswald и Fira Math лежат в autopost/fonts/.
"""
import os, re, shutil, subprocess, tempfile, glob

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

# Ширина текста картинки. Узкая колонка крупного текста лучше читается в Telegram на телефоне.
TEXT_WIDTH = '10.5cm'
PNG_WIDTH = 1280
# на сколько строка может вылезти за рамку, прежде чем задача считается несобранной
OVERFULL_PT = 4

FONTS = os.path.join(HERE, 'fonts').replace('\\', '/') + '/'

# LuaLaTeX: шрифты бренда (PT Sans / PT Serif для текста, Oswald для заголовков);
# формулы — Fira Math (без засечек, к PT Sans) или Latin Modern Math (к PT Serif).
EXTRA_PREAMBLE = r"""
\usepackage{fontspec}
\usepackage{unicode-math}
\setmainfont{%(textfont)s}
%(mathfont)s
\newfontfamily\heading{Oswald}[Path=%(fonts)s, UprightFont=Oswald-Medium.ttf, BoldFont=Oswald-SemiBold.ttf]
\usepackage{graphicx}
\usepackage[export]{adjustbox}
\usepackage{newunicodechar}
\usepackage{ragged2e}
\usepackage{multirow}
\usepackage[most]{tcolorbox}
\definecolor{ink}{HTML}{1B1F3B}
\definecolor{inkSoft}{HTML}{5B6078}
\definecolor{paper}{HTML}{F6F7FB}
\definecolor{grid}{HTML}{D6E4FF}
\definecolor{ansBack}{HTML}{FFF1EB}
\setlength{\parindent}{0pt}
\setlength{\parskip}{0.5em}
\linespread{1.12}
\pagestyle{empty}
\color{ink}
% как на сайте: дроби всегда крупные
\let\autopostfrac\frac
\renewcommand{\frac}[2]{{\displaystyle\autopostfrac{#1}{#2}}}
% служебные команды печатной версии сборника: на картинке не нужны
\providecommand{\answer}[1]{}
\providecommand{\kim}[1]{}
\providecommand{\kimavt}[1]{}
\newenvironment{stylebasic}{}{}
\newenvironment{solutionbox}{\setbox0\vbox\bgroup}{\egroup}
% символы вне формул, которых нет в PT Sans/PT Serif
\newunicodechar{√}{\ensuremath{\surd}}
\newunicodechar{⁰}{\ensuremath{^{0}}}
\newunicodechar{⁴}{\ensuremath{^{4}}}
\newunicodechar{⁵}{\ensuremath{^{5}}}
\newunicodechar{⁶}{\ensuremath{^{6}}}
\newunicodechar{⁷}{\ensuremath{^{7}}}
\newunicodechar{⁸}{\ensuremath{^{8}}}
\newunicodechar{⁹}{\ensuremath{^{9}}}
\newunicodechar{⁻}{\ensuremath{^{-}}}
\newunicodechar{₀}{\ensuremath{_{0}}}
\newunicodechar{₁}{\ensuremath{_{1}}}
\newunicodechar{₂}{\ensuremath{_{2}}}
\newunicodechar{₃}{\ensuremath{_{3}}}
\newunicodechar{φ}{\ensuremath{\varphi}}
"""

# Оформление. %(...)s заполняет render_task.
THEMES = {
    # фирменная карточка: тёмная шапка, белая карточка на светлом фоне
    'card': dict(textfont='PT Sans', mathfont=r'\setmathfont{FiraMath-Regular.otf}[Path=' + FONTS + ']', doc=r"""
\pagecolor{paper}
\begin{tcolorbox}[enhanced, colback=white, colframe=white, arc=14pt, boxrule=0pt,
  left=20pt, right=20pt, top=16pt, bottom=18pt, toptitle=10pt, bottomtitle=10pt,
  colbacktitle=%(accent)s, coltitle=white, fonttitle=\heading\LARGE,
  title={%(title)s\hfill{\normalsize\heading %(tag)s}},
  drop fuzzy shadow=black!25]
\RaggedRight
%(body)s
\end{tcolorbox}
\vspace{6pt}
\hspace*{6pt}{\heading\large\color{ink}САНЯ ДАЙ СОТКУ}\hfill{\footnotesize\color{inkSoft}%(site)s}\hspace*{6pt}
"""),
    # минимализм: белый фон, синяя полоса слева, текст с засечками
    'minimal': dict(textfont='PT Serif', mathfont=r'\setmathfont{Latin Modern Math}', doc=r"""
\begin{tcolorbox}[enhanced, colback=white, frame hidden, borderline west={5pt}{0pt}{%(accent)s},
  sharp corners, left=18pt, right=4pt, top=2pt, bottom=2pt]
{\heading\normalsize\color{brandAccent}ЕГЭ ПО ФИЗИКЕ · %(tag)s\par}\vspace{2pt}
{\heading\huge\color{ink}%(title)s\par}\vspace{6pt}
\RaggedRight
%(body)s
\end{tcolorbox}
\vspace{4pt}
\hspace*{23pt}{\small\color{inkSoft}%(site)s}
"""),
    # тетрадь в клетку
    'notebook': dict(textfont='PT Sans', mathfont=r'\setmathfont{FiraMath-Regular.otf}[Path=' + FONTS + ']', doc=r"""
\begin{tcolorbox}[enhanced, colback=white, colframe=grid, boxrule=0.6pt, arc=4pt,
  left=30pt, right=16pt, top=14pt, bottom=16pt,
  underlay={\begin{tcbclipinterior}
    \draw[grid, line width=0.4pt, step=5mm] (interior.south west) grid (interior.north east);
    \draw[brandAccent!70, line width=0.8pt] ([xshift=20pt]interior.south west) -- ([xshift=20pt]interior.north west);
  \end{tcbclipinterior}}]
{\heading\huge\color{%(accent)s}%(title)s}\hfill{\heading\color{inkSoft}%(tag)s}\par\vspace{8pt}
\RaggedRight
%(body)s
\end{tcolorbox}
\vspace{4pt}
\hspace*{6pt}{\heading\large\color{%(accent)s}САНЯ ДАЙ СОТКУ}\hfill{\footnotesize\color{inkSoft}%(site)s}\hspace*{6pt}
"""),
}
DEFAULT_THEME = 'card'

DOC = r"""\documentclass[12pt,varwidth=%(width)s,border=14pt]{standalone}
%(preamble)s
%(extra)s
\begin{document}
%(content)s
\end{document}
"""

FIG_RE = re.compile(r'\[\[рис (\d+)\]\]')
ITEM_RE = r'(?:\d+|[А-ЯA-Z])\)\s'
MATH_RE = re.compile(r'\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|(?<!\\)\$(?:\\\$|[^$])+?\$')
DISPLAY_RE = re.compile(r'\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]')
CYR_RE = re.compile(r'[А-Яа-яЁё]+(?:[ \t]+[А-Яа-яЁё]+)*')


def tex_escape(s):
    """Обычный текст (не LaTeX) → безопасно для LaTeX."""
    rep = {'\\': r'\textbackslash{}', '{': r'\{', '}': r'\}', '$': r'\$', '&': r'\&',
           '#': r'\#', '_': r'\_', '%': r'\%', '~': r'\textasciitilde{}', '^': r'\textasciicircum{}'}
    return ''.join(rep.get(c, c) for c in s)


def photos_of(task_id):
    """Фото к задаче в том же порядке, что на сайте (build_bank.attach_images)."""
    a = os.path.join(ROOT, 'assets')
    return sorted(glob.glob(os.path.join(a, f'{task_id}_photo*.png')) + glob.glob(os.path.join(a, f'{task_id}_photo*.jpg')))


def tikz_fig(src):
    # несколько tikzpicture в одном блоке (графики А и Б) — в одну строку, как в tikz_to_svg.py
    src = re.sub(r'\n\s*\n', '\n', src.strip())
    src = re.sub(r'\\end\{tikzpicture\}\s*(?=\\begin\{tikzpicture\})', r'\\end{tikzpicture}\\hspace{2em}', src)
    return src


def figure(fig, in_table):
    kind, val = fig
    if kind == 'photo':
        inner = r'\includegraphics[width=0.8\linewidth,max height=9cm,keepaspectratio]{%s}' % val.replace('\\', '/')
    else:
        inner = r'\adjustbox{max width=\linewidth}{%s}' % ('\n' + tikz_fig(val) + '\n')
    if in_table:
        return r'\adjustbox{valign=c,max width=6cm}{%s}' % inner
    return '\n\n\\begin{center}\n%s\n\\end{center}\n\n' % inner


def table_spans(s):
    """Позиции внутри окружений tabular (с учётом вложенности)."""
    spans, stack = [], []
    for m in re.finditer(r'\\(begin|end)\{tabular\}', s):
        if m.group(1) == 'begin':
            stack.append(m.start())
        elif stack:
            b = stack.pop()
            if not stack:
                spans.append((b, m.end()))
    return spans


def fix_tables(s):
    """
    Клетки таблиц: строки «1) …», «А) …» в одной клетке на сайте идут столбиком.
    В LaTeX клетка l/c — одна строка, поэтому такие клетки становятся вложенной таблицей.
    Таблицу целиком ужимаем по ширине, если не влезает.
    """
    def cell(c, para):
        # para: столбец p{…} — там текст и так переносится, строки разделяем \\newline
        if re.search(r'\S\s*\n\s*' + ITEM_RE, c.strip()):
            lines = [x.strip() for x in re.split(r'\s*\n\s*(?=' + ITEM_RE + ')', c.strip())]
            lines = [re.sub(r'\s*\n\s*', ' ', x) for x in lines]
            if para:
                return ' ' + r' \newline '.join(lines) + ' '
            return r'\begin{tabular}[c]{@{}l@{}}' + r' \\ '.join(lines) + r'\end{tabular}'
        return c

    def body(m):
        spec, rows = m.group(1), m.group(2)
        para = bool(re.search(r'[pmbX]\{', spec))
        parts = re.split(r'(\\\\(?:\[[^\]]*\])?)', rows)
        out = []
        for p in parts:
            if p.startswith('\\\\'):
                out.append(p)
            else:
                out.append('&'.join(cell(c, para) for c in re.split(r'(?<!\\)&', p)))
        return r'\begin{tabular}{%s}%s\end{tabular}' % (spec, ''.join(out))

    # только самые внутренние таблицы исходника (вложенных там почти нет)
    s = re.sub(r'\\begin\{tabular\}\s*\{((?:[^{}]|\{[^{}]*\})*)\}((?:(?!\\begin\{tabular\})[\s\S])*?)\\end\{tabular\}',
               body, s)
    # внешние таблицы — в adjustbox, чтобы широкая таблица не вылезала за картинку
    out, last = [], 0
    for b, e in table_spans(s):
        out.append(s[last:b])
        out.append(r'\adjustbox{max width=\linewidth}{' + s[b:e] + '}')
        last = e
    out.append(s[last:])
    return ''.join(out)


def to_latex(text, figs):
    """Текст условия или решения → тело документа. figs: список рисунков для меток [[рис N]]."""
    used = set()
    s = text.replace('\r\n', '\n')
    # кириллица в формулах ($а$, $R_пар$): KaTeX её терпит, а шрифт формул LaTeX — нет
    s = MATH_RE.sub(lambda m: CYR_RE.sub(lambda c: r'\text{%s}' % c.group(0), m.group(0)), s)
    # выключная формула шире картинки — ужимаем по ширине, а не выпускаем за рамку
    s = DISPLAY_RE.sub(lambda m: '\n\n\\vspace{0.6em}{\\centering\\adjustbox{max width=\\linewidth}{$\\displaystyle %s$}\\par}\\vspace{0.6em}\n\n'
                       % (m.group(1) or m.group(2)).strip(), s)
    spans = table_spans(s)

    def put(m):
        n = int(m.group(1))
        if n < 1 or n > len(figs):
            return ''
        used.add(n - 1)
        inside = any(b <= m.start() < e for b, e in spans)
        return figure(figs[n - 1], inside)

    s = FIG_RE.sub(put, s)
    # нестандартная комбинируемая диакритика (ударение) — шрифт её не знает
    s = s.replace('\u0301', '')
    s = fix_tables(s)
    # вне таблиц: строка «1) …» / «А) …» после непустой строки — с новой строки, как на сайте
    # (если строка уже кончается на \\, второй \\ не нужен: LaTeX ругается «no line here to end»)
    s = re.sub(r'(?<=\S)(?<!\\\\)[ \t]*\n(?=[ \t]*' + ITEM_RE + ')', r'\\\\\n', s)
    rest = [figure(f, False) for i, f in enumerate(figs) if i not in used]
    return s + ''.join(rest)


def compile_png(doc, out_png, workdir):
    tex = os.path.join(workdir, 'doc.tex')
    with open(tex, 'w', encoding='utf-8') as f:
        f.write(doc)
    r = subprocess.run(['lualatex', '-interaction=nonstopmode', '-halt-on-error', 'doc.tex'],
                       cwd=workdir, capture_output=True, text=True, encoding='utf-8', errors='replace')
    pdf = os.path.join(workdir, 'doc.pdf')
    if r.returncode != 0 or not os.path.exists(pdf):
        err = [l for l in r.stdout.splitlines() if l.startswith('!') or l.startswith('l.')]
        raise RenderError(' / '.join(err[:4]) or 'lualatex упал')
    # предупреждение «Overfull» не ошибка, но при «Missing character» буква пропадёт — сообщаем
    logtxt = open(os.path.join(workdir, 'doc.log'), encoding='utf-8', errors='replace').read()
    if 'Missing character' in logtxt:
        raise RenderError('в шрифте нет какого-то символа (Missing character в doc.log)')
    # строка шире рамки (длинная формула в тексте): такую картинку не публикуем
    wide = [float(x) for x in re.findall(r'Overfull \\hbox \((\d+(?:\.\d+)?)pt too wide\)', logtxt)]
    if wide and max(wide) > OVERFULL_PT:
        raise RenderError(f'текст вылезает за рамку на {max(wide):.0f}pt')
    base = out_png[:-4]
    r = subprocess.run(['pdftoppm', '-png', '-singlefile', '-r', '300', '-scale-to-x', str(PNG_WIDTH),
                        '-scale-to-y', '-1', pdf, base], capture_output=True, text=True)
    if r.returncode != 0 or not os.path.exists(out_png):
        raise RenderError('pdftoppm: ' + (r.stderr.strip() or 'ошибка'))


class RenderError(Exception):
    pass


def lua_preamble():
    """Преамбула чертежей (scripts/tikz_preamble.tex) без настроек кодировки для pdflatex."""
    pre = open(os.path.join(ROOT, 'scripts', 'tikz_preamble.tex'), encoding='utf-8').read()
    return re.sub(r'^\\usepackage(\[[^\]]*\])?\{(fontenc|inputenc)\}.*$', '', pre, flags=re.M)


def render_task(task, out_dir, site_label='', theme=None):
    """
    task — словарь из build_bank.parse_md. Делает <out_dir>/<id>_condition.png и <id>_solution.png.
    theme — ключ THEMES (по умолчанию DEFAULT_THEME). Возвращает пути к картинкам. Ошибка LaTeX → RenderError.
    """
    for tool in ('lualatex', 'pdftoppm'):
        if not shutil.which(tool):
            raise RenderError(f'не найден {tool}: нужен TeX Live и poppler-utils')
    th = THEMES[theme or DEFAULT_THEME]
    preamble = lua_preamble()
    extra = (EXTRA_PREAMBLE.replace('%(textfont)s', th['textfont']).replace('%(mathfont)s', th['mathfont'])
             .replace('%(fonts)s', FONTS))
    os.makedirs(out_dir, exist_ok=True)

    cond_figs = [('photo', p) for p in photos_of(task['id'])] + [('tikz', t) for t in task['tikz']]
    sol_figs = [('tikz', t) for t in task['sol_tikz']]

    kim = task.get('kim')
    tag = tex_escape((task.get('section') or '').upper())

    ans = task.get('answer') or ''
    unit = task.get('unit') or ''
    ans_box = ''
    if ans:
        a = ans if '$' in ans or '\\' in ans else tex_escape(ans)
        u = tex_escape(unit)
        box_opts = 'colback=ansBack, colframe=brandAccent, boxrule=1pt, arc=6pt, left=8pt, right=8pt, top=4pt, bottom=4pt'
        text = '{\\heading\\color{brandAccent}ОТВЕТ:}\\ %s%s' % (a, '~' + u if u else '')
        if len(ans) + len(unit) <= 24:
            # короткий ответ — компактная плашка
            ans_box = '\n\n\\vspace{0.3em}\\tcbox[%s, on line]{%s}\n' % (box_opts, text)
        else:
            # длинный (словами) — плашка во всю ширину, текст переносится
            ans_box = '\n\n\\vspace{0.3em}\\begin{tcolorbox}[%s]\\RaggedRight %s\\end{tcolorbox}\n' % (box_opts, text)

    parts = {
        'condition': (f'ЗАДАНИЕ {kim}' if kim else 'ЗАДАЧА', 'brandSecondary' if theme in (None, 'card') else 'brandPrimary',
                      to_latex(task['condition'], cond_figs)),
        'solution': ('РЕШЕНИЕ' + (f' · {kim}' if kim else ''), 'brandAccent', to_latex(task['solution'] or '', sol_figs) + ans_box),
    }
    paths = {}
    for name, (title, accent, body) in parts.items():
        # в standalone \\textwidth — ширина страницы, а не картинки; таблицы вида p{0.5\\textwidth} иначе вылезают
        body = '\\setlength{\\textwidth}{\\linewidth}\n' + body
        content = th['doc'] % {'title': title, 'tag': tag, 'accent': accent, 'body': body, 'site': tex_escape(site_label)}
        doc = DOC % {'width': TEXT_WIDTH, 'preamble': preamble, 'extra': extra, 'content': content}
        out = os.path.join(out_dir, f"{task['id']}_{name}.png")
        with tempfile.TemporaryDirectory() as tmp:
            try:
                compile_png(doc, out, tmp)
            except RenderError as e:
                # исходник для разбора ошибки остаётся рядом с картинками
                with open(os.path.join(out_dir, f"{task['id']}_{name}.tex"), 'w', encoding='utf-8') as f:
                    f.write(doc)
                raise RenderError(f'{name}: {e}')
        paths[name] = out
    return paths

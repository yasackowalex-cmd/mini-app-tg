---
id: fipi_e8B859
exam: ЕГЭ
kim: 13
section: Электродинамика
theme: КОЛЕБАТЕЛЬНЫЙ КОНТУР
topic: 3.2.3
level: Б
type: расчётная
answer: "6,25"
unit: ""
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, КОЛЕБАТЕЛЬНЫЙ_КОНТУР]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание e8B859)
---

## Условие

При переводе ключа $K$ из положения 1 в положение 2 (см. рисунок) период свободных электромагнитных колебаний в идеальном колебательном контуре уменьшился в $2{,}5$ раза. Во сколько раз индуктивность $L_x$ катушки в колебательном контуре меньше $L$?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
\draw[thick] (0,2) -- (0,3) -- (0.7,3);
  \draw[thick, decorate, decoration={coil, aspect=0.55, segment length=2mm, amplitude=2mm}] (0.7,3) -- (1.9,3);
  \draw[thick] (1.9,3) -- (2.6,3) -- (2.6,2.6);
  \node[below] at (1.3,2.75) {$L$};
  \draw[thick] (0,2) -- (0,1.2) -- (0.7,1.2);
  \draw[thick, decorate, decoration={coil, aspect=0.55, segment length=2mm, amplitude=2mm}] (0.7,1.2) -- (1.9,1.2);
  \draw[thick] (1.9,1.2) -- (2.6,1.2) -- (2.6,1.6);
  \node[below] at (1.3,0.95) {$L_x$};
  \fill (2.6,2.6) circle (1.5pt) node[left] {1};
  \fill (2.6,1.6) circle (1.5pt) node[left] {2};
  \fill (3.3,2.25) circle (1.5pt);
  \draw[thick] (3.3,2.25) -- (2.6,2.6);
  \node[above right] at (3.0,2.5) {$K$};
  \draw[thick] (3.3,2.25) -- (3.8,2.25) -- (3.8,0) -- (1.95,0);
  \draw[thick] (1.75,0) -- (-0.8,0) -- (-0.8,2) -- (0,2);
  \fill (0,2) circle (1.5pt);
  \draw[thick] (1.75,-0.3) -- (1.75,0.3); \draw[thick] (1.95,-0.3) -- (1.95,0.3);
  \node[above right] at (1.95,0.05) {$C$};
\end{tikzpicture}
```

## Подсказка

Период свободных колебаний в контуре — формула Томсона: $T = 2\pi\sqrt{LC}$.

## Решение

По формуле Томсона $T = 2\pi\sqrt{LC}$, конденсатор тот же: $\dfrac{T_1}{T_2} = \sqrt{\dfrac{L}{L_x}} = 2{,}5$, откуда
$$\frac{L}{L_x} = 2{,}5^2 = 6{,}25.$$

---
id: fipi_F9BE3E
exam: ЕГЭ
kim: 22
section: Механика
theme: МОМЕНТ СИЛЫ. СТАТИКА
topic: 1.4.1
level: П
type: расчётная (часть 2)
answer: "10"
unit: "Н"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание F9BE3E)
---

## Условие

Невесомый стержень длиной $3$~м, находящийся в ящике с гладкими дном и стенками, составляет угол $45^\circ$ с вертикалью (см. рисунок). К стержню на расстоянии $1$~м от его правого конца подвешен на нити шар массой $3$~кг. Каков модуль силы реакции опоры $\vec N$, действующей на стержень со стороны левой стенки ящика?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.3, every node/.style={font=\small}]
  \fill[pattern=north east lines] (-0.18,-0.18) rectangle (0,2.6); \draw[thick] (0,0) -- (0,2.6);
  \fill[pattern=north east lines] (2.121,-0.18) rectangle (2.301,2.6); \draw[thick] (2.121,0) -- (2.121,2.6);
  \fill[pattern=north east lines] (-0.18,-0.18) rectangle (2.301,0); \draw[thick] (0,0) -- (2.121,0);
  \draw[very thick] (0,2.121) -- (2.121,0);
  \draw (0,1.721) arc (270:315:0.4); \node at (0.16,1.52) {$\alpha$};
  \draw[thin] (1.414,0.707) -- (1.414,0.52); \draw[thick, fill=white] (1.414,0.44) circle (0.08);
  \draw[Fvec] (1.414,0.44) -- (1.414,-0.3) node[right] {$m\vec g$};
  \draw[Fvec] (0,2.121) -- (0.55,2.121) node[above] {$\vec N$};
\end{tikzpicture}
```

## Подсказка

Запишите правило моментов относительно нижнего конца стержня.

## Решение

Стенки и дно гладкие, поэтому их силы реакции перпендикулярны поверхностям. На стержень действуют сила натяжения нити, равная $mg$, сила $\vec N$ левой стенки (горизонтально), сила $\vec N_1$ дна и сила $\vec N_2$ правой стенки в нижнем конце (рис. 1).

```latex
\begin{tikzpicture}[scale=1.3, every node/.style={font=\small}]
  \fill[pattern=north east lines] (-0.18,-0.18) rectangle (0,2.6); \draw[thick] (0,0) -- (0,2.6);
  \fill[pattern=north east lines] (2.121,-0.18) rectangle (2.301,2.6); \draw[thick] (2.121,0) -- (2.121,2.6);
  \fill[pattern=north east lines] (-0.18,-0.18) rectangle (2.301,0); \draw[thick] (0,0) -- (2.121,0);
  \draw[very thick] (0,2.121) -- (2.121,0);
  \fill (1.414,0.707) circle (1.2pt);
  \draw[Fvec] (1.414,0.707) -- (1.414,0.3) node[left] {$m\vec g$};
  \draw[Fvec] (0,2.121) -- (0.6,2.121) node[above] {$\vec N$};
  \draw[Fvec] (2.121,0) -- (2.121,0.7) node[left] {$\vec N_1$};
  \draw[Fvec] (2.121,0.03) -- (1.6,0.03) node[above right, xshift=-2pt] {$\vec N_2$};
  \draw[dashed] (-0.5,2.121) -- (0,2.121); \draw[dashed] (2.121,0) -- (2.8,0);
  \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (2.6,0) -- (2.6,2.121) node[midway, right] {$l\cos\alpha$};
  \draw[dashed] (1.414,0.15) -- (1.414,-0.45); \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (1.414,-0.4) -- (2.121,-0.4) node[midway, below] {$d\sin\alpha$};
\end{tikzpicture}
```

Стержень покоится. Запишем правило моментов относительно нижнего конца стержня: моменты $\vec N_1$ и $\vec N_2$ равны нулю. Плечо силы $\vec N$ — высота верхнего конца $l\cos\alpha$, плечо силы $mg$ — горизонтальное расстояние $d\sin\alpha$ от нижнего конца до точки подвеса ($l = 3$~м, $d = 1$~м):

$N\,l\cos\alpha = mg\,d\sin\alpha$.

$N = mg\dfrac{d}{l}\,\text{tg}\,\alpha = 30\cdot\dfrac{1}{3}\cdot 1 = 10$~Н.

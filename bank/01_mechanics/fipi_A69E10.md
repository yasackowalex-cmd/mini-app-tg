---
id: fipi_A69E10
exam: ЕГЭ
kim: 22
section: Механика
theme: МОМЕНТ СИЛЫ. СТАТИКА
topic: 1.4.1
level: П
type: расчётная (часть 2)
answer: "18"
unit: "°"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание A69E10)
---

## Условие

Гладкий цилиндр лежит между двумя плоскостями, одна из которых вертикальна, а линия их пересечения горизонтальна (см. рисунок). Сила давления цилиндра на вертикальную стенку в $n = 3$ раза превышает силу тяжести, действующую на цилиндр. Найдите угол $\alpha$ между плоскостями. Сделайте рисунок, на котором укажите силы, действующие на цилиндр.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.2, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-0.2,-0.2) rectangle (0,3.6); \draw[thick] (0,0) -- (0,3.6);
  \draw[thick] (0,0) -- (1.2,3.6);
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (0,0) -- (1.2,3.6) -- (1.4,3.53) -- (0.15,-0.15) -- cycle;
  \draw[thick, fill=brandSecondary!15] (0.4,2.465) circle (0.4);
  \draw (0,0.9) arc (90:71.6:0.9); \node at (0.15,1.1) {$\alpha$};
\end{tikzpicture}
```

## Подсказка

Сила второй плоскости уравновешивает и силу тяжести, и силу стенки; разделите её вертикальную составляющую на горизонтальную.

## Решение

Цилиндр гладкий, поэтому силы реакции перпендикулярны плоскостям и проходят через ось цилиндра. На цилиндр действуют сила тяжести $m\vec g$, сила $\vec N_1$ вертикальной стенки (горизонтально) и сила $\vec N_2$ наклонной плоскости, перпендикулярная ей (рис. 1). По третьему закону Ньютона $N_1 = 3mg$.

```latex
\begin{tikzpicture}[scale=1.2, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-0.2,-0.2) rectangle (0,3.6); \draw[thick] (0,0) -- (0,3.6);
  \draw[thick] (0,0) -- (1.2,3.6);
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (0,0) -- (1.2,3.6) -- (1.4,3.53) -- (0.15,-0.15) -- cycle;
  \draw[thick, fill=brandSecondary!15] (0.4,2.465) circle (0.4);
  \fill (0.4,2.465) circle (1.2pt);
  \draw (0,0.9) arc (90:71.6:0.9); \node at (0.15,1.1) {$\alpha$};
  \draw[Fvec] (0.4,2.465) -- (1.6,2.465) node[right] {$\vec N_1$};
  \draw[Fvec] (0.4,2.465) -- ++(-1.2,0.4) node[left] {$\vec N_2$};
  \draw[Fvec] (0.4,2.465) -- (0.4,2.065) node[below right, inner sep=1pt] {$m\vec g$};
\end{tikzpicture}
```

Сила $\vec N_2$ перпендикулярна плоскости, которая составляет угол $\alpha$ с вертикалью, поэтому $\vec N_2$ составляет угол $\alpha$ с горизонталью.

Цилиндр покоится: по горизонтали $N_2\cos\alpha = N_1$, по вертикали $N_2\sin\alpha = mg$.

$\mathrm{tg}\,\alpha = \dfrac{mg}{N_1} = \dfrac{1}{3}$, $\alpha \approx 18^\circ$.

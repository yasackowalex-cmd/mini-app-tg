---
id: fipi_0CDBF9
exam: ЕГЭ
kim: 22
section: Механика
theme: МОМЕНТ СИЛЫ. СТАТИКА
topic: 1.4.1
level: П
type: расчётная (часть 2)
answer: "2,8"
unit: "кг"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 0CDBF9)
---

## Условие

Гладкий цилиндр лежит между двумя плоскостями, одна из которых вертикальна, а линия их пересечения горизонтальна (см. рисунок). Сила давления цилиндра на вертикальную стенку равна $10$~Н и в $n = 3$ раза меньше, чем сила давления на цилиндр со стороны другой плоскости. Определите массу цилиндра. Сделайте рисунок, на котором укажите силы, действующие на цилиндр.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.2, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-0.2,0) rectangle (0,2.4); \draw[thick] (0,0) -- (0,2.4);
  \draw[thick] (0,0) -- (2.83,1.0);
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (0,0) -- (2.83,1.0) -- (2.9,0.8) -- (0.05,-0.2) -- cycle;
  \draw[thick, fill=brandSecondary!15] (0.8,1.131) circle (0.8);
  \draw (0,0.6) arc (90:19.5:0.6); \node at (0.3,0.75) {$\alpha$};
\end{tikzpicture}
```

## Подсказка

Сумма трёх сил равна нулю, а сила стенки и сила тяжести перпендикулярны.

## Решение

Цилиндр гладкий, поэтому силы реакции перпендикулярны плоскостям и проходят через ось цилиндра. На цилиндр действуют сила тяжести $m\vec g$, сила $\vec N_1$ вертикальной стенки (горизонтально) и сила $\vec N_2$ наклонной плоскости (рис. 1). По третьему закону Ньютона $N_1 = 10$~Н, $N_2 = nN_1 = 30$~Н.

```latex
\begin{tikzpicture}[scale=1.2, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-0.2,0) rectangle (0,2.4); \draw[thick] (0,0) -- (0,2.4);
  \draw[thick] (0,0) -- (2.83,1.0);
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (0,0) -- (2.83,1.0) -- (2.9,0.8) -- (0.05,-0.2) -- cycle;
  \draw[thick, fill=brandSecondary!15] (0.8,1.131) circle (0.8);
  \fill (0.8,1.131) circle (1.2pt);
  \draw (0,0.6) arc (90:19.5:0.6); \node at (0.3,0.75) {$\alpha$};
  \draw[Fvec] (0.8,1.131) -- (1.6,1.131) node[right] {$\vec N_1$};
  \draw[Fvec] (0.8,1.131) -- ++(-0.333*1.6,0.943*1.6) node[above] {$\vec N_2$};
  \draw[Fvec] (0.8,1.131) -- (0.8,-0.25) node[below] {$m\vec g$};
\end{tikzpicture}
```

Цилиндр покоится: $m\vec g + \vec N_1 + \vec N_2 = 0$. Горизонтальная проекция $\vec N_2$ уравновешивает $N_1$, вертикальная — силу тяжести. Векторы $\vec N_1$ и $m\vec g$ перпендикулярны, поэтому

$N_2^2 = N_1^2 + (mg)^2$, $mg = \sqrt{N_2^2 - N_1^2} = \sqrt{900 - 100} = \sqrt{800} \approx 28{,}3$~Н.

$m \approx 2{,}8$~кг.

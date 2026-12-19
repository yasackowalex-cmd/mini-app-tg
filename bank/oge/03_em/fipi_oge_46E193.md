---
id: fipi_oge_46E193
exam: ОГЭ
kim: 9
section: Электромагнитные явления
theme: ЗАКОН ОМА
topic: 3.1.2
level: Б
type: расчётная
answer: "11"
unit: "Ом"
has_image: true
author_task: false
tags: [ЭЛЕКТРОМАГНИТНЫЕ_ЯВЛЕНИЯ, СОЕДИНЕНИЯ, СОПРОТИВЛЕНИЕ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 46E193)
---

## Условие

Определите общее сопротивление участка электрической цепи между точками $A$ и $B$ (см. рисунок), если известно, что $R_1 = R_2 = 6$~Ом, $R_3 = 3$~Ом, $R_4 = 5$~Ом.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \draw[thick] (0.08,0) -- (4.92,0);
  \draw[thick] (0.5,0) -- (0.5,0.4) -- (2.3,0.4) -- (2.3,0);
  \draw[thick] (0.5,0) -- (0.5,-0.4) -- (2.3,-0.4) -- (2.3,0);
  \draw[thick, fill=white] (0.95,0.28) rectangle (1.85,0.52); \node[above] at (1.4,0.52) {$R_1$};
  \draw[thick, fill=white] (0.95,-0.52) rectangle (1.85,-0.28); \node[below] at (1.4,-0.52) {$R_2$};
  \fill (0.5,0) circle (1.5pt); \fill (2.3,0) circle (1.5pt);
  \draw[thick, fill=white] (2.6,-0.12) rectangle (3.4,0.12); \node[above] at (3,0.12) {$R_3$};
  \draw[thick, fill=white] (3.8,-0.12) rectangle (4.6,0.12); \node[above] at (4.2,0.12) {$R_4$};
  \draw[thick, fill=white] (0,0) circle (0.08); \draw[thick] (-0.14,-0.14) -- (0.14,0.14); \node[above] at (0,0.1) {$A$};
  \draw[thick, fill=white] (5,0) circle (0.08); \draw[thick] (4.86,-0.14) -- (5.14,0.14); \node[above] at (5,0.1) {$B$};
\end{tikzpicture}
```

## Подсказка

Последовательно: $R = R_1 + R_2$. Параллельно двух: $R = \dfrac{R_1R_2}{R_1 + R_2}$; $n$ одинаковых по $R_0$ параллельно: $R = \dfrac{R_0}{n}$.

## Решение

Резисторы $R_1$ и $R_2$ соединены параллельно: $R_{12} = \dfrac{6}{2} = 3$~Ом.

Участок $R_{12}$, $R_3$ и $R_4$ соединены последовательно: $R = 3 + 3 + 5 = 11$~Ом.

---
id: fipi_oge_1ADDEA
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
source: Открытый банк заданий ФИПИ, ОГЭ (задание 1ADDEA)
---

## Условие

Чему равно общее сопротивление участка цепи, изображённого на рисунке, если $R_1 = 2$~Ом, $R_2 = 4$~Ом, $R_3 = 10$~Ом, $R_4 = 10$~Ом?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \draw[thick] (0.08,0) -- (4.92,0);
  \draw[thick, fill=white] (0.35,-0.12) rectangle (1.15,0.12); \node[above] at (0.75,0.12) {$R_1$};
  \draw[thick, fill=white] (1.55,-0.12) rectangle (2.35,0.12); \node[above] at (1.95,0.12) {$R_2$};
  \draw[thick] (2.7,0) -- (2.7,0.4) -- (4.5,0.4) -- (4.5,0);
  \draw[thick] (2.7,0) -- (2.7,-0.4) -- (4.5,-0.4) -- (4.5,0);
  \draw[thick, fill=white] (3.15,0.28) rectangle (4.05,0.52); \node[above] at (3.6,0.52) {$R_3$};
  \draw[thick, fill=white] (3.15,-0.52) rectangle (4.05,-0.28); \node[below] at (3.6,-0.52) {$R_4$};
  \fill (2.7,0) circle (1.5pt); \fill (4.5,0) circle (1.5pt);
  \draw[thick, fill=white] (0,0) circle (0.08); \draw[thick] (-0.14,-0.14) -- (0.14,0.14);
  \draw[thick, fill=white] (5,0) circle (0.08); \draw[thick] (4.86,-0.14) -- (5.14,0.14);
\end{tikzpicture}
```

## Подсказка

Последовательно: $R = R_1 + R_2$. Параллельно двух: $R = \dfrac{R_1R_2}{R_1 + R_2}$; $n$ одинаковых по $R_0$ параллельно: $R = \dfrac{R_0}{n}$.

## Решение

Резисторы $R_3$ и $R_4$ соединены параллельно: $R_{34} = \dfrac{10}{2} = 5$~Ом.

$R_1$, $R_2$ и участок $R_{34}$ соединены последовательно: $R = 2 + 4 + 5 = 11$~Ом.

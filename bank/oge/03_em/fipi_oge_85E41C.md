---
id: fipi_oge_85E41C
exam: ОГЭ
kim: 9
section: Электромагнитные явления
theme: ЗАКОН ОМА
topic: 3.1.2
level: Б
type: расчётная
answer: "6"
unit: "Ом"
has_image: true
author_task: false
tags: [ЭЛЕКТРОМАГНИТНЫЕ_ЯВЛЕНИЯ, СОЕДИНЕНИЯ, СОПРОТИВЛЕНИЕ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 85E41C)
---

## Условие

Чему равно общее сопротивление участка цепи, изображённого на рисунке, если $R_1 = 5$~Ом, $R_2 = 2$~Ом, $R_3 = 2$~Ом?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \draw[thick] (0.08,0) -- (3.92,0);
  \draw[thick, fill=white] (0.4,-0.12) rectangle (1.3,0.12); \node[above] at (0.85,0.12) {$R_1$};
  \draw[thick] (1.6,0) -- (1.6,0.4) -- (3.4,0.4) -- (3.4,0);
  \draw[thick] (1.6,0) -- (1.6,-0.4) -- (3.4,-0.4) -- (3.4,0);
  \draw[thick, fill=white] (2.05,0.28) rectangle (2.95,0.52); \node[above] at (2.5,0.52) {$R_2$};
  \draw[thick, fill=white] (2.05,-0.52) rectangle (2.95,-0.28); \node[below] at (2.5,-0.52) {$R_3$};
  \fill (1.6,0) circle (1.5pt); \fill (3.4,0) circle (1.5pt);
  \draw[thick, fill=white] (0,0) circle (0.08); \draw[thick] (-0.14,-0.14) -- (0.14,0.14);
  \draw[thick, fill=white] (4,0) circle (0.08); \draw[thick] (3.86,-0.14) -- (4.14,0.14);
\end{tikzpicture}
```

## Подсказка

Последовательно: $R = R_1 + R_2$. Параллельно двух: $R = \dfrac{R_1R_2}{R_1 + R_2}$; $n$ одинаковых по $R_0$ параллельно: $R = \dfrac{R_0}{n}$.

## Решение

Резисторы $R_2$ и $R_3$ соединены параллельно: $R_{23} = \dfrac{2\cdot 2}{2 + 2} = 1$~Ом.

Резистор $R_1$ соединён с ними последовательно: $R = 5 + 1 = 6$~Ом.

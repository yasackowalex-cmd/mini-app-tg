---
id: fipi_oge_AFDA75
exam: ОГЭ
kim: 9
section: Электромагнитные явления
theme: ЗАКОН ОМА
topic: 3.1.2
level: Б
type: расчётная
answer: "4"
unit: "Ом"
has_image: true
author_task: false
tags: [ЭЛЕКТРОМАГНИТНЫЕ_ЯВЛЕНИЯ, СОЕДИНЕНИЯ, СОПРОТИВЛЕНИЕ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание AFDA75)
---

## Условие

Чему равно общее сопротивление участка цепи, изображённого на рисунке, если $R_1 = R_2 = 2$~Ом, $R_3 = R_4 = 6$~Ом?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \draw[thick] (0.08,0) -- (4.82,0);
  \draw[thick] (0.4,0) -- (0.4,0.4) -- (2.2,0.4) -- (2.2,0);
  \draw[thick] (0.4,0) -- (0.4,-0.4) -- (2.2,-0.4) -- (2.2,0);
  \draw[thick, fill=white] (0.85,0.28) rectangle (1.75,0.52); \node[above] at (1.3,0.52) {$R_1$};
  \draw[thick, fill=white] (0.85,-0.52) rectangle (1.75,-0.28); \node[below] at (1.3,-0.52) {$R_2$};
  \fill (0.4,0) circle (1.5pt); \fill (2.2,0) circle (1.5pt);
  \draw[thick] (2.7,0) -- (2.7,0.4) -- (4.5,0.4) -- (4.5,0);
  \draw[thick] (2.7,0) -- (2.7,-0.4) -- (4.5,-0.4) -- (4.5,0);
  \draw[thick, fill=white] (3.15,0.28) rectangle (4.05,0.52); \node[above] at (3.6,0.52) {$R_3$};
  \draw[thick, fill=white] (3.15,-0.52) rectangle (4.05,-0.28); \node[below] at (3.6,-0.52) {$R_4$};
  \fill (2.7,0) circle (1.5pt); \fill (4.5,0) circle (1.5pt);
  \draw[thick, fill=white] (0,0) circle (0.08); \draw[thick] (-0.14,-0.14) -- (0.14,0.14);
  \draw[thick, fill=white] (4.9,0) circle (0.08); \draw[thick] (4.76,-0.14) -- (5.04,0.14);
\end{tikzpicture}
```

## Подсказка

Последовательно: $R = R_1 + R_2$. Параллельно двух: $R = \dfrac{R_1R_2}{R_1 + R_2}$; $n$ одинаковых по $R_0$ параллельно: $R = \dfrac{R_0}{n}$.

## Решение

Резисторы $R_1$ и $R_2$ соединены параллельно: $R_{12} = \dfrac{2}{2} = 1$~Ом. Резисторы $R_3$ и $R_4$ тоже: $R_{34} = \dfrac{6}{2} = 3$~Ом.

Эти участки соединены последовательно: $R = 1 + 3 = 4$~Ом.

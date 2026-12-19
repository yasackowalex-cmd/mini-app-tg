---
id: fipi_oge_E264DF
exam: ОГЭ
kim: 9
section: Электромагнитные явления
theme: ЗАКОН ОМА
topic: 3.1.2
level: Б
type: расчётная
answer: "7"
unit: "Ом"
has_image: true
author_task: false
tags: [ЭЛЕКТРОМАГНИТНЫЕ_ЯВЛЕНИЯ, СОЕДИНЕНИЯ, СОПРОТИВЛЕНИЕ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание E264DF)
---

## Условие

Чему равно общее сопротивление участка цепи, изображённого на рисунке, если $R_1 = 1$~Ом, $R_2 = 10$~Ом, $R_3 = 10$~Ом, $R_4 = 1$~Ом?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \draw[thick] (0.08,0) -- (4.82,0);
  \draw[thick, fill=white] (0.35,-0.12) rectangle (1.25,0.12); \node[above] at (0.8,0.12) {$R_1$};
  \draw[thick] (1.5,0) -- (1.5,0.4) -- (3.3,0.4) -- (3.3,0);
  \draw[thick] (1.5,0) -- (1.5,-0.4) -- (3.3,-0.4) -- (3.3,0);
  \draw[thick, fill=white] (1.95,0.28) rectangle (2.85,0.52); \node[above] at (2.4,0.52) {$R_2$};
  \draw[thick, fill=white] (1.95,-0.52) rectangle (2.85,-0.28); \node[below] at (2.4,-0.52) {$R_3$};
  \fill (1.5,0) circle (1.5pt); \fill (3.3,0) circle (1.5pt);
  \draw[thick, fill=white] (3.6,-0.12) rectangle (4.5,0.12); \node[above] at (4.05,0.12) {$R_4$};
  \draw[thick, fill=white] (0,0) circle (0.08); \draw[thick] (-0.14,-0.14) -- (0.14,0.14);
  \draw[thick, fill=white] (4.9,0) circle (0.08); \draw[thick] (4.76,-0.14) -- (5.04,0.14);
\end{tikzpicture}
```

## Подсказка

Последовательно: $R = R_1 + R_2$. Параллельно двух: $R = \dfrac{R_1R_2}{R_1 + R_2}$; $n$ одинаковых по $R_0$ параллельно: $R = \dfrac{R_0}{n}$.

## Решение

Резисторы $R_2$ и $R_3$ соединены параллельно: $R_{23} = \dfrac{10}{2} = 5$~Ом.

$R_1$, участок $R_{23}$ и $R_4$ соединены последовательно: $R = 1 + 5 + 1 = 7$~Ом.

---
id: fipi_oge_226DA5
exam: ОГЭ
kim: 9
section: Электромагнитные явления
theme: ЗАКОН ОМА
topic: 3.1.2
level: Б
type: расчётная
answer: "5,5"
unit: "Ом"
has_image: true
author_task: false
tags: [ЭЛЕКТРОМАГНИТНЫЕ_ЯВЛЕНИЯ, СОЕДИНЕНИЯ, СОПРОТИВЛЕНИЕ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 226DA5)
---

## Условие

Чему равно общее сопротивление участка цепи, изображённого на рисунке, если $R_1 = R_2 = 3$~Ом, $R_3 = 4$~Ом?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \draw[thick] (0.08,0) -- (3.92,0);
  \draw[thick] (0.5,0) -- (0.5,0.4) -- (2.3,0.4) -- (2.3,0);
  \draw[thick] (0.5,0) -- (0.5,-0.4) -- (2.3,-0.4) -- (2.3,0);
  \draw[thick, fill=white] (0.95,0.28) rectangle (1.85,0.52); \node[above] at (1.4,0.52) {$R_1$};
  \draw[thick, fill=white] (0.95,-0.52) rectangle (1.85,-0.28); \node[below] at (1.4,-0.52) {$R_2$};
  \fill (0.5,0) circle (1.5pt); \fill (2.3,0) circle (1.5pt);
  \draw[thick, fill=white] (2.7,-0.12) rectangle (3.6,0.12); \node[above] at (3.15,0.12) {$R_3$};
  \draw[thick, fill=white] (0,0) circle (0.08); \draw[thick] (-0.14,-0.14) -- (0.14,0.14);
  \draw[thick, fill=white] (4,0) circle (0.08); \draw[thick] (3.86,-0.14) -- (4.14,0.14);
\end{tikzpicture}
```

## Подсказка

Последовательно: $R = R_1 + R_2$. Параллельно двух: $R = \dfrac{R_1R_2}{R_1 + R_2}$; $n$ одинаковых по $R_0$ параллельно: $R = \dfrac{R_0}{n}$.

## Решение

Резисторы $R_1$ и $R_2$ соединены параллельно: $R_{12} = \dfrac{3}{2} = 1{,}5$~Ом.

Резистор $R_3$ соединён с ними последовательно: $R = 1{,}5 + 4 = 5{,}5$~Ом.

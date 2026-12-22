---
id: fipi_oge_54881C
exam: ОГЭ
kim: 9
section: Электромагнитные явления
theme: ЗАКОН ОМА
topic: 3.1.2
level: Б
type: расчётная
answer: "3"
unit: "Ом"
has_image: true
author_task: false
tags: [ЭЛЕКТРОМАГНИТНЫЕ_ЯВЛЕНИЯ, СОЕДИНЕНИЯ, СОПРОТИВЛЕНИЕ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 54881C)
---

## Условие

Чему равно сопротивление участка цепи, содержащего три параллельно соединённых одинаковых резистора сопротивлением по $9$~Ом каждый?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \draw[thick] (0.08,0) -- (0.6,0);
  \draw[thick] (2.4,0) -- (2.92,0);
  \draw[thick] (0.6,0.5) -- (0.6,-0.5);
  \draw[thick] (2.4,0.5) -- (2.4,-0.5);
  \draw[thick] (0.6,0.5) -- (2.4,0.5);
  \draw[thick] (0.6,0) -- (2.4,0);
  \draw[thick] (0.6,-0.5) -- (2.4,-0.5);
  \draw[thick, fill=white] (1.1,0.39) rectangle (1.9,0.61);
  \draw[thick, fill=white] (1.1,-0.11) rectangle (1.9,0.11);
  \draw[thick, fill=white] (1.1,-0.61) rectangle (1.9,-0.39);
  \fill (0.6,0) circle (1.5pt); \fill (2.4,0) circle (1.5pt);
  \draw[thick, fill=white] (0,0) circle (0.08); \draw[thick] (-0.14,-0.14) -- (0.14,0.14);
  \draw[thick, fill=white] (3,0) circle (0.08); \draw[thick] (2.86,-0.14) -- (3.14,0.14);
\end{tikzpicture}
```

## Подсказка

Последовательно: $R = R_1 + R_2$. Параллельно двух: $R = \dfrac{R_1R_2}{R_1 + R_2}$; $n$ одинаковых по $R_0$ параллельно: $R = \dfrac{R_0}{n}$.

## Решение

Три одинаковых резистора соединены параллельно: $R = \dfrac{R_0}{3} = \dfrac{9}{3} = 3$~Ом.

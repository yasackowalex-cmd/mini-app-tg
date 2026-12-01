---
id: fipi_F934C0
exam: ЕГЭ
kim: 11
section: Электродинамика
theme: СОЕДИНЕНИЕ ПРОВОДНИКОВ. ЗАКОН ОМА ДЛЯ ПОЛНОЙ ЦЕПИ
topic: 3.1.5
level: Б
type: расчётная
answer: "15"
unit: "Ом"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ПОСТОЯННЫЙ_ТОК]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание F934C0)
---

## Условие

На участке цепи, изображённом на рисунке, сопротивление каждого из четырёх резисторов равно $6$~Ом. Каково общее сопротивление цепи между клеммами $A$ и $B$?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.1, every node/.style={font=\small}]
  \draw[thick] (0,0) -- (0.5,0);
  \draw[thick] (0.5,-0.35) -- (0.5,0.35) -- (1.9,0.35) -- (1.9,-0.35) -- (0.5,-0.35);
  \draw[thick] (1.9,0) -- (5,0);
  \draw[thick, fill=white] (0.8,0.21) rectangle (1.6,0.49);
  \draw[thick, fill=white] (0.8,-0.49) rectangle (1.6,-0.21);
  \draw[thick, fill=white] (2.3,-0.14) rectangle (3.1,0.14);
  \draw[thick, fill=white] (3.5,-0.14) rectangle (4.3,0.14);
  \fill (0.5,0) circle (1.5pt); \fill (1.9,0) circle (1.5pt);
  \draw[thick, fill=white] (0,0) circle (0.07); \node[above left] at (0,0) {$A$};
  \draw[thick, fill=white] (5,0) circle (0.07); \node[above right] at (5,0) {$B$};
\end{tikzpicture}
```

## Подсказка

При последовательном соединении сопротивления складываются: $R = R_1 + R_2$. При параллельном $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$, для двух резисторов $R = \dfrac{R_1R_2}{R_1 + R_2}$.

## Решение

Два левых резистора соединены параллельно: $\dfrac{6}{2} = 3$~Ом. С ними последовательно ещё два резистора:
$$R_{AB} = 3 + 6 + 6 = 15~\text{Ом}.$$

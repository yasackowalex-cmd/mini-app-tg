---
id: fipi_3DE0A8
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
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 3DE0A8)
---

## Условие

Каким будет сопротивление участка цепи $AB$ (см. рисунок), если ключ К разомкнуть? Каждый из резисторов имеет сопротивление $10$~Ом.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.1, every node/.style={font=\small}]
  \draw[thick] (0,0) -- (0.6,0);
  \draw[thick] (0.6,-0.6) -- (0.6,0.6) -- (2,0.6);
  \draw[thick] (2.6,0.6) -- (3,0.6) -- (3,-0.6) -- (0.6,-0.6);
  \draw[thick] (0.6,0) -- (3,0);
  \draw[thick] (3,0) -- (3.4,0);
  \draw[thick] (4.2,0) -- (4.7,0);
  \draw[thick, fill=white] (0.9,0.46) rectangle (1.7,0.74);
  \draw[thick, fill=white] (0.9,-0.14) rectangle (1.7,0.14);
  \draw[thick, fill=white] (0.9,-0.74) rectangle (1.7,-0.46);
  \draw[thick, fill=white] (3.4,-0.14) rectangle (4.2,0.14);
  \draw[thick] (2,0.6) -- (2.51,0.72); \fill (2,0.6) circle (1.5pt); \fill (2.6,0.6) circle (1.5pt); \node at (2.3,0.9) {К};
  \fill (0.6,0) circle (1.5pt); \fill (3,0) circle (1.5pt);
  \draw[thick, fill=white] (0,0) circle (0.07); \node[above left] at (0,0) {$A$};
  \draw[thick, fill=white] (4.7,0) circle (0.07); \node[above right] at (4.7,0) {$B$};
\end{tikzpicture}
```

## Подсказка

При последовательном соединении сопротивления складываются: $R = R_1 + R_2$. При параллельном $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$, для двух резисторов $R = \dfrac{R_1R_2}{R_1 + R_2}$. Ветвь с разомкнутым ключом в расчёт не входит.

## Решение

При разомкнутом ключе ток через верхний резистор не идёт. Остаются два параллельных резистора:
$$R_\text{пар} = \frac{10}{2} = 5~\text{Ом}.$$
С ними последовательно правый резистор:
$$R_{AB} = 5 + 10 = 15~\text{Ом}.$$

---
id: fipi_CB04B4
exam: ЕГЭ
kim: 11
section: Электродинамика
theme: СОЕДИНЕНИЕ ПРОВОДНИКОВ. ЗАКОН ОМА ДЛЯ ПОЛНОЙ ЦЕПИ
topic: 3.1.5
level: Б
type: расчётная
answer: "3"
unit: "Ом"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ПОСТОЯННЫЙ_ТОК]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание CB04B4)
---

## Условие

На рисунке показан участок цепи $AB$ постоянного тока. Каково сопротивление этого участка, если $r = 2$~Ом?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[thick] (0,0) -- (2,0);
  \draw[thick] (2,-0.7) -- (2,0.7) -- (5,0.7) -- (5,-0.7) -- (2,-0.7);
  \draw[thick] (5,0) -- (5.8,0);
  \draw[thick, fill=white] (0.6,-0.14) rectangle (1.4,0.14); \node[above] at (1,0.14) {$\tfrac12 r$};
  \draw[thick, fill=white] (3.1,0.56) rectangle (3.9,0.84); \node[above] at (3.5,0.84) {$2r$};
  \draw[thick, fill=white] (2.5,-0.84) rectangle (3.3,-0.56); \node[above] at (2.9,-0.56) {$r$};
  \draw[thick, fill=white] (3.7,-0.84) rectangle (4.5,-0.56); \node[above] at (4.1,-0.56) {$r$};
  \fill (2,0) circle (1.5pt); \fill (5,0) circle (1.5pt);
  \draw[thick, fill=white] (0,0) circle (0.07); \node[below left] at (0,0) {$A$};
  \draw[thick, fill=white] (5.8,0) circle (0.07); \node[below right] at (5.8,0) {$B$};
\end{tikzpicture}
```

## Подсказка

При последовательном соединении сопротивления складываются: $R = R_1 + R_2$. При параллельном $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$, для двух резисторов $R = \dfrac{R_1R_2}{R_1 + R_2}$.

## Решение

Нижняя ветвь — два резистора $r$ последовательно: $2r$. Она подключена параллельно резистору $2r$:
$$R_\text{пар} = \frac{2r \cdot 2r}{2r + 2r} = r.$$
С ним последовательно резистор $\frac12 r$:
$$R_{AB} = \frac12 r + r = 1{,}5r = 1{,}5 \cdot 2 = 3~\text{Ом}.$$

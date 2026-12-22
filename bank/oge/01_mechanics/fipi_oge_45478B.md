---
id: fipi_oge_45478B
exam: ОГЭ
kim: 7
section: Механика
theme: МОМЕНТ СИЛЫ. УСЛОВИЕ РАВНОВЕСИЯ ТВЁРДОГО ТЕЛА
topic: 1.4.1
level: Б
type: расчётная
answer: "4"
unit: "Н"
has_image: true
author_task: false
tags: [МЕХАНИКА, РЫЧАГ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 45478B)
---

## Условие

К лёгкому рычагу $OA$ приложены силы, направления которых указаны на рисунке. Модуль силы, приложенной в точке $B$, указан на рисунке. Точка $O$ — ось вращения рычага. Какая сила должна быть приложена в точке $A$, чтобы рычаг находился в равновесии?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \draw[very thick] (0,0) -- (3.6,0);
  \draw[thick, fill=white] (0,0) -- (-0.15,-0.28) -- (0.15,-0.28) -- cycle;
  \fill (0,0) circle (1.5pt) node[above left] {$O$}; \fill (1.6,0) circle (1.5pt) node[above left] {$B$}; \fill (3.6,0) circle (1.5pt) node[below right] {$A$};
  \node[above] at (0.8,0) {$4$~см}; \node[above] at (2.6,0) {$5$~см};
  \draw[thick, -{Stealth}] (1.6,0) -- (1.6,-1.2) node[right] {$9$~Н};
  \draw[thick, -{Stealth}] (3.6,0) -- (3.6,0.8);
\end{tikzpicture}
```

## Подсказка

Условие равновесия рычага: $F_1 l_1 = F_2 l_2$. Плечо отсчитывается от оси $O$.

## Решение

Плечо силы в точке $B$ равно $4$~см, плечо силы в точке $A$ равно $4 + 5 = 9$~см. Сумма моментов по часовой равна сумме моментов против часовой:
$$9\cdot 4 = F\cdot 9, \qquad F = 4~\text{Н}.$$

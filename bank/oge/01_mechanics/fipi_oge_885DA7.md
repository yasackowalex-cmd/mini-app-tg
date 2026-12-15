---
id: fipi_oge_885DA7
exam: ОГЭ
kim: 7
section: Механика
theme: МОМЕНТ СИЛЫ. УСЛОВИЕ РАВНОВЕСИЯ ТВЁРДОГО ТЕЛА
topic: 1.4.1
level: Б
type: расчётная
answer: "3,6"
unit: "Н"
has_image: true
author_task: false
tags: [МЕХАНИКА, РЫЧАГ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 885DA7)
---

## Условие

Лёгкий рычаг находится в равновесии под действием двух сил. Модуль силы $F_2 = 6$~Н. Чему равен модуль силы $F_1$, если плечо силы $\vec F_1$ равно $25$~см, а плечо силы $\vec F_2$ равно $15$~см?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \draw[very thick] (0,0) -- (4.80,0);
  \draw[thick, fill=white] (3.00,0) -- (2.85,-0.28) -- (3.15,-0.28) -- cycle;
  \fill (0,0) circle (1.5pt) node[above] {$A$}; \fill (4.80,0) circle (1.5pt) node[above] {$B$};
  \draw[thick, -{Stealth}] (0,0) -- (0,-0.7) node[left] {$\vec F_1$};
  \draw[thick, -{Stealth}] (4.80,0) -- (4.80,-1.1) node[right] {$\vec F_2$};
\end{tikzpicture}
```

## Подсказка

Условие равновесия рычага: $F_1 l_1 = F_2 l_2$.

## Решение

По правилу рычага
$$F_1 l_1 = F_2 l_2, \qquad F_1 = \frac{F_2 l_2}{l_1} = \frac{6\cdot 15}{25} = 3{,}6~\text{Н}.$$

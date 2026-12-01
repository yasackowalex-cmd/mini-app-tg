---
id: fipi_A59DBD
exam: ЕГЭ
kim: 11
section: Электродинамика
theme: ЗАКОН ОМА ДЛЯ УЧАСТКА ЦЕПИ. УДЕЛЬНОЕ СОПРОТИВЛЕНИЕ
topic: 3.1.4
level: Б
type: расчётная
answer: "144"
unit: "Кл"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ПОСТОЯННЫЙ_ТОК]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание A59DBD)
---

## Условие

На графике показана зависимость силы тока $I$ в проводнике от времени $t$. Определите заряд, прошедший по проводнику за $\Delta t = 12$~с с момента начала отсчёта времени.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.36cm, y=0.12cm, every node/.style={font=\footnotesize}]
    \draw[xstep=2, ystep=4, gray!30, thin] (0,0) grid (12,20);
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (14.4,0) node[right] {$t, \text{ с}$};
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (0,24.8) node[above] {$I, \text{ А}$};
    \node[left] at (0,4) {$4$};
    \node[left] at (0,8) {$8$};
    \node[left] at (0,12) {$12$};
    \node[left] at (0,16) {$16$};
    \node[left] at (0,20) {$20$};
    \node[below left] at (0,0) {$0$};
    \node[below] at (2,0) {$2$};
    \node[below] at (4,0) {$4$};
    \node[below] at (6,0) {$6$};
    \node[below] at (8,0) {$8$};
    \node[below] at (10,0) {$10$};
    \node[below] at (12,0) {$12$};
    \draw[ultra thick, brandPrimary] (0,16) -- (4,12) -- (10,12) -- (12,4);
\end{tikzpicture}
```

## Подсказка

Заряд, прошедший по проводнику, равен площади под графиком $I(t)$ на нужном интервале.

## Решение

Заряд равен площади под графиком $I(t)$ от $0$ до $12$~с:

от $0$ до $4$~с — трапеция: $\dfrac{16 + 12}{2}\cdot 4 = 56$~Кл;

от $4$ до $10$~с — прямоугольник: $12 \cdot 6 = 72$~Кл;

от $10$ до $12$~с — трапеция: $\dfrac{12 + 4}{2}\cdot 2 = 16$~Кл.

$$q = 56 + 72 + 16 = 144~\text{Кл}.$$

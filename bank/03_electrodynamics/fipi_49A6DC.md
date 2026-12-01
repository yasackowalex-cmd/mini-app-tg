---
id: fipi_49A6DC
exam: ЕГЭ
kim: 11
section: Электродинамика
theme: ЗАКОН ОМА ДЛЯ УЧАСТКА ЦЕПИ. УДЕЛЬНОЕ СОПРОТИВЛЕНИЕ
topic: 3.1.4
level: Б
type: расчётная
answer: "145"
unit: "Кл"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ПОСТОЯННЫЙ_ТОК]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 49A6DC)
---

## Условие

На графике показана зависимость силы тока в проводнике от времени. Определите заряд, прошедший через поперечное сечение проводника за $\Delta t = 30$~с.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.15cm, y=0.3cm, every node/.style={font=\footnotesize}]
    \draw[xstep=5, ystep=2, gray!30, thin] (0,0) grid (30,8);
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (36,0) node[right] {$t, \text{ с}$};
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (0,10.4) node[above] {$I, \text{ А}$};
    \node[left] at (0,2) {$2$};
    \node[left] at (0,4) {$4$};
    \node[left] at (0,6) {$6$};
    \node[left] at (0,8) {$8$};
    \node[below left] at (0,0) {$0$};
    \node[below] at (5,0) {$5$};
    \node[below] at (10,0) {$10$};
    \node[below] at (15,0) {$15$};
    \node[below] at (20,0) {$20$};
    \node[below] at (25,0) {$25$};
    \node[below] at (30,0) {$30$};
    \draw[ultra thick, brandPrimary] (0,2) -- (5,2) -- (20,8) -- (30,4);
\end{tikzpicture}
```

## Подсказка

Заряд, прошедший по проводнику, равен площади под графиком $I(t)$ на нужном интервале.

## Решение

Заряд равен площади под графиком $I(t)$ от $0$ до $30$~с:

от $0$ до $5$~с — прямоугольник: $2 \cdot 5 = 10$~Кл;

от $5$ до $20$~с — трапеция: $\dfrac{2 + 8}{2}\cdot 15 = 75$~Кл;

от $20$ до $30$~с — трапеция: $\dfrac{8 + 4}{2}\cdot 10 = 60$~Кл.

$$q = 10 + 75 + 60 = 145~\text{Кл}.$$

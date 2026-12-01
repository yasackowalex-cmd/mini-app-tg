---
id: fipi_02AF8B
exam: ЕГЭ
kim: 11
section: Электродинамика
theme: ЗАКОН ОМА ДЛЯ УЧАСТКА ЦЕПИ. УДЕЛЬНОЕ СОПРОТИВЛЕНИЕ
topic: 3.1.4
level: Б
type: расчётная
answer: "245"
unit: "Кл"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ПОСТОЯННЫЙ_ТОК]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 02AF8B)
---

## Условие

На графике показана зависимость силы тока в проводнике от времени. Определите заряд, прошедший через проводник за $\Delta t = 60$~с с момента начала отсчёта времени.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.075cm, y=0.45cm, every node/.style={font=\footnotesize}]
    \draw[xstep=10, ystep=1, gray!30, thin] (0,0) grid (60,5);
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (72,0) node[right] {$t, \text{ с}$};
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (0,6.2) node[above] {$I, \text{ А}$};
    \node[left] at (0,1) {$1$};
    \node[left] at (0,2) {$2$};
    \node[left] at (0,3) {$3$};
    \node[left] at (0,4) {$4$};
    \node[left] at (0,5) {$5$};
    \node[below left] at (0,0) {$0$};
    \node[below] at (10,0) {$10$};
    \node[below] at (20,0) {$20$};
    \node[below] at (30,0) {$30$};
    \node[below] at (40,0) {$40$};
    \node[below] at (50,0) {$50$};
    \node[below] at (60,0) {$60$};
    \draw[ultra thick, brandPrimary] (0,2) -- (10,5) -- (40,5) -- (60,1);
\end{tikzpicture}
```

## Подсказка

Заряд, прошедший по проводнику, равен площади под графиком $I(t)$ на нужном интервале.

## Решение

Заряд равен площади под графиком $I(t)$ от $0$ до $60$~с:

от $0$ до $10$~с — трапеция: $\dfrac{2 + 5}{2}\cdot 10 = 35$~Кл;

от $10$ до $40$~с — прямоугольник: $5 \cdot 30 = 150$~Кл;

от $40$ до $60$~с — трапеция: $\dfrac{5 + 1}{2}\cdot 20 = 60$~Кл.

$$q = 35 + 150 + 60 = 245~\text{Кл}.$$

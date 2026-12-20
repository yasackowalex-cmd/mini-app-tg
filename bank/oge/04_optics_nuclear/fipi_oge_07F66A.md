---
id: fipi_oge_07F66A
exam: ОГЭ
kim: 11
section: Оптика и ядерная физика
theme: ЯДЕРНАЯ ФИЗИКА
topic: 4.3
level: Б
type: расчётная
answer: "4"
unit: "ч"
has_image: true
author_task: false
tags: [ОПТИКА_ЯДРО, РАДИОАКТИВНОСТЬ, ПОЛУРАСПАД, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 07F66A)
---

## Условие

На рисунке показан график изменения массы находящегося в пробирке радиоактивного изотопа с течением времени.

[[рис 1]]

Каков период полураспада этого изотопа?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.42cm, y=1.28cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (1,0) -- (1,2.5);
  \draw[brandSecondary!30] (2,0) -- (2,2.5);
  \draw[brandSecondary!30] (3,0) -- (3,2.5);
  \draw[brandSecondary!30] (4,0) -- (4,2.5);
  \draw[brandSecondary!30] (5,0) -- (5,2.5);
  \draw[brandSecondary!30] (6,0) -- (6,2.5);
  \draw[brandSecondary!30] (7,0) -- (7,2.5);
  \draw[brandSecondary!30] (8,0) -- (8,2.5);
  \draw[brandSecondary!30] (9,0) -- (9,2.5);
  \draw[brandSecondary!30] (10,0) -- (10,2.5);
  \draw[brandSecondary!30] (11,0) -- (11,2.5);
  \draw[brandSecondary!30] (12,0) -- (12,2.5);
  \draw[brandSecondary!30] (13,0) -- (13,2.5);
  \draw[brandSecondary!30] (14,0) -- (14,2.5);
  \draw[brandSecondary!30] (0,0.25) -- (14,0.25);
  \draw[brandSecondary!30] (0,0.5) -- (14,0.5);
  \draw[brandSecondary!30] (0,0.75) -- (14,0.75);
  \draw[brandSecondary!30] (0,1) -- (14,1);
  \draw[brandSecondary!30] (0,1.25) -- (14,1.25);
  \draw[brandSecondary!30] (0,1.5) -- (14,1.5);
  \draw[brandSecondary!30] (0,1.75) -- (14,1.75);
  \draw[brandSecondary!30] (0,2) -- (14,2);
  \draw[brandSecondary!30] (0,2.25) -- (14,2.25);
  \draw[brandSecondary!30] (0,2.5) -- (14,2.5);
  \draw[-{Stealth}, thick] (0,0) -- (15.4,0) node[below] {$t$, ч};
  \draw[-{Stealth}, thick] (0,0) -- (0,2.875) node[left] {$m$, мг};
  \node[below] at (2,0) {2};
  \node[below] at (4,0) {4};
  \node[below] at (6,0) {6};
  \node[below] at (8,0) {8};
  \node[below] at (10,0) {10};
  \node[below] at (12,0) {12};
  \node[left] at (0,1) {1};
  \node[left] at (0,2) {2};
  \node[below left] at (0,0) {0};
  \draw[very thick, brandPrimary, domain=0:13.3, samples=80] plot (\x, {2*2^(-\x/4)});
\end{tikzpicture}
```

## Подсказка

Период полураспада — время, за которое распадается половина исходного числа ядер (масса радиоактивного вещества уменьшается вдвое). Найдите по графику, за какое время начальное значение уменьшилось в $2$ раза.

## Решение

В начальный момент масса изотопа $m_0 = 2$ мг. Вдвое меньше — $1$ мг — осталось через $t = 4$ ч. Значит, $T = 4$ ч.

Проверка: через $8$ ч осталось $0{,}5$ мг.

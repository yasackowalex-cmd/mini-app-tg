---
id: fipi_oge_4F4AC3
exam: ОГЭ
kim: 11
section: Оптика и ядерная физика
theme: ЯДЕРНАЯ ФИЗИКА
topic: 4.3
level: Б
type: расчётная
answer: "1"
unit: "мес."
has_image: true
author_task: false
tags: [ОПТИКА_ЯДРО, РАДИОАКТИВНОСТЬ, ПОЛУРАСПАД, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 4F4AC3)
---

## Условие

На рисунке показан график изменения массы находящегося в пробирке радиоактивного изотопа с течением времени.

[[рис 1]]

Каков период полураспада этого изотопа?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.9cm, y=1.0667cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (0.5,0) -- (0.5,3);
  \draw[brandSecondary!30] (1,0) -- (1,3);
  \draw[brandSecondary!30] (1.5,0) -- (1.5,3);
  \draw[brandSecondary!30] (2,0) -- (2,3);
  \draw[brandSecondary!30] (2.5,0) -- (2.5,3);
  \draw[brandSecondary!30] (3,0) -- (3,3);
  \draw[brandSecondary!30] (3.5,0) -- (3.5,3);
  \draw[brandSecondary!30] (4,0) -- (4,3);
  \draw[brandSecondary!30] (4.5,0) -- (4.5,3);
  \draw[brandSecondary!30] (5,0) -- (5,3);
  \draw[brandSecondary!30] (0,0.5) -- (5,0.5);
  \draw[brandSecondary!30] (0,1) -- (5,1);
  \draw[brandSecondary!30] (0,1.5) -- (5,1.5);
  \draw[brandSecondary!30] (0,2) -- (5,2);
  \draw[brandSecondary!30] (0,2.5) -- (5,2.5);
  \draw[brandSecondary!30] (0,3) -- (5,3);
  \draw[-{Stealth}, thick] (0,0) -- (5.5,0) node[below] {$t$, мес.};
  \draw[-{Stealth}, thick] (0,0) -- (0,3.45) node[left] {$m$, мг};
  \node[below] at (1,0) {1};
  \node[below] at (2,0) {2};
  \node[below] at (3,0) {3};
  \node[below] at (4,0) {4};
  \node[left] at (0,1) {1};
  \node[left] at (0,2) {2};
  \node[left] at (0,3) {3};
  \node[below left] at (0,0) {0};
  \draw[very thick, brandPrimary, domain=0:4.75, samples=80] plot (\x, {3*2^(-\x)});
\end{tikzpicture}
```

## Подсказка

Период полураспада — время, за которое распадается половина исходного числа ядер (масса радиоактивного вещества уменьшается вдвое). Найдите по графику, за какое время начальное значение уменьшилось в $2$ раза.

## Решение

В начальный момент масса изотопа $m_0 = 3$ мг. Вдвое меньше — $1{,}5$ мг — осталось через $t = 1$ мес. Значит, $T = 1$ мес.

Проверка: через $2$ мес. осталось $0{,}75$ мг — ещё вдвое меньше.

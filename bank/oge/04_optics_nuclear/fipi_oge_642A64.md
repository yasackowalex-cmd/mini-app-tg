---
id: fipi_oge_642A64
exam: ОГЭ
kim: 11
section: Оптика и ядерная физика
theme: ЯДЕРНАЯ ФИЗИКА
topic: 4.3
level: Б
type: расчётная
answer: "40"
unit: "с"
has_image: true
author_task: false
tags: [ОПТИКА_ЯДРО, РАДИОАКТИВНОСТЬ, ПОЛУРАСПАД, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 642A64)
---

## Условие

На рисунке представлен график изменения количества $N$ радиоактивных ядер с течением времени $t$.

[[рис 1]]

Каков период полураспада этих радиоактивных ядер?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.03cm, y=0.0356cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (20,0) -- (20,90);
  \draw[brandSecondary!30] (40,0) -- (40,90);
  \draw[brandSecondary!30] (60,0) -- (60,90);
  \draw[brandSecondary!30] (80,0) -- (80,90);
  \draw[brandSecondary!30] (100,0) -- (100,90);
  \draw[brandSecondary!30] (120,0) -- (120,90);
  \draw[brandSecondary!30] (140,0) -- (140,90);
  \draw[brandSecondary!30] (160,0) -- (160,90);
  \draw[brandSecondary!30] (180,0) -- (180,90);
  \draw[brandSecondary!30] (200,0) -- (200,90);
  \draw[brandSecondary!30] (0,10) -- (200,10);
  \draw[brandSecondary!30] (0,20) -- (200,20);
  \draw[brandSecondary!30] (0,30) -- (200,30);
  \draw[brandSecondary!30] (0,40) -- (200,40);
  \draw[brandSecondary!30] (0,50) -- (200,50);
  \draw[brandSecondary!30] (0,60) -- (200,60);
  \draw[brandSecondary!30] (0,70) -- (200,70);
  \draw[brandSecondary!30] (0,80) -- (200,80);
  \draw[brandSecondary!30] (0,90) -- (200,90);
  \draw[-{Stealth}, thick] (0,0) -- (220,0) node[below] {$t$, с};
  \draw[-{Stealth}, thick] (0,0) -- (0,103.5) node[left] {$N$, $10^{17}$};
  \node[below] at (40,0) {40};
  \node[below] at (80,0) {80};
  \node[below] at (120,0) {120};
  \node[below] at (160,0) {160};
  \node[below] at (200,0) {200};
  \node[left] at (0,30) {30};
  \node[left] at (0,60) {60};
  \node[left] at (0,90) {90};
  \node[below left] at (0,0) {0};
  \draw[very thick, brandPrimary, domain=0:190, samples=80] plot (\x, {80*2^(-\x/40)});
  \fill (0,80) circle (1.2pt);
  \fill (40,40) circle (1.2pt);
  \fill (80,20) circle (1.2pt);
  \fill (120,10) circle (1.2pt);
\end{tikzpicture}
```

## Подсказка

Период полураспада — время, за которое распадается половина исходного числа ядер (масса радиоактивного вещества уменьшается вдвое). Найдите по графику, за какое время начальное значение уменьшилось в $2$ раза.

## Решение

В начальный момент $N_0 = 80\cdot10^{17}$. Вдвое меньше — $40\cdot10^{17}$ ядер — осталось к моменту $t = 40$ с. Значит, $T = 40$ с.

Проверка: к $t = 80$ с осталось $20\cdot10^{17}$, к $t = 120$ с — $10\cdot10^{17}$, каждые $40$ с число ядер уменьшается вдвое.

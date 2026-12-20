---
id: fipi_oge_32B505
exam: ОГЭ
kim: 11
section: Оптика и ядерная физика
theme: ЯДЕРНАЯ ФИЗИКА
topic: 4.3
level: Б
type: расчётная
answer: "20"
unit: "с"
has_image: true
author_task: false
tags: [ОПТИКА_ЯДРО, РАДИОАКТИВНОСТЬ, ПОЛУРАСПАД, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 32B505)
---

## Условие

На рисунке представлен график изменения количества $N$ радиоактивных ядер с течением времени $t$.

[[рис 1]]

Каков период полураспада этих радиоактивных ядер?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.06cm, y=0.0533cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (10,0) -- (10,60);
  \draw[brandSecondary!30] (20,0) -- (20,60);
  \draw[brandSecondary!30] (30,0) -- (30,60);
  \draw[brandSecondary!30] (40,0) -- (40,60);
  \draw[brandSecondary!30] (50,0) -- (50,60);
  \draw[brandSecondary!30] (60,0) -- (60,60);
  \draw[brandSecondary!30] (70,0) -- (70,60);
  \draw[brandSecondary!30] (80,0) -- (80,60);
  \draw[brandSecondary!30] (90,0) -- (90,60);
  \draw[brandSecondary!30] (100,0) -- (100,60);
  \draw[brandSecondary!30] (0,10) -- (100,10);
  \draw[brandSecondary!30] (0,20) -- (100,20);
  \draw[brandSecondary!30] (0,30) -- (100,30);
  \draw[brandSecondary!30] (0,40) -- (100,40);
  \draw[brandSecondary!30] (0,50) -- (100,50);
  \draw[brandSecondary!30] (0,60) -- (100,60);
  \draw[-{Stealth}, thick] (0,0) -- (110,0) node[below] {$t$, с};
  \draw[-{Stealth}, thick] (0,0) -- (0,69) node[left] {$N$, $10^{17}$};
  \node[below] at (20,0) {20};
  \node[below] at (40,0) {40};
  \node[below] at (60,0) {60};
  \node[below] at (80,0) {80};
  \node[below] at (100,0) {100};
  \node[left] at (0,20) {20};
  \node[left] at (0,40) {40};
  \node[left] at (0,60) {60};
  \node[below left] at (0,0) {0};
  \draw[very thick, brandPrimary, domain=0:95, samples=80] plot (\x, {60*2^(-\x/20)});
  \fill (20,30) circle (1.2pt);
  \fill (40,15) circle (1.2pt);
  \fill (60,7.5) circle (1.2pt);
\end{tikzpicture}
```

## Подсказка

Период полураспада — время, за которое распадается половина исходного числа ядер (масса радиоактивного вещества уменьшается вдвое). Найдите по графику, за какое время начальное значение уменьшилось в $2$ раза.

## Решение

В начальный момент $N_0 = 60\cdot10^{17}$. Половина от этого — $30\cdot10^{17}$ ядер — осталась к моменту $t = 20$ с. Значит, период полураспада $T = 20$ с.

Проверка: за следующие $20$ с число ядер снова уменьшилось вдвое, до $15\cdot10^{17}$.

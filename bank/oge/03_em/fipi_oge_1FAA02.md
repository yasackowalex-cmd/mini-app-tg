---
id: fipi_oge_1FAA02
exam: ОГЭ
kim: 9
section: Электромагнитные явления
theme: ЗАКОН ОМА
topic: 3.1.2
level: Б
type: расчётная
answer: "1"
unit: "А"
has_image: true
author_task: false
tags: [ЭЛЕКТРОМАГНИТНЫЕ_ЯВЛЕНИЯ, СИЛА_ТОКА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 1FAA02)
---

## Условие

По проводнику течёт постоянный электрический ток. На рисунке отображена зависимость величины заряда $q$, проходящего через поперечное сечение проводника, от времени $t$.

[[рис 1]]

Чему равна сила электрического тока в проводнике?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.6cm, y=0.15cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (1,0) -- (1,12);
  \draw[brandSecondary!30] (2,0) -- (2,12);
  \draw[brandSecondary!30] (3,0) -- (3,12);
  \draw[brandSecondary!30] (4,0) -- (4,12);
  \draw[brandSecondary!30] (5,0) -- (5,12);
  \draw[brandSecondary!30] (6,0) -- (6,12);
  \draw[brandSecondary!30] (0,4) -- (6,4);
  \draw[brandSecondary!30] (0,8) -- (6,8);
  \draw[brandSecondary!30] (0,12) -- (6,12);
  \draw[-{Stealth}, thick] (0,0) -- (6.72,0) node[right] {$t$, с};
  \draw[-{Stealth}, thick] (0,0) -- (0,13.8) node[left] {$q$, Кл};
  \node[below left] at (0,0) {0};
  \node[below] at (1,0) {1};
  \node[below] at (2,0) {2};
  \node[below] at (3,0) {3};
  \node[below] at (4,0) {4};
  \node[below] at (5,0) {5};
  \node[left] at (0,4) {4};
  \node[left] at (0,8) {8};
  \node[left] at (0,12) {12};
  \draw[very thick, brandPrimary] (0,0) -- (6,6);
\end{tikzpicture}
```

## Подсказка

При постоянном токе заряд растёт равномерно, сила тока $I = \dfrac{q}{t}$. Возьмите на графике удобную точку.

## Решение

По графику за $t = 4$~с прошёл заряд $q = 4$~Кл.

$I = \dfrac{q}{t} = \dfrac{4}{4} = 1$~А.

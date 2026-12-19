---
id: fipi_oge_02A6A8
exam: ОГЭ
kim: 10
section: Электромагнитные явления
theme: СОЕДИНЕНИЯ ПРОВОДНИКОВ. ЗАКОН ДЖОУЛЯ—ЛЕНЦА
topic: 3.1.3
level: Б
type: расчётная
answer: "5"
unit: "А"
has_image: true
author_task: false
tags: [ЭЛЕКТРОМАГНИТНЫЕ_ЯВЛЕНИЯ, ДЖОУЛЬ_ЛЕНЦ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 02A6A8)
---

## Условие

На рисунке показан график зависимости количества теплоты $Q$, выделяемого на резисторе, от времени $t$. Чему равна сила тока, протекающего через резистор, если известно, что электрическое сопротивление резистора равно $2$~Ом?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=3.0cm, y=0.6cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (0.1,0) -- (0.1,3);
  \draw[brandSecondary!30] (0.2,0) -- (0.2,3);
  \draw[brandSecondary!30] (0.3,0) -- (0.3,3);
  \draw[brandSecondary!30] (0.4,0) -- (0.4,3);
  \draw[brandSecondary!30] (0.5,0) -- (0.5,3);
  \draw[brandSecondary!30] (0.6,0) -- (0.6,3);
  \draw[brandSecondary!30] (0.7,0) -- (0.7,3);
  \draw[brandSecondary!30] (0.8,0) -- (0.8,3);
  \draw[brandSecondary!30] (0.9,0) -- (0.9,3);
  \draw[brandSecondary!30] (1,0) -- (1,3);
  \draw[brandSecondary!30] (0,0.5) -- (1,0.5);
  \draw[brandSecondary!30] (0,1) -- (1,1);
  \draw[brandSecondary!30] (0,1.5) -- (1,1.5);
  \draw[brandSecondary!30] (0,2) -- (1,2);
  \draw[brandSecondary!30] (0,2.5) -- (1,2.5);
  \draw[brandSecondary!30] (0,3) -- (1,3);
  \draw[-{Stealth}, thick] (0,0) -- (1.12,0) node[right] {$t$, мин};
  \draw[-{Stealth}, thick] (0,0) -- (0,3.45) node[left] {$Q$, кДж};
  \node[below left] at (0,0) {0};
  \node[below] at (0.5,0) {0,5};
  \node[below] at (1,0) {1};
  \node[left] at (0,1) {1};
  \node[left] at (0,2) {2};
  \node[left] at (0,3) {3};
  \draw[very thick, brandPrimary] (0,0) -- (1,3);
\end{tikzpicture}
```

## Подсказка

Закон Джоуля — Ленца $Q = I^2Rt$. Время переведите в секунды.

## Решение

По графику за $t = 1$~мин $= 60$~с выделилось $Q = 3$~кДж $= 3000$~Дж.

По закону Джоуля — Ленца $Q = I^2Rt$:

$I = \sqrt{\dfrac{Q}{Rt}} = \sqrt{\dfrac{3000}{2\cdot 60}} = \sqrt{25} = 5$~А.

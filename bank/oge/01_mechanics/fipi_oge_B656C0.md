---
id: fipi_oge_B656C0
exam: ОГЭ
kim: 6
section: Механика
theme: РАВНОМЕРНОЕ ПРЯМОЛИНЕЙНОЕ ДВИЖЕНИЕ
topic: 1.1.2
level: Б
type: расчётная
answer: "0"
unit: "м"
has_image: true
author_task: false
tags: [МЕХАНИКА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание B656C0)
---

## Условие

На рисунке представлен график зависимости координаты $x$ от времени $t$ для тела, движущегося вдоль оси $Ox$.

[[рис 1]]

Чему равен модуль перемещения тела за $8$~с от начала движения?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.6cm, y=0.45cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (1,0) -- (1,3);
  \draw[brandSecondary!30] (2,0) -- (2,3);
  \draw[brandSecondary!30] (3,0) -- (3,3);
  \draw[brandSecondary!30] (4,0) -- (4,3);
  \draw[brandSecondary!30] (5,0) -- (5,3);
  \draw[brandSecondary!30] (6,0) -- (6,3);
  \draw[brandSecondary!30] (7,0) -- (7,3);
  \draw[brandSecondary!30] (8,0) -- (8,3);
  \draw[brandSecondary!30] (0,1) -- (8,1);
  \draw[brandSecondary!30] (0,2) -- (8,2);
  \draw[brandSecondary!30] (0,3) -- (8,3);
  \draw[-{Stealth}, thick] (0,0) -- (9.3,0) node[right] {$t$, с};
  \draw[-{Stealth}, thick] (0,0) -- (0,4.6) node[above] {$x$, м};
  \node[below] at (1,0) {$1$};
  \node[below] at (2,0) {$2$};
  \node[below] at (3,0) {$3$};
  \node[below] at (4,0) {$4$};
  \node[below] at (5,0) {$5$};
  \node[below] at (6,0) {$6$};
  \node[below] at (7,0) {$7$};
  \node[below] at (8,0) {$8$};
  \node[left] at (0,1) {$1$};
  \node[left] at (0,2) {$2$};
  \node[left] at (0,3) {$3$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary] (0,3) -- (2,0) -- (5,0) -- (6,3) -- (8,3);
  \node[above right] at (0,3) {$A$};
  \node[above right] at (2,0) {$B$};
  \node[above left] at (5,0) {$C$};
  \node[above] at (6,3) {$D$};
  \node[above] at (8,3) {$E$};
\end{tikzpicture}
```

## Подсказка

По графику $x(t)$: перемещение $s_x = x_2 - x_1$, скорость на прямом участке $v = \dfrac{|\Delta x|}{\Delta t}$.

## Решение

$x(0) = 3$~м, $x(8) = 3$~м, перемещение равно нулю.

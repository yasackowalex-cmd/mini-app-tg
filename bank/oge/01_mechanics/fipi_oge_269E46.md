---
id: fipi_oge_269E46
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
source: Открытый банк заданий ФИПИ, ОГЭ (задание 269E46)
---

## Условие

На рисунке представлен график зависимости координаты $x$ от времени $t$ для тела, движущегося вдоль оси $Ox$.

[[рис 1]]

Чему равен модуль перемещения тела за $6$~с от начала движения?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.6cm, y=0.055cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (1,-20) -- (1,20);
  \draw[brandSecondary!30] (2,-20) -- (2,20);
  \draw[brandSecondary!30] (3,-20) -- (3,20);
  \draw[brandSecondary!30] (4,-20) -- (4,20);
  \draw[brandSecondary!30] (5,-20) -- (5,20);
  \draw[brandSecondary!30] (6,-20) -- (6,20);
  \draw[brandSecondary!30] (0,-20) -- (6,-20);
  \draw[brandSecondary!30] (0,-10) -- (6,-10);
  \draw[brandSecondary!30] (0,10) -- (6,10);
  \draw[brandSecondary!30] (0,20) -- (6,20);
  \draw[-{Stealth}, thick] (0,0) -- (7.3,0) node[right] {$t$, с};
  \draw[-{Stealth}, thick] (0,-20) -- (0,36) node[above] {$x$, м};
  \node[below] at (1,0) {$1$};
  \node[below] at (4,0) {$4$};
  \node[below] at (6,0) {$6$};
  \node[left] at (0,-20) {$-20$};
  \node[left] at (0,20) {$20$};
  \node[left] at (0,0) {$0$};
  \draw[very thick, brandPrimary] (0,-20) -- (1,20) -- (4,20) -- (6,-20);
  \node[below right] at (0,-20) {$A$};
  \node[above] at (1,20) {$B$};
  \node[above] at (4,20) {$C$};
  \node[right] at (6,-20) {$D$};
\end{tikzpicture}
```

## Подсказка

По графику $x(t)$: перемещение $s_x = x_2 - x_1$, скорость на прямом участке $v = \dfrac{|\Delta x|}{\Delta t}$.

## Решение

$x(0) = -20$~м, $x(6) = -20$~м, перемещение равно нулю.

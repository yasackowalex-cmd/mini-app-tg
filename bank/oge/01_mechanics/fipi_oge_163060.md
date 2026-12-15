---
id: fipi_oge_163060
exam: ОГЭ
kim: 6
section: Механика
theme: РАВНОМЕРНОЕ ПРЯМОЛИНЕЙНОЕ ДВИЖЕНИЕ
topic: 1.1.2
level: Б
type: расчётная
answer: "5"
unit: "м/с"
has_image: true
author_task: false
tags: [МЕХАНИКА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 163060)
---

## Условие

На рисунке представлен график зависимости координаты $x$ от времени $t$ для тела, движущегося вдоль оси $Ox$.

[[рис 1]]

С какой по модулю скоростью двигалось тело в интервале времени от $4$ до $6$~с?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.6cm, y=0.22cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (1,-5) -- (1,5);
  \draw[brandSecondary!30] (2,-5) -- (2,5);
  \draw[brandSecondary!30] (3,-5) -- (3,5);
  \draw[brandSecondary!30] (4,-5) -- (4,5);
  \draw[brandSecondary!30] (5,-5) -- (5,5);
  \draw[brandSecondary!30] (6,-5) -- (6,5);
  \draw[brandSecondary!30] (7,-5) -- (7,5);
  \draw[brandSecondary!30] (8,-5) -- (8,5);
  \draw[brandSecondary!30] (0,-5) -- (8,-5);
  \draw[brandSecondary!30] (0,-2.5) -- (8,-2.5);
  \draw[brandSecondary!30] (0,2.5) -- (8,2.5);
  \draw[brandSecondary!30] (0,5) -- (8,5);
  \draw[-{Stealth}, thick] (0,0) -- (9.3,0) node[right] {$t$, с};
  \draw[-{Stealth}, thick] (0,-5) -- (0,9) node[above] {$x$, м};
  \node[below] at (2,0) {$2$};
  \node[below] at (4,0) {$4$};
  \node[below] at (6,0) {$6$};
  \node[below] at (8,0) {$8$};
  \node[left] at (0,-5) {$-5$};
  \node[left] at (0,5) {$5$};
  \node[left] at (0,0) {$0$};
  \draw[very thick, brandPrimary] (0,-5) -- (1,5) -- (4,5) -- (6,-5) -- (8,0);
  \node[below right] at (0,-5) {$A$};
  \node[above] at (1,5) {$B$};
  \node[above] at (4,5) {$C$};
  \node[below] at (6,-5) {$D$};
  \node[above left] at (8,0) {$E$};
\end{tikzpicture}
```

## Подсказка

По графику $x(t)$: перемещение $s_x = x_2 - x_1$, скорость на прямом участке $v = \dfrac{|\Delta x|}{\Delta t}$.

## Решение

На участке $CD$ координата изменилась от $5$ до $-5$~м за $2$~с:
$$v = \dfrac{|\Delta x|}{\Delta t} = \dfrac{10}{2} = 5~\dfrac{\text{м}}{\text{с}}.$$

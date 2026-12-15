---
id: fipi_oge_18D7F2
exam: ОГЭ
kim: 6
section: Механика
theme: РАВНОМЕРНОЕ ПРЯМОЛИНЕЙНОЕ ДВИЖЕНИЕ
topic: 1.1.2
level: Б
type: расчётная
answer: "30"
unit: "м"
has_image: true
author_task: false
tags: [МЕХАНИКА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 18D7F2)
---

## Условие

На рисунке представлен график зависимости проекции $v_x$ скорости тела, движущегося вдоль оси $Ox$, от времени $t$.

[[рис 1]]

Какой путь прошло тело, двигаясь равномерно?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.6cm, y=0.16cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (1,0) -- (1,10);
  \draw[brandSecondary!30] (2,0) -- (2,10);
  \draw[brandSecondary!30] (3,0) -- (3,10);
  \draw[brandSecondary!30] (4,0) -- (4,10);
  \draw[brandSecondary!30] (5,0) -- (5,10);
  \draw[brandSecondary!30] (6,0) -- (6,10);
  \draw[brandSecondary!30] (7,0) -- (7,10);
  \draw[brandSecondary!30] (8,0) -- (8,10);
  \draw[brandSecondary!30] (0,2) -- (8,2);
  \draw[brandSecondary!30] (0,4) -- (8,4);
  \draw[brandSecondary!30] (0,6) -- (8,6);
  \draw[brandSecondary!30] (0,8) -- (8,8);
  \draw[brandSecondary!30] (0,10) -- (8,10);
  \draw[-{Stealth}, thick] (0,0) -- (9.3,0) node[right] {$t$, с};
  \draw[-{Stealth}, thick] (0,0) -- (0,13.2) node[above] {$v_x$, $\frac{\text{м}}{\text{с}}$};
  \node[below] at (1,0) {$1$};
  \node[below] at (4,0) {$4$};
  \node[below] at (6,0) {$6$};
  \node[below] at (8,0) {$8$};
  \node[left] at (0,10) {$10$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary] (0,0) -- (1,10) -- (4,10) -- (6,0) -- (8,0);
  \node[above] at (1,10) {$A$};
  \node[above] at (4,10) {$B$};
  \node[above] at (6,0) {$C$};
  \node[above] at (8,0) {$D$};
\end{tikzpicture}
```

## Подсказка

Равномерному движению соответствует горизонтальный участок графика скорости.

## Решение

Равномерно тело двигалось на участке $AB$ (от $1$ до $4$~с) со скоростью $10$~м/с:
$$s = vt = 10\cdot 3 = 30~\text{м}.$$

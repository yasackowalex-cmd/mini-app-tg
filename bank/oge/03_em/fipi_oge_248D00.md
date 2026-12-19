---
id: fipi_oge_248D00
exam: ОГЭ
kim: 9
section: Электромагнитные явления
theme: ЗАКОН ОМА
topic: 3.1.2
level: Б
type: расчётная
answer: "16"
unit: "Ом"
has_image: true
author_task: false
tags: [ЭЛЕКТРОМАГНИТНЫЕ_ЯВЛЕНИЯ, ЗАКОН_ОМА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 248D00)
---

## Условие

На рисунке изображён график зависимости силы тока $I$ в проводнике от напряжения $U$ на его концах.

[[рис 1]]

Чему равно сопротивление проводника?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.17cm, y=0.6cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (4,0) -- (4,3);
  \draw[brandSecondary!30] (8,0) -- (8,3);
  \draw[brandSecondary!30] (12,0) -- (12,3);
  \draw[brandSecondary!30] (16,0) -- (16,3);
  \draw[brandSecondary!30] (20,0) -- (20,3);
  \draw[brandSecondary!30] (24,0) -- (24,3);
  \draw[brandSecondary!30] (0,1) -- (24,1);
  \draw[brandSecondary!30] (0,2) -- (24,2);
  \draw[brandSecondary!30] (0,3) -- (24,3);
  \draw[-{Stealth}, thick] (0,0) -- (26.88,0) node[right] {$U$, В};
  \draw[-{Stealth}, thick] (0,0) -- (0,3.45) node[left] {$I$, А};
  \node[below left] at (0,0) {0};
  \node[below] at (4,0) {4};
  \node[below] at (8,0) {8};
  \node[below] at (12,0) {12};
  \node[below] at (16,0) {16};
  \node[below] at (20,0) {20};
  \node[below] at (24,0) {24};
  \node[left] at (0,1) {1};
  \node[left] at (0,2) {2};
  \node[left] at (0,3) {3};
  \draw[very thick, brandPrimary] (0,0) -- (24,1.5);
\end{tikzpicture}
```

## Подсказка

Закон Ома $R = \dfrac{U}{I}$. Возьмите точку графика на пересечении линий сетки.

## Решение

По графику при $U = 16$~В сила тока $I = 1$~А.

$R = \dfrac{U}{I} = \dfrac{16}{1} = 16$~Ом.

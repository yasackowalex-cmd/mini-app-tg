---
id: fipi_oge_EB9A20
exam: ОГЭ
kim: 7
section: Механика
theme: КОЛЕБАНИЯ И ВОЛНЫ
topic: 1.4.3
level: Б
type: расчётная
answer: "14"
unit: "см"
has_image: true
author_task: false
tags: [МЕХАНИКА, ВОЛНЫ, ДЛИНА_ВОЛНЫ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание EB9A20)
---

## Условие

На рисунке показан профиль бегущей по поверхности воды волны.

[[рис 1]]

Определите длину волны.

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.11cm, y=0.55cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (7,-2) -- (7,2);
  \draw[brandSecondary!30] (14,-2) -- (14,2);
  \draw[brandSecondary!30] (21,-2) -- (21,2);
  \draw[brandSecondary!30] (28,-2) -- (28,2);
  \draw[brandSecondary!30] (35,-2) -- (35,2);
  \draw[brandSecondary!30] (42,-2) -- (42,2);
  \draw[brandSecondary!30] (49,-2) -- (49,2);
  \draw[brandSecondary!30] (0,-2) -- (49,-2);
  \draw[brandSecondary!30] (0,-1) -- (49,-1);
  \draw[brandSecondary!30] (0,0) -- (49,0);
  \draw[brandSecondary!30] (0,1) -- (49,1);
  \draw[brandSecondary!30] (0,2) -- (49,2);
  \draw[-{Stealth}, thick] (0,0) -- (54.88,0) node[right] {$x$, см};
  \draw[-{Stealth}, thick] (0,-2.3) -- (0,2.7) node[left] {$y$, см};
  \node[below] at (7,-2) {$7$};
  \node[below] at (14,-2) {$14$};
  \node[below] at (21,-2) {$21$};
  \node[below] at (28,-2) {$28$};
  \node[below] at (35,-2) {$35$};
  \node[below] at (42,-2) {$42$};
  \node[below] at (49,-2) {$49$};
  \node[left] at (0,-2) {$-2$};
  \node[left] at (0,-1) {$-1$};
  \node[left] at (0,1) {$1$};
  \node[left] at (0,2) {$2$};
  \node[left] at (0,0) {$0$};
  \draw[very thick, brandPrimary, domain=0:49, samples=160, smooth] plot (\x, {2*cos(25.7143*\x)});
\end{tikzpicture}
```

## Подсказка

Длина волны — расстояние между двумя соседними гребнями (или впадинами).

## Решение

Длина волны — расстояние между соседними гребнями: гребни при $x = 0$ и $x = 14$~см. Значит, $\lambda = 14$~см.

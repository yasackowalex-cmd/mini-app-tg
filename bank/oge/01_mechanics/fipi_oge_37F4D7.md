---
id: fipi_oge_37F4D7
exam: ОГЭ
kim: 7
section: Механика
theme: КОЛЕБАНИЯ И ВОЛНЫ
topic: 1.4.3
level: Б
type: расчётная
answer: "0,5"
unit: "Гц"
has_image: true
author_task: false
tags: [МЕХАНИКА, КОЛЕБАНИЯ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 37F4D7)
---

## Условие

На рисунке представлен график зависимости смещения груза $x$ от времени $t$ при колебаниях маятника.

[[рис 1]]

Чему равна частота колебаний маятника?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=1.0cm, y=0.15cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (0.5,-6) -- (0.5,6);
  \draw[brandSecondary!30] (1,-6) -- (1,6);
  \draw[brandSecondary!30] (1.5,-6) -- (1.5,6);
  \draw[brandSecondary!30] (2,-6) -- (2,6);
  \draw[brandSecondary!30] (2.5,-6) -- (2.5,6);
  \draw[brandSecondary!30] (3,-6) -- (3,6);
  \draw[brandSecondary!30] (3.5,-6) -- (3.5,6);
  \draw[brandSecondary!30] (4,-6) -- (4,6);
  \draw[brandSecondary!30] (4.5,-6) -- (4.5,6);
  \draw[brandSecondary!30] (5,-6) -- (5,6);
  \draw[brandSecondary!30] (0,-6) -- (5,-6);
  \draw[brandSecondary!30] (0,-3) -- (5,-3);
  \draw[brandSecondary!30] (0,0) -- (5,0);
  \draw[brandSecondary!30] (0,3) -- (5,3);
  \draw[brandSecondary!30] (0,6) -- (5,6);
  \draw[-{Stealth}, thick] (0,0) -- (5.6,0) node[right] {$t$, с};
  \draw[-{Stealth}, thick] (0,-6.9) -- (0,8.1) node[left] {$x$, см};
  \node[below] at (0.5,-6) {$0{,}5$};
  \node[below] at (1.5,-6) {$1{,}5$};
  \node[below] at (2.5,-6) {$2{,}5$};
  \node[below] at (3.5,-6) {$3{,}5$};
  \node[below] at (4.5,-6) {$4{,}5$};
  \node[left] at (0,-6) {$-6$};
  \node[left] at (0,-3) {$-3$};
  \node[left] at (0,3) {$3$};
  \node[left] at (0,6) {$6$};
  \node[left] at (0,0) {$0$};
  \draw[very thick, brandPrimary, domain=0:5, samples=160, smooth] plot (\x, {-6*sin(180*\x)});
\end{tikzpicture}
```

## Подсказка

Найдите по графику период — время одного полного колебания. Частота $\nu = \dfrac{1}{T}$.

## Решение

Соседние максимумы смещения — при $t = 1{,}5$~с и $t = 3{,}5$~с. Период $T = 2$~с.
$$\nu = \frac{1}{T} = \frac{1}{2} = 0{,}5~\text{Гц}.$$

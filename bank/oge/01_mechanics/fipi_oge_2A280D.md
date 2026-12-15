---
id: fipi_oge_2A280D
exam: ОГЭ
kim: 7
section: Механика
theme: КОЛЕБАНИЯ И ВОЛНЫ
topic: 1.4.3
level: Б
type: расчётная
answer: "0,25"
unit: "Гц"
has_image: true
author_task: false
tags: [МЕХАНИКА, КОЛЕБАНИЯ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 2A280D)
---

## Условие

На рисунке представлен график колебаний математического маятника. Какова частота этих колебаний?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.8cm, y=0.05cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (1,-20) -- (1,20);
  \draw[brandSecondary!30] (2,-20) -- (2,20);
  \draw[brandSecondary!30] (3,-20) -- (3,20);
  \draw[brandSecondary!30] (4,-20) -- (4,20);
  \draw[brandSecondary!30] (5,-20) -- (5,20);
  \draw[brandSecondary!30] (6,-20) -- (6,20);
  \draw[brandSecondary!30] (0,-20) -- (6,-20);
  \draw[brandSecondary!30] (0,-10) -- (6,-10);
  \draw[brandSecondary!30] (0,0) -- (6,0);
  \draw[brandSecondary!30] (0,10) -- (6,10);
  \draw[brandSecondary!30] (0,20) -- (6,20);
  \draw[-{Stealth}, thick] (0,0) -- (6.72,0) node[right] {$t$, с};
  \draw[-{Stealth}, thick] (0,-23) -- (0,27) node[left] {$x$, см};
  \node[below] at (1,-20) {$1$};
  \node[below] at (2,-20) {$2$};
  \node[below] at (3,-20) {$3$};
  \node[below] at (4,-20) {$4$};
  \node[below] at (5,-20) {$5$};
  \node[below] at (6,-20) {$6$};
  \node[left] at (0,-20) {$-20$};
  \node[left] at (0,-10) {$-10$};
  \node[left] at (0,10) {$10$};
  \node[left] at (0,20) {$20$};
  \node[left] at (0,0) {$0$};
  \draw[very thick, brandPrimary, domain=0:6, samples=160, smooth] plot (\x, {20*cos(90*\x)});
\end{tikzpicture}
```

## Подсказка

Найдите по графику период — время одного полного колебания. Частота $\nu = \dfrac{1}{T}$.

## Решение

Одно полное колебание: от $x = 20$~см через $-20$~см снова до $20$~см — это $t$ от $0$ до $4$~с. Период $T = 4$~с.
$$\nu = \frac{1}{T} = \frac{1}{4} = 0{,}25~\text{Гц}.$$

---
id: fipi_oge_BCE62F
exam: ОГЭ
kim: 8
section: Тепловые явления
theme: ФАЗОВЫЕ ПЕРЕХОДЫ. ВЛАЖНОСТЬ ВОЗДУХА
topic: 2.2
level: Б
type: расчётная
answer: "2"
unit: ""
has_image: true
author_task: false
tags: [ТЕПЛОВЫЕ_ЯВЛЕНИЯ, ПЛАВЛЕНИЕ, ДИАГРАММЫ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание BCE62F)
---

## Условие

На диаграмме для двух веществ приведены значения количества теплоты, необходимого для плавления $100$~г вещества, нагретого до температуры плавления. Во сколько раз удельная теплота плавления первого вещества меньше удельной теплоты плавления второго вещества?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[every node/.style={font=\small}]
  \foreach \v in {1,...,6} { \draw[brandSecondary!30] (0,{\v*0.5}) -- (3.2,{\v*0.5}); \draw (-0.08,{\v*0.5}) -- (0,{\v*0.5}); }
  \foreach \v in {1,2,...,6} \node[left] at (-0.05,{\v*0.5}) {\v};
  \draw[fill=brandPrimary!35] (0.6,0) rectangle (1.4,1.5); \draw[fill=brandPrimary!35] (1.9,0) rectangle (2.7,3);
  \draw[thick] (3.3,0) -- (0,0);
  \draw[-{Stealth}, thick] (0,0) -- (0,3.5) node[above] {$Q$, кДж};
  \node[below left] at (0,0) {0}; \node[below] at (1,0) {1}; \node[below] at (2.3,0) {2};
\end{tikzpicture}
```

## Подсказка

При одинаковой массе удельная теплота плавления пропорциональна количеству теплоты: $\lambda = \dfrac{Q}{m}$.

## Решение

Массы одинаковы, поэтому $\lambda = \dfrac{Q}{m}$ пропорциональна $Q$.

$\dfrac{\lambda_2}{\lambda_1} = \dfrac{Q_2}{Q_1} = \dfrac{6}{3} = 2$.

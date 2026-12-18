---
id: fipi_oge_9DBEAD
exam: ОГЭ
kim: 8
section: Тепловые явления
theme: АГРЕГАТНЫЕ СОСТОЯНИЯ ВЕЩЕСТВА
topic: 2.1
level: Б
type: расчётная
answer: "3"
unit: ""
has_image: true
author_task: false
tags: [ТЕПЛОВЫЕ_ЯВЛЕНИЯ, УДЕЛЬНАЯ_ТЕПЛОЁМКОСТЬ, ДИАГРАММЫ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 9DBEAD)
---

## Условие

На диаграмме для двух тел с одинаковой массой, но состоящих из разных веществ, приведены значения количества теплоты, необходимого для их нагревания на одно и то же количество градусов. Во сколько раз удельная теплоёмкость второго вещества больше удельной теплоёмкости первого вещества?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[every node/.style={font=\small}]
  \foreach \v in {1,...,10} { \draw[brandSecondary!30] (0,{\v*0.3}) -- (3.2,{\v*0.3}); \draw (-0.08,{\v*0.3}) -- (0,{\v*0.3}); }
  \foreach \v in {2,4,...,10} \node[left] at (-0.05,{\v*0.3}) {\v};
  \draw[fill=brandPrimary!35] (0.6,0) rectangle (1.4,0.9); \draw[fill=brandPrimary!35] (1.9,0) rectangle (2.7,2.7);
  \draw[thick] (3.3,0) -- (0,0);
  \draw[-{Stealth}, thick] (0,0) -- (0,3.5) node[above] {$Q$, кДж};
  \node[below left] at (0,0) {0}; \node[below] at (1,0) {1}; \node[below] at (2.3,0) {2};
\end{tikzpicture}
```

## Подсказка

При одинаковых массе и изменении температуры удельная теплоёмкость пропорциональна количеству теплоты: $c = \dfrac{Q}{m\Delta t}$.

## Решение

Массы и $\Delta t$ одинаковы, поэтому $c = \dfrac{Q}{m\Delta t}$ пропорциональна $Q$.

$\dfrac{c_2}{c_1} = \dfrac{Q_2}{Q_1} = \dfrac{9}{3} = 3$.

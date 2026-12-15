---
id: fipi_oge_E8733D
exam: ОГЭ
kim: 6
section: Механика
theme: ДАВЛЕНИЕ И СИЛА АРХИМЕДА
topic: 1.4.2
level: Б
type: расчётная
answer: "3"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА, ПЛОТНОСТЬ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание E8733D)
---

## Условие

На рисунке приведена столбчатая диаграмма. На ней представлены значения масс двух сплошных тел, имеющих одинаковый объём. Во сколько раз плотность вещества первого тела меньше плотности вещества второго тела?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=1cm, y=0.3cm, every node/.style={font=\small}]
  \foreach \y in {1,...,10} \draw[brandSecondary!30] (0,\y) -- (3,\y);
  \draw[-{Stealth}, thick] (0,0) -- (0,11.5) node[above] {$m$, кг};
  \draw[thick] (0,0) -- (3,0);
  \foreach \y in {1,...,10} \node[left] at (0,\y) {\y};
  \node[left] at (0,0) {0};
  \draw[thick, pattern=north east lines] (0.6,0) rectangle (1.2,3);
  \draw[thick, fill=brandSecondary!50] (1.6,0) rectangle (2.2,9);
  \node[below] at (0.9,0) {1};
  \node[below] at (1.9,0) {2};
\end{tikzpicture}
```

## Подсказка

$\rho = \dfrac{m}{V}$: при одинаковом объёме плотность пропорциональна массе.

## Решение

По диаграмме $m_1 = 3$~кг, $m_2 = 9$~кг. При одинаковом объёме плотность пропорциональна массе:
$$\dfrac{\rho_2}{\rho_1} = \dfrac{m_2}{m_1} = \dfrac{9}{3} = 3.$$

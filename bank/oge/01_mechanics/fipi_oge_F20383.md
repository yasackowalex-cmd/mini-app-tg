---
id: fipi_oge_F20383
exam: ОГЭ
kim: 6
section: Механика
theme: ДАВЛЕНИЕ И СИЛА АРХИМЕДА
topic: 1.4.2
level: Б
type: расчётная
answer: "2"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА, АРХИМЕД]
source: Открытый банк заданий ФИПИ, ОГЭ (задание F20383)
---

## Условие

Два шара полностью погружены в воду: шар 1 на глубину $8$~см, шар 2 на глубину $16$~см. Объём шара 1 в $2$ раза меньше объёма шара 2. Во сколько раз выталкивающая сила, действующая на шар 1, меньше выталкивающей силы, действующей на шар 2?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \fill[brandPrimary!20] (0,0) rectangle (1.6,2.8);
  \draw[thick] (0,3.1) -- (0,0) -- (1.6,0) -- (1.6,3.1);
  \draw[thick, fill=brandSecondary!30] (0.75,2.05) circle (0.33); \node[right] at (1.08,2.05) {1};
  \draw[thick, fill=brandSecondary!30] (0.75,0.75) circle (0.42); \node[right] at (1.17,0.75) {2};
\end{tikzpicture}
```

## Подсказка

Выталкивающая сила $F_A = \rho_{ж} g V$ зависит от объёма тела и плотности жидкости, но не от глубины.

## Решение

Глубина на силу Архимеда не влияет, $F_A = \rho_{в} g V \sim V$:
$$\frac{F_2}{F_1} = \frac{V_2}{V_1} = 2.$$

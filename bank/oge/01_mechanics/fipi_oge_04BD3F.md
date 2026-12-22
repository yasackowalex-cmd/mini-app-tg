---
id: fipi_oge_04BD3F
exam: ОГЭ
kim: 6
section: Механика
theme: ДАВЛЕНИЕ И СИЛА АРХИМЕДА
topic: 1.4.2
level: Б
type: расчётная
answer: "4,8"
unit: "Н"
has_image: true
author_task: false
tags: [МЕХАНИКА, АРХИМЕД]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 04BD3F)
---

## Условие

Два шара полностью погружены в воду: шар 1 на глубину $8$~см, шар 2 на глубину $20$~см. Объём шара 1 в $2$ раза больше объёма шара 2. На шар 2 действует выталкивающая сила, равная $2{,}4$~Н. Определите выталкивающую силу, действующую на шар 1.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \fill[brandPrimary!20] (0,0) rectangle (1.6,2.8);
  \draw[thick] (0,3.1) -- (0,0) -- (1.6,0) -- (1.6,3.1);
  \draw[thick, fill=brandSecondary!30] (0.75,2.0) circle (0.42); \node[right] at (1.17,2.0) {1};
  \draw[thick, fill=brandSecondary!30] (0.75,0.7) circle (0.33); \node[right] at (1.08,0.7) {2};
\end{tikzpicture}
```

## Подсказка

Выталкивающая сила $F_A = \rho_{ж} g V$ зависит от объёма тела и плотности жидкости, но не от глубины.

## Решение

Глубина на силу Архимеда не влияет, $F_A \sim V$:
$$F_1 = 2F_2 = 2\cdot 2{,}4 = 4{,}8~\text{Н}.$$

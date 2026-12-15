---
id: fipi_oge_6EE170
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
tags: [МЕХАНИКА, ДАВЛЕНИЕ_ЖИДКОСТИ, СООБЩАЮЩИЕСЯ_СОСУДЫ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 6EE170)
---

## Условие

В сообщающиеся сосуды поверх предварительно налитой воды налили четыре различные жидкости, не смешивающиеся с водой (см. рисунок). При этом уровень воды в сосудах остался одинаковым.

[[рис 1]]

Какая жидкость имеет наибольшую плотность?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \fill[brandPrimary!20] (0,0) rectangle (6.4,0.6);
  \fill[brandPrimary!20] (0.2,0.6) rectangle (0.8,1.4);
  \fill[brandSecondary!30] (0.2,1.4) rectangle (0.8,2.10);
  \draw[thick] (0.2,2.9) -- (0.2,0.6); \draw[thick] (0.8,2.9) -- (0.8,0.6);
  \node at (0.5,3.15) {1};
  \fill[brandPrimary!20] (1.8,0.6) rectangle (2.7,1.4);
  \fill[brandSecondary!30] (1.8,1.4) rectangle (2.7,1.75);
  \draw[thick] (1.8,2.9) -- (1.8,0.6); \draw[thick] (2.7,2.9) -- (2.7,0.6);
  \node at (2.25,3.15) {2};
  \fill[brandPrimary!20] (3.4,0.6) rectangle (4.1,1.4);
  \fill[brandSecondary!30] (3.4,1.4) rectangle (4.1,2.10);
  \draw[thick] (3.4,2.9) -- (3.4,0.6); \draw[thick] (4.1,2.9) -- (4.1,0.6);
  \node at (3.75,3.15) {3};
  \fill[brandPrimary!20] (5.0,0.6) rectangle (6.1,1.4);
  \fill[brandSecondary!30] (5.0,1.4) rectangle (6.1,2.45);
  \draw[thick] (5.0,2.9) -- (5.0,0.6); \draw[thick] (6.1,2.9) -- (6.1,0.6);
  \node at (5.55,3.15) {4};
  \draw[thick] (0.2,0.6) -- (0,0.6) -- (0,0) -- (6.4,0) -- (6.4,0.6) -- (6.1,0.6);
  \draw[thick] (0.8,0.6) -- (1.8,0.6);
  \draw[thick] (2.7,0.6) -- (3.4,0.6);
  \draw[thick] (4.1,0.6) -- (5.0,0.6);
  \draw[dashed] (-0.2,1.4) -- (6.6,1.4) node[right] {уровень воды};
\end{tikzpicture}
```

## Подсказка

Уровень воды во всех сосудах одинаков — значит, давление столбов жидкостей на воду одинаково: $\rho g h = \text{const}$.

## Решение

Уровень воды одинаковый, значит, столбы жидкостей давят на воду одинаково: $\rho_1 h_1 = \rho_2 h_2 = \rho_3 h_3 = \rho_4 h_4$. Чем ниже столб, тем больше плотность. Самый низкий столб у жидкости 2.

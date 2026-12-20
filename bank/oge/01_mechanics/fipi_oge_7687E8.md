---
id: fipi_oge_7687E8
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
source: Открытый банк заданий ФИПИ, ОГЭ (задание 7687E8)
---

## Условие

Шар 1 последовательно взвешивают на рычажных весах с шаром 2 и шаром 3 (рис. \textit{а} и \textit{б}). Для объёмов шаров справедливо соотношение $V_1 = V_3 < V_2$.

[[рис 1]]

Укажите номер шара, имеющего максимальную среднюю плотность.

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \fill[brandSecondary!55] (0.00,0) rectangle (3.60,0.15);
  \fill[brandSecondary!70] (0.75,0.15) rectangle (1.05,0.75);
  \draw[thick, fill=brandSecondary!35] (0.15,0.75) rectangle (1.65,0.87);
  \draw[thick, fill=brandSecondary!15] (0.90,1.19) circle (0.32);
  \node at (0.90,1.76) {\textbf{1}};
  \fill[brandSecondary!70] (2.55,0.15) rectangle (2.85,0.75);
  \draw[thick, fill=brandSecondary!35] (1.95,0.75) rectangle (3.45,0.87);
  \draw[thick, fill=brandSecondary!45] (2.70,1.37) circle (0.5);
  \node at (2.70,2.12) {\textbf{2}};
  \node at (1.80,-0.35) {\textit{а}};
  \fill[brandSecondary!55] (4.40,0) rectangle (8.00,0.15);
  \fill[brandSecondary!70] (5.15,0.15) rectangle (5.45,0.87);
  \draw[thick, fill=brandSecondary!35] (4.55,0.87) rectangle (6.05,0.99);
  \draw[thick, fill=brandSecondary!15] (5.30,1.31) circle (0.32);
  \node at (5.30,1.88) {\textbf{1}};
  \fill[brandSecondary!70] (6.95,0.15) rectangle (7.25,0.63);
  \draw[thick, fill=brandSecondary!35] (6.35,0.63) rectangle (7.85,0.75);
  \draw[thick, fill=brandSecondary!75] (7.10,1.07) circle (0.32);
  \node at (7.10,1.64) {\textbf{3}};
  \node at (6.20,-0.35) {\textit{б}};
\end{tikzpicture}
```

## Подсказка

Опустилась та чаша, на которой масса больше. Средняя плотность $\rho = \dfrac{m}{V}$: сравните массы и объёмы шаров попарно.

## Решение

На рисунке \textit{а} весы в равновесии: $m_1 = m_2$. На рисунке \textit{б} опустилась чаша с шаром 3: $m_3 > m_1$.

Шары 1 и 2 одной массы, а объём шара 2 больше: $\rho_2 < \rho_1$. Шары 1 и 3 одного объёма, а масса шара 3 больше: $\rho_3 > \rho_1$. Максимальная средняя плотность у шара 3.

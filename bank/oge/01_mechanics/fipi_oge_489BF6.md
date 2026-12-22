---
id: fipi_oge_489BF6
exam: ОГЭ
kim: 7
section: Механика
theme: ИМПУЛЬС. ЗАКОН СОХРАНЕНИЯ ИМПУЛЬСА. УДАРЫ
topic: 1.3.1
level: Б
type: расчётная
answer: "10"
unit: "кг·м/с"
has_image: true
author_task: false
tags: [МЕХАНИКА, ИМПУЛЬС, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 489BF6)
---

## Условие

Тело движется в положительном направлении оси $Ox$. На рисунке представлен график зависимости от времени $t$ для проекции $F_x$ силы, действующей на тело.

[[рис 1]]

На сколько увеличилась проекция импульса тела на ось $Ox$ в интервале времени от $0$ до $5$~с?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.35cm, y=0.5cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (5,0) -- (5,2);
  \draw[brandSecondary!30] (10,0) -- (10,2);
  \draw[brandSecondary!30] (0,1) -- (10,1);
  \draw[brandSecondary!30] (0,2) -- (10,2);
  \draw[-{Stealth}, thick] (0,0) -- (16.5,0) node[right] {$t$, с};
  \draw[-{Stealth}, thick] (0,0) -- (0,3.6) node[above] {$F_x$, Н};
  \node[below] at (5,0) {$5$};
  \node[below] at (10,0) {$10$};
  \node[left] at (0,2) {$2$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary] (0,2) -- (5,2);
  \draw[dashed] (5,2) -- (5,0);
  \draw[very thick, brandPrimary] (5,0) -- (10,0);
\end{tikzpicture}
```

## Подсказка

Второй закон Ньютона в импульсной форме: $\Delta p = F\Delta t$.

## Решение

Изменение импульса равно импульсу силы: $\Delta p_x = F_x\Delta t = 2\cdot 5 = 10~\text{кг}\cdot\text{м/с}$.

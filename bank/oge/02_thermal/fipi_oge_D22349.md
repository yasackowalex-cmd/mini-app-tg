---
id: fipi_oge_D22349
exam: ОГЭ
kim: 8
section: Тепловые явления
theme: ФАЗОВЫЕ ПЕРЕХОДЫ. ВЛАЖНОСТЬ ВОЗДУХА
topic: 2.2
level: Б
type: расчётная
answer: "200"
unit: "кДж/кг"
has_image: true
author_task: false
tags: [ТЕПЛОВЫЕ_ЯВЛЕНИЯ, ПЛАВЛЕНИЕ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание D22349)
---

## Условие

На рисунке приведён график зависимости температуры вещества массой $3$~кг от полученного им количества теплоты. В начале опыта вещество находится в кристаллическом состоянии. Какова удельная теплота плавления вещества?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.5cm, y=0.5cm, every node/.style={font=\small}]
  \draw[dashed, brandSecondary] (2,0) -- (2,3);
  \draw[dashed, brandSecondary] (4,0) -- (4,3);
  \draw[dashed, brandSecondary] (6,0) -- (6,3);
  \draw[dashed, brandSecondary] (8,0) -- (8,3);
  \draw[dashed, brandSecondary] (10,0) -- (10,4.8);
  \draw[-{Stealth}, thick] (0,0) -- (12.4,0) node[right] {$Q$, $10^5$~Дж};
  \draw[-{Stealth}, thick] (0,0) -- (0,6.6) node[left] {$t$, ${}^\circ$C};
  \draw (2,0) -- (2,-0.16) node[below] {$2$};
  \draw (4,0) -- (4,-0.16) node[below] {$4$};
  \draw (6,0) -- (6,-0.16) node[below] {$6$};
  \draw (8,0) -- (8,-0.16) node[below] {$8$};
  \draw (10,0) -- (10,-0.16) node[below] {$10$};
  \node[below left] at (0,0) {$0$};
  \draw[line width=1.2pt, brandPrimary] (0,0.3) -- (2,3) -- (8,3) -- (10,4.8);
\end{tikzpicture}
```

## Подсказка

Плавлению соответствует горизонтальный участок графика: температура не меняется. Сколько теплоты получено на этом участке? $Q = \lambda m$.

## Решение

Плавлению соответствует горизонтальный участок от $Q = 2\cdot 10^5$~Дж до $Q = 8\cdot 10^5$~Дж. На плавление затрачено $Q_\text{пл} = 6\cdot 10^5$~Дж.

$\lambda = \dfrac{Q_\text{пл}}{m} = \dfrac{6\cdot 10^5}{3} = 2\cdot 10^5~\dfrac{\text{Дж}}{\text{кг}} = 200~\dfrac{\text{кДж}}{\text{кг}}$.

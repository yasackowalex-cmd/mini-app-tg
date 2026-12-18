---
id: fipi_oge_118304
exam: ОГЭ
kim: 8
section: Тепловые явления
theme: ФАЗОВЫЕ ПЕРЕХОДЫ. ВЛАЖНОСТЬ ВОЗДУХА
topic: 2.2
level: Б
type: расчётная
answer: "750"
unit: "кДж/кг"
has_image: true
author_task: false
tags: [ТЕПЛОВЫЕ_ЯВЛЕНИЯ, ПЛАВЛЕНИЕ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 118304)
---

## Условие

На рисунке показан график зависимости температуры вещества от полученного им количества теплоты. Масса вещества равна $0{,}4$~кг. Первоначально вещество было в твёрдом состоянии. Какова удельная теплота плавления вещества?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=1.0cm, y=0.5cm, every node/.style={font=\small}]
  \draw[dashed, brandSecondary] (1,0) -- (1,3);
  \draw[dashed, brandSecondary] (2,0) -- (2,3);
  \draw[dashed, brandSecondary] (3,0) -- (3,3);
  \draw[dashed, brandSecondary] (4,0) -- (4,3);
  \draw[dashed, brandSecondary] (5,0) -- (5,4.5);
  \draw[-{Stealth}, thick] (0,0) -- (6.5,0) node[right] {$Q$, $10^5$~Дж};
  \draw[-{Stealth}, thick] (0,0) -- (0,6.9) node[left] {$t$, ${}^\circ$C};
  \draw (1,0) -- (1,-0.16) node[below] {$1$};
  \draw (2,0) -- (2,-0.16) node[below] {$2$};
  \draw (3,0) -- (3,-0.16) node[below] {$3$};
  \draw (4,0) -- (4,-0.16) node[below] {$4$};
  \draw (5,0) -- (5,-0.16) node[below] {$5$};
  \node[below left] at (0,0) {$0$};
  \draw[line width=1.2pt, brandPrimary] (0,1.6) -- (1,3) -- (4,3) -- (5,4.5) -- (5.4,5.1);
\end{tikzpicture}
```

## Подсказка

Плавлению соответствует горизонтальный участок графика: температура не меняется. Сколько теплоты получено на этом участке? $Q = \lambda m$.

## Решение

Плавлению соответствует горизонтальный участок от $Q = 1\cdot 10^5$~Дж до $Q = 4\cdot 10^5$~Дж. На плавление затрачено $Q_\text{пл} = 4\cdot 10^5 - 1\cdot 10^5 = 3\cdot 10^5$~Дж.

$\lambda = \dfrac{Q_\text{пл}}{m} = \dfrac{3\cdot 10^5}{0{,}4} = 7{,}5\cdot 10^5~\dfrac{\text{Дж}}{\text{кг}} = 750~\dfrac{\text{кДж}}{\text{кг}}$.

---
id: fipi_oge_34AF72
exam: ОГЭ
kim: 8
section: Тепловые явления
theme: АГРЕГАТНЫЕ СОСТОЯНИЯ ВЕЩЕСТВА
topic: 2.1
level: Б
type: расчётная
answer: "84"
unit: "кДж"
has_image: true
author_task: false
tags: [ТЕПЛОВЫЕ_ЯВЛЕНИЯ, КОЛИЧЕСТВО_ТЕПЛОТЫ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 34AF72)
---

## Условие

Зависимость температуры $1$~кг воды от времени при непрерывном охлаждении представлена на графике. Какое количество теплоты выделилось при охлаждении воды до температуры замерзания?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.11cm, y=0.06cm, every node/.style={font=\small}]
  \draw[-{Stealth}, thick] (0,0) -- (70.2,0) node[right] {$\tau$, мин};
  \draw[-{Stealth}, thick] (0,-23.3) -- (0,31.7) node[left] {$t$, ${}^\circ$C};
  \draw (10,0) -- (10,-1.33) node[below] {$10$};
  \draw (20,0) -- (20,-1.33) node[below] {$20$};
  \draw (30,0) -- (30,-1.33) node[below] {$30$};
  \draw (40,0) -- (40,-1.33) node[below] {$40$};
  \draw (60,0) -- (60,-1.33) node[below] {$60$};
  \node[left] at (0,-20) {$-20$};
  \node[left] at (0,20) {$20$};
  \node[above left] at (0,0) {$0$};
  \foreach \x in {5,15,...,55} \draw (\x,0) -- (\x,-1.3);
  \draw[dashed, brandSecondary] (0,-20) -- (55,-20) (55,0) -- (55,-20);
  \draw[line width=1.2pt, brandPrimary] (0,20) -- (10,0) -- (50,0) -- (55,-20);
\end{tikzpicture}
```

## Подсказка

Какой участок графика — охлаждение воды? На сколько градусов она остыла? $Q = cm\Delta t$.

## Решение

Вода охлаждается от $20~^\circ\text{C}$ до $0~^\circ\text{C}$ (первый участок). Удельная теплоёмкость воды $c = 4200~\dfrac{\text{Дж}}{\text{кг}\cdot{}^\circ\text{C}}$.

$Q = cm\Delta t = 4200\cdot 1\cdot 20 = 84\,000~\text{Дж} = 84$~кДж.

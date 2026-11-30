---
id: fipi_ED9C80
exam: ЕГЭ
kim: 8
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: Б
type: расчётная
answer: "3"
unit: "кДж"
has_image: true
author_task: false
tags: [МКТ, ТЕРМОДИНАМИКА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание ED9C80)
---

## Условие

На $pT$-диаграмме показан процесс изменения состояния $1$~моль одноатомного идеального газа. Газ в этом процессе получил количество теплоты, равное $3$~кДж. Определите работу, совершённую газом.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=0.6, every node/.style={font=\small}]
  \draw[xstep=1, ystep=1, gray!45, thin] (0,0) grid (4,4);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (4.8,0) node[below] {$T$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,4.9) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.6 with {\arrow{Stealth[scale=1.0]}}}] (3,4) -- (3,1);
  \fill (3,4) circle (1.2pt); \node[above right] at (3,4) {1};
  \fill (3,1) circle (1.2pt); \node[below right] at (3,1) {2};
\end{tikzpicture}
```

## Подсказка

Первый закон термодинамики: $Q = \Delta U + A$. При изохорном процессе $A = 0$, при изотермическом $\Delta U = 0$.

## Решение

Температура не меняется, процесс изотермический. Внутренняя энергия идеального газа зависит только от температуры, поэтому $\Delta U = 0$.

По первому закону термодинамики $Q = \Delta U + A$, откуда

$$A = Q = 3~\text{кДж}.$$

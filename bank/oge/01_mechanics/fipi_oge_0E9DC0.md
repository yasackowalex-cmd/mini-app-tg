---
id: fipi_oge_0E9DC0
exam: ОГЭ
kim: 6
section: Механика
theme: ДВИЖЕНИЕ ПО ОКРУЖНОСТИ
topic: 1.1.4
level: Б
type: расчётная
answer: "4"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА, ДВИЖЕНИЕ_ПО_ОКРУЖНОСТИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 0E9DC0)
---

## Условие

Тело равномерно движется по окружности вокруг точки $O$. Какая из стрелок — 1, 2, 3 или 4 — указывает направление ускорения этого тела в точке $A$?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \draw[thick] (0,0) circle (1.4);
  \fill (0,0) circle (1.5pt) node[below left] {$O$};
  \fill (1.4,0) circle (1.5pt) node[above right] {$A$};
  \draw[Fvec] (1.4,0) -- (2.2,0) node[right] {1};
  \draw[Fvec] (1.4,0) -- (1.4,-0.8) node[below] {2};
  \draw[Fvec] (1.4,0) -- (0.85,-0.55) node[below left] {3};
  \draw[Fvec] (1.4,0) -- (0.6,0) node[above] {4};
  \draw[thick, -{Stealth}] (-1.65,0.4) arc[start angle=166, end angle=125, radius=1.7];
\end{tikzpicture}
```

## Подсказка

Скорость по модулю не меняется. Куда направлено ускорение при равномерном движении по окружности?

## Решение

При равномерном движении по окружности ускорение центростремительное: оно направлено к центру окружности $O$ — стрелка 4.

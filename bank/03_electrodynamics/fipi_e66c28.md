---
id: fipi_e66c28
exam: ЕГЭ
kim: 11
section: Электродинамика
theme: ЗАКОН ОМА ДЛЯ УЧАСТКА ЦЕПИ. УДЕЛЬНОЕ СОПРОТИВЛЕНИЕ
topic: 3.1.4
level: Б
type: расчётная
answer: "0,5"
unit: "А"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ПОСТОЯННЫЙ_ТОК]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание e66c28)
---

## Условие

По проводнику течёт постоянный электрический ток. Заряд, проходящий через поперечное сечение проводника, растёт с течением времени согласно представленному графику (см. рисунок). Определите силу тока в проводнике.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.45cm, y=0.6cm, every node/.style={font=\footnotesize}]
    \draw[xstep=2, ystep=1, gray!30, thin] (0,0) grid (8,4);
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (10.4,0) node[right] {$t, \text{ с}$};
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (0,5.2) node[above] {$q, \text{ Кл}$};
    \node[left] at (0,1) {$1$};
    \node[left] at (0,2) {$2$};
    \node[left] at (0,3) {$3$};
    \node[left] at (0,4) {$4$};
    \node[below left] at (0,0) {$0$};
    \node[below] at (2,0) {$2$};
    \node[below] at (4,0) {$4$};
    \node[below] at (6,0) {$6$};
    \node[below] at (8,0) {$8$};
    \draw[ultra thick, brandPrimary] (0,0) -- (7,3.5);
\end{tikzpicture}
```

## Подсказка

Сила тока $I = \dfrac{q}{t}$: возьмите на графике удобную точку.

## Решение

По графику за $t = 6$~с прошёл заряд $q = 3$~Кл:
$$I = \frac{q}{t} = \frac{3}{6} = 0{,}5~\text{А}.$$

---
id: fipi_30BB4c
exam: ЕГЭ
kim: 11
section: Электродинамика
theme: ЗАКОН ОМА ДЛЯ УЧАСТКА ЦЕПИ. УДЕЛЬНОЕ СОПРОТИВЛЕНИЕ
topic: 3.1.4
level: Б
type: расчётная
answer: "0,2"
unit: "А"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ПОСТОЯННЫЙ_ТОК]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 30BB4c)
---

## Условие

По проводнику течёт постоянный электрический ток. Величина заряда, прошедшего через поперечное сечение проводника, возрастает с течением времени согласно графику (см. рисунок). Определите силу тока в проводнике.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.8cm, y=3.5cm, every node/.style={font=\footnotesize}]
    \draw[xstep=1, ystep=0.2, gray!30, thin] (0,0) grid (3,0.8);
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (4.2,0) node[right] {$t, \text{ с}$};
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (0,1.04) node[above] {$q, \text{ Кл}$};
    \node[left] at (0,0.2) {$0{,}2$};
    \node[left] at (0,0.4) {$0{,}4$};
    \node[left] at (0,0.6) {$0{,}6$};
    \node[left] at (0,0.8) {$0{,}8$};
    \node[below left] at (0,0) {$0$};
    \node[below] at (1,0) {$1$};
    \node[below] at (2,0) {$2$};
    \node[below] at (3,0) {$3$};
    \node[below] at (4,0) {$4$};
    \draw[ultra thick, brandPrimary] (0,0) -- (3,0.6);
\end{tikzpicture}
```

## Подсказка

Сила тока $I = \dfrac{q}{t}$: возьмите на графике удобную точку.

## Решение

По графику за $t = 3$~с прошёл заряд $q = 0{,}6$~Кл:
$$I = \frac{q}{t} = \frac{0{,}6}{3} = 0{,}2~\text{А}.$$

---
id: fipi_567FA0
exam: ЕГЭ
kim: 12
section: Электродинамика
theme: МАГНИТНЫЙ ПОТОК. ЭЛЕКТРОМАГНИТНАЯ ИНДУКЦИЯ. САМОИНДУКЦИЯ
topic: 3.2.2
level: Б
type: расчётная
answer: "4"
unit: "мВ"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ИНДУКЦИЯ, САМОИНДУКЦИЯ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 567FA0)
---

## Условие

На рисунке показан график зависимости силы тока $I$, протекающего в катушке с индуктивностью $4$~мГн, от времени $t$. Определите модуль ЭДС самоиндукции в промежутке времени от $1$ до $3$~с.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.45cm, y=0.5cm, every node/.style={font=\footnotesize}]
    \draw[xstep=1, ystep=1, gray!30, thin] (0,-2) grid (8,3);
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (9.2,0) node[right] {$t, \text{ с}$};
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,-2) -- (0,4.2) node[above] {$I, \text{ А}$};
    \node[left] at (0,-2) {$-2$};
    \node[left] at (0,-1) {$-1$};
    \node[left] at (0,1) {$1$};
    \node[left] at (0,2) {$2$};
    \node[left] at (0,3) {$3$};
    \node[left] at (0,0) {$0$};
    \node[below] at (1,0) {$1$};
    \node[below] at (2,0) {$2$};
    \node[below] at (3,0) {$3$};
    \node[below] at (4,0) {$4$};
    \node[below] at (5,0) {$5$};
    \node[below] at (6,0) {$6$};
    \node[below] at (7,0) {$7$};
    \node[below] at (8,0) {$8$};
    \draw[ultra thick, brandPrimary] (0,-2) -- (1,3) -- (3,1) -- (5,1) -- (8,0);
\end{tikzpicture}
```

## Подсказка

ЭДС самоиндукции $|\mathcal{E}_\text{si}| = L\left|\dfrac{\Delta I}{\Delta t}\right|$, изменение тока возьмите по графику.

## Решение

С $1$ до $3$~с сила тока уменьшается от $3$ до $1$~А:
$$|\mathcal{E}_\text{si}| = L\frac{|\Delta I|}{\Delta t} = 4\cdot 10^{-3}\cdot\frac{2}{2} = 4\cdot 10^{-3}~\text{В} = 4~\text{мВ}.$$

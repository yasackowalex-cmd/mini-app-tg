---
id: fipi_31DAF4
exam: ЕГЭ
kim: 12
section: Электродинамика
theme: МАГНИТНЫЙ ПОТОК. ЭЛЕКТРОМАГНИТНАЯ ИНДУКЦИЯ. САМОИНДУКЦИЯ
topic: 3.2.2
level: Б
type: расчётная
answer: "6"
unit: "мкВ"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ИНДУКЦИЯ, САМОИНДУКЦИЯ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 31DAF4)
---

## Условие

На рисунке приведён график зависимости силы тока от времени в электрической цепи, содержащей катушку, индуктивность которой равна $1$~мГн. Определите модуль ЭДС самоиндукции в интервале от $0$ до $5$~с.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.13cm, y=0.06cm, every node/.style={font=\footnotesize}]
    \draw[xstep=5, ystep=10, gray!30, thin] (0,0) grid (20,30);
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (26,0) node[right] {$t, \text{ с}$};
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (0,42) node[above] {$I, \text{ мА}$};
    \node[left] at (0,10) {$10$};
    \node[left] at (0,20) {$20$};
    \node[left] at (0,30) {$30$};
    \node[below left] at (0,0) {$0$};
    \node[below] at (5,0) {$5$};
    \node[below] at (10,0) {$10$};
    \node[below] at (15,0) {$15$};
    \node[below] at (20,0) {$20$};
    \draw[ultra thick, brandPrimary] (0,0) -- (5,30) -- (10,20) -- (15,20) -- (20,0);
\end{tikzpicture}
```

## Подсказка

ЭДС самоиндукции $|\mathcal{E}_\text{si}| = L\left|\dfrac{\Delta I}{\Delta t}\right|$, изменение тока возьмите по графику.

## Решение

С $0$ до $5$~с сила тока возрастает от $0$ до $30$~мА:
$$|\mathcal{E}_\text{si}| = L\frac{\Delta I}{\Delta t} = 10^{-3}\cdot\frac{30\cdot 10^{-3}}{5} = 6\cdot 10^{-6}~\text{В} = 6~\text{мкВ}.$$

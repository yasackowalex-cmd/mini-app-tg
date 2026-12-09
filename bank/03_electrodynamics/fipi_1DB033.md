---
id: fipi_1DB033
exam: ЕГЭ
kim: 12
section: Электродинамика
theme: МАГНИТНЫЙ ПОТОК. ЭЛЕКТРОМАГНИТНАЯ ИНДУКЦИЯ. САМОИНДУКЦИЯ
topic: 3.2.2
level: Б
type: расчётная
answer: "2"
unit: "мкВ"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ИНДУКЦИЯ, САМОИНДУКЦИЯ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 1DB033)
---

## Условие

На рисунке приведён график зависимости силы тока $I$ от времени $t$ в электрической цепи, содержащей катушку, индуктивность которой $1$~мГн. Определите модуль ЭДС самоиндукции в катушке в интервале времени от $5$ до $10$~с.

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

С $5$ до $10$~с сила тока уменьшается от $30$ до $20$~мА:
$$|\mathcal{E}_\text{si}| = L\frac{|\Delta I|}{\Delta t} = 10^{-3}\cdot\frac{10\cdot 10^{-3}}{5} = 2\cdot 10^{-6}~\text{В} = 2~\text{мкВ}.$$

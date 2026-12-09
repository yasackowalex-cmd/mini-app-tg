---
id: fipi_0c01c8
exam: ЕГЭ
kim: 12
section: Электродинамика
theme: МАГНИТНЫЙ ПОТОК. ЭЛЕКТРОМАГНИТНАЯ ИНДУКЦИЯ. САМОИНДУКЦИЯ
topic: 3.2.2
level: Б
type: расчётная
answer: "22,5"
unit: "мкВ"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ИНДУКЦИЯ, САМОИНДУКЦИЯ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 0c01c8)
---

## Условие

На рисунке приведён график зависимости силы тока $I$ от времени $t$ в электрической цепи, индуктивность которой равна $3$~мГн. Определите модуль ЭДС самоиндукции, возникающей в цепи в интервале времени от $0$ до $4$~с.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.3cm, y=0.06cm, every node/.style={font=\footnotesize}]
    \draw[xstep=2, ystep=10, gray!30, thin] (0,0) grid (8,30);
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (10.4,0) node[right] {$t, \text{ с}$};
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (0,42) node[above] {$I, \text{ мА}$};
    \node[left] at (0,10) {$10$};
    \node[left] at (0,20) {$20$};
    \node[left] at (0,30) {$30$};
    \node[below left] at (0,0) {$0$};
    \node[below] at (2,0) {$2$};
    \node[below] at (4,0) {$4$};
    \node[below] at (6,0) {$6$};
    \node[below] at (8,0) {$8$};
    \draw[ultra thick, brandPrimary] (0,0) -- (4,30) -- (8,30);
\end{tikzpicture}
```

## Подсказка

ЭДС самоиндукции $|\mathcal{E}_\text{si}| = L\left|\dfrac{\Delta I}{\Delta t}\right|$, изменение тока возьмите по графику.

## Решение

С $0$ до $4$~с сила тока возрастает от $0$ до $30$~мА:
$$|\mathcal{E}_\text{si}| = L\frac{\Delta I}{\Delta t} = 3\cdot 10^{-3}\cdot\frac{30\cdot 10^{-3}}{4} = 22{,}5\cdot 10^{-6}~\text{В} = 22{,}5~\text{мкВ}.$$

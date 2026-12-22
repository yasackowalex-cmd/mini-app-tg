---
id: fipi_0C5C8C
exam: ЕГЭ
kim: 12
section: Электродинамика
theme: МАГНИТНЫЙ ПОТОК. ЭЛЕКТРОМАГНИТНАЯ ИНДУКЦИЯ. САМОИНДУКЦИЯ
topic: 3.2.2
level: Б
type: расчётная
answer: "0,1"
unit: "В"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ИНДУКЦИЯ, САМОИНДУКЦИЯ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 0C5C8C)
---

## Условие

На рисунке приведён график зависимости силы тока $I$ в катушке от времени $t$. Индуктивность катушки равна $0{,}8$~Гн. Определите модуль ЭДС самоиндукции в промежутке времени от $1$ до $5$~с.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.4cm, y=2.0cm, every node/.style={font=\footnotesize}]
    \draw[xstep=1, ystep=0.25, gray!30, thin] (0,0) grid (8,1);
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (9.2,0) node[right] {$t, \text{ с}$};
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (0,1.3) node[above] {$I, \text{ А}$};
    \node[left] at (0,0.25) {$0{,}25$};
    \node[left] at (0,0.5) {$0{,}5$};
    \node[left] at (0,0.75) {$0{,}75$};
    \node[left] at (0,1) {$1$};
    \node[below left] at (0,0) {$0$};
    \node[below] at (1,0) {$1$};
    \node[below] at (2,0) {$2$};
    \node[below] at (3,0) {$3$};
    \node[below] at (4,0) {$4$};
    \node[below] at (5,0) {$5$};
    \node[below] at (6,0) {$6$};
    \node[below] at (7,0) {$7$};
    \node[below] at (8,0) {$8$};
    \draw[ultra thick, brandPrimary] (0,0) -- (1,0.5) -- (5,1) -- (6,1) -- (8,0);
\end{tikzpicture}
```

## Подсказка

ЭДС самоиндукции $|\mathcal{E}_\text{si}| = L\left|\dfrac{\Delta I}{\Delta t}\right|$, изменение тока возьмите по графику.

## Решение

С $1$ до $5$~с сила тока равномерно возрастает от $0{,}5$ до $1$~А:
$$|\mathcal{E}_\text{si}| = L\frac{\Delta I}{\Delta t} = 0{,}8\cdot\frac{0{,}5}{4} = 0{,}1~\text{В}.$$

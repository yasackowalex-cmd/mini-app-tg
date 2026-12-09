---
id: fipi_9FB8B0
exam: ЕГЭ
kim: 12
section: Электродинамика
theme: МАГНИТНЫЙ ПОТОК. ЭЛЕКТРОМАГНИТНАЯ ИНДУКЦИЯ. САМОИНДУКЦИЯ
topic: 3.2.2
level: Б
type: расчётная
answer: "6"
unit: "В"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ИНДУКЦИЯ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 9FB8B0)
---

## Условие

На рисунке показан график зависимости магнитного потока $\Phi$, пронизывающего контур, от времени $t$. Найдите модуль ЭДС индукции в контуре в промежутке времени от $2$ до $4$~с.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.32cm, y=0.17cm, every node/.style={font=\footnotesize}]
    \draw[xstep=2, ystep=2, gray!30, thin] (0,-8) grid (10,8);
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (12.4,0) node[right] {$t, \text{ с}$};
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,-8) -- (0,10.4) node[above] {$\Phi, \text{ Вб}$};
    \node[left] at (0,-8) {$-8$};
    \node[left] at (0,-4) {$-4$};
    \node[left] at (0,4) {$4$};
    \node[left] at (0,8) {$8$};
    \node[left] at (0,0) {$0$};
    \node[below] at (2,0) {$2$};
    \node[below] at (4,0) {$4$};
    \node[below] at (6,0) {$6$};
    \node[below] at (8,0) {$8$};
    \node[below] at (10,0) {$10$};
    \draw[ultra thick, brandPrimary] (0,4) -- (2,4) -- (4,-8) -- (6,0) -- (10,4);
\end{tikzpicture}
```

## Подсказка

Закон электромагнитной индукции: $|\mathcal{E}_i| = \dfrac{|\Delta\Phi|}{\Delta t}$.

## Решение

С $2$ до $4$~с поток меняется от $4$ до $-8$~Вб, $|\Delta\Phi| = 12$~Вб:
$$|\mathcal{E}_i| = \frac{|\Delta\Phi|}{\Delta t} = \frac{12}{2} = 6~\text{В}.$$

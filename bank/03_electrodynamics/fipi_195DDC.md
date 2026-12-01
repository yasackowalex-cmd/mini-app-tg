---
id: fipi_195DDC
exam: ЕГЭ
kim: 11
section: Электродинамика
theme: ЗАКОН ОМА ДЛЯ УЧАСТКА ЦЕПИ. УДЕЛЬНОЕ СОПРОТИВЛЕНИЕ
topic: 3.1.4
level: Б
type: расчётная
answer: "100"
unit: "Ом"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ПОСТОЯННЫЙ_ТОК]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 195DDC)
---

## Условие

На рисунке показан график зависимости силы тока, протекающего в резисторе, от напряжения на его концах. Определите сопротивление резистора.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.8cm, y=60cm, every node/.style={font=\footnotesize}]
    \draw[xstep=1, ystep=0.01, gray!30, thin] (0,0) grid (4,0.04);
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (5.2,0) node[right] {$U, \text{ В}$};
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (0,0.052) node[above] {$I, \text{ А}$};
    \node[left] at (0,0.01) {$0{,}01$};
    \node[left] at (0,0.02) {$0{,}02$};
    \node[left] at (0,0.03) {$0{,}03$};
    \node[left] at (0,0.04) {$0{,}04$};
    \node[below left] at (0,0) {$0$};
    \node[below] at (1,0) {$1$};
    \node[below] at (2,0) {$2$};
    \node[below] at (3,0) {$3$};
    \node[below] at (4,0) {$4$};
    \node[below] at (5,0) {$5$};
    \draw[ultra thick, brandPrimary] (0,0) -- (4,0.04);
\end{tikzpicture}
```

## Подсказка

По закону Ома $R = \dfrac{U}{I}$: возьмите на графике точку, через которую прямая проходит точно.

## Решение

По графику при $U = 3$~В сила тока $I = 0{,}03$~А:
$$R = \frac{U}{I} = \frac{3}{0{,}03} = 100~\text{Ом}.$$

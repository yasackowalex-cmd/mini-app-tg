---
id: fipi_De83D5
exam: ЕГЭ
kim: 12
section: Электродинамика
theme: РАБОТА И МОЩНОСТЬ ТОКА. ЗАКОН ДЖОУЛЯ — ЛЕНЦА
topic: 3.1.6
level: Б
type: расчётная
answer: "30"
unit: "Вт"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ПОСТОЯННЫЙ_ТОК]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание De83D5)
---

## Условие

На рисунке показан график зависимости силы тока в лампе накаливания от напряжения на её клеммах. Определите мощность тока в лампе при силе тока, равной $1{,}5$~А.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.13cm, y=1.2cm, every node/.style={font=\footnotesize}]
    \draw[xstep=5, ystep=0.5, gray!30, thin] (0,0) grid (35,2.5);
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (41,0) node[right] {$U, \text{ В}$};
    \draw[-{Stealth[scale=0.8]}, black, thick] (0,0) -- (0,3.1) node[above] {$I, \text{ А}$};
    \node[left] at (0,0.5) {$0{,}5$};
    \node[left] at (0,1) {$1$};
    \node[left] at (0,1.5) {$1{,}5$};
    \node[left] at (0,2) {$2$};
    \node[below left] at (0,0) {$0$};
    \node[below] at (10,0) {$10$};
    \node[below] at (20,0) {$20$};
    \node[below] at (30,0) {$30$};
    \draw[ultra thick, brandPrimary] (0,0);
    \draw[ultra thick, brandPrimary] plot[smooth] coordinates {(0,0) (5,0.6) (10,0.97) (15,1.26) (20,1.5) (25,1.7) (30,1.86) (35,2)};
    \draw[dashed, thin] (0,1.5) -- (20,1.5) -- (20,0);
\end{tikzpicture}
```

## Подсказка

Найдите по графику напряжение при данной силе тока; мощность $P = UI$.

## Решение

По графику силе тока $I = 1{,}5$~А соответствует напряжение $U = 20$~В. Мощность тока
$$P = UI = 20 \cdot 1{,}5 = 30~\text{Вт}.$$

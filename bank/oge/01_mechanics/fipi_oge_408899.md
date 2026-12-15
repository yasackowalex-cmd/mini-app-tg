---
id: fipi_oge_408899
exam: ОГЭ
kim: 7
section: Механика
theme: ИМПУЛЬС. ЗАКОН СОХРАНЕНИЯ ИМПУЛЬСА. УДАРЫ
topic: 1.3.1
level: Б
type: расчётная
answer: "5"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА, ИМПУЛЬС, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 408899)
---

## Условие

На рисунке представлен график зависимости скорости тела от времени.

[[рис 1]]

Во сколько раз увеличится модуль импульса тела за первые $4$~с?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.6cm, y=1.0cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (1,0) -- (1,2.5);
  \draw[brandSecondary!30] (2,0) -- (2,2.5);
  \draw[brandSecondary!30] (3,0) -- (3,2.5);
  \draw[brandSecondary!30] (4,0) -- (4,2.5);
  \draw[brandSecondary!30] (0,0.5) -- (4.4,0.5);
  \draw[brandSecondary!30] (0,1) -- (4.4,1);
  \draw[brandSecondary!30] (0,1.5) -- (4.4,1.5);
  \draw[brandSecondary!30] (0,2) -- (4.4,2);
  \draw[brandSecondary!30] (0,2.5) -- (4.4,2.5);
  \draw[-{Stealth}, thick] (0,0) -- (5.7,0) node[right] {$t$, с};
  \draw[-{Stealth}, thick] (0,0) -- (0,3.3) node[above] {$v$, $\frac{\text{м}}{\text{с}}$};
  \node[below] at (1,0) {$1$};
  \node[below] at (2,0) {$2$};
  \node[below] at (3,0) {$3$};
  \node[below] at (4,0) {$4$};
  \node[left] at (0,0.5) {$0{,}5$};
  \node[left] at (0,1) {$1$};
  \node[left] at (0,1.5) {$1{,}5$};
  \node[left] at (0,2) {$2$};
  \node[left] at (0,2.5) {$2{,}5$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary] (0,0.5) -- (4.4,2.7);
\end{tikzpicture}
```

## Подсказка

Скорость найдите по графику в нужные моменты времени. Импульс $p = mv$.

## Решение

По графику $v(0) = 0{,}5$~м/с, $v(4) = 2{,}5$~м/с. Импульс $p = mv$ пропорционален скорости:
$$\dfrac{p_2}{p_1} = \dfrac{2{,}5}{0{,}5} = 5.$$

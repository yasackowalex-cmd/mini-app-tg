---
id: fipi_oge_1754BE
exam: ОГЭ
kim: 7
section: Механика
theme: МЕХАНИЧЕСКАЯ ЭНЕРГИЯ. ЗАКОН СОХРАНЕНИЯ ЭНЕРГИИ
topic: 1.3.3
level: Б
type: расчётная
answer: "4"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА, КИН_ЭНЕРГИЯ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 1754BE)
---

## Условие

На рисунке представлен график зависимости скорости тела от времени.

[[рис 1]]

Во сколько раз увеличится кинетическая энергия тела за первую секунду?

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

Скорость найдите по графику в нужные моменты времени. $E_k = \dfrac{mv^2}{2}$.

## Решение

По графику $v(0) = 0{,}5$~м/с, $v(1) = 1$~м/с. Кинетическая энергия пропорциональна квадрату скорости:
$$\dfrac{E_2}{E_1} = \left(\dfrac{1}{0{,}5}\right)^2 = 4.$$

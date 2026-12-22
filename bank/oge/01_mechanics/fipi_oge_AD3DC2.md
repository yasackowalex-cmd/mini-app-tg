---
id: fipi_oge_AD3DC2
exam: ОГЭ
kim: 7
section: Механика
theme: МЕХАНИЧЕСКАЯ ЭНЕРГИЯ. ЗАКОН СОХРАНЕНИЯ ЭНЕРГИИ
topic: 1.3.3
level: Б
type: расчётная
answer: "25"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА, КИН_ЭНЕРГИЯ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание AD3DC2)
---

## Условие

На рисунке представлен график зависимости скорости $v$ велосипедиста от времени $t$.

[[рис 1]]

Во сколько раз увеличилась кинетическая энергия велосипедиста за первые $4$~с движения?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.6cm, y=0.5cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (1,0) -- (1,5);
  \draw[brandSecondary!30] (2,0) -- (2,5);
  \draw[brandSecondary!30] (3,0) -- (3,5);
  \draw[brandSecondary!30] (4,0) -- (4,5);
  \draw[brandSecondary!30] (0,1) -- (4.3,1);
  \draw[brandSecondary!30] (0,2) -- (4.3,2);
  \draw[brandSecondary!30] (0,3) -- (4.3,3);
  \draw[brandSecondary!30] (0,4) -- (4.3,4);
  \draw[brandSecondary!30] (0,5) -- (4.3,5);
  \draw[-{Stealth}, thick] (0,0) -- (5.6,0) node[right] {$t$, с};
  \draw[-{Stealth}, thick] (0,0) -- (0,6.6) node[above] {$v$, $\frac{\text{м}}{\text{с}}$};
  \node[below] at (1,0) {$1$};
  \node[below] at (2,0) {$2$};
  \node[below] at (3,0) {$3$};
  \node[below] at (4,0) {$4$};
  \node[left] at (0,1) {$1$};
  \node[left] at (0,2) {$2$};
  \node[left] at (0,3) {$3$};
  \node[left] at (0,4) {$4$};
  \node[left] at (0,5) {$5$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary] (0,1) -- (4.3,5.3);
\end{tikzpicture}
```

## Подсказка

Скорость найдите по графику в нужные моменты времени. $E_k = \dfrac{mv^2}{2}$.

## Решение

$v(0) = 1$~м/с, $v(4) = 5$~м/с.
$$\dfrac{E_2}{E_1} = \left(\dfrac{5}{1}\right)^2 = 25.$$

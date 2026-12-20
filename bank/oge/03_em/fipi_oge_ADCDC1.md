---
id: fipi_oge_ADCDC1
exam: ОГЭ
kim: 20
section: Электромагнитные явления
theme: ЗАКОН ОМА
topic: 3.1.2
level: П
type: расчётная (часть 2)
answer: "2,5"
unit: "м"
has_image: true
author_task: false
tags: [ЭЛЕКТРОМАГНИТНЫЕ_ЯВЛЕНИЯ, СОПРОТИВЛЕНИЕ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание ADCDC1)
---

## Условие

Меняя электрическое напряжение на участке цепи, состоящем из никелинового проводника с площадью поперечного сечения $0{,}2~\text{мм}^2$, ученик по полученным данным построил график зависимости силы тока от напряжения. Чему равна длина проводника?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.25cm, y=2.0cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (3,0) -- (3,1.8);
  \draw[brandSecondary!30] (6,0) -- (6,1.8);
  \draw[brandSecondary!30] (9,0) -- (9,1.8);
  \draw[brandSecondary!30] (12,0) -- (12,1.8);
  \draw[brandSecondary!30] (15,0) -- (15,1.8);
  \draw[brandSecondary!30] (0,0.3) -- (15,0.3);
  \draw[brandSecondary!30] (0,0.6) -- (15,0.6);
  \draw[brandSecondary!30] (0,0.9) -- (15,0.9);
  \draw[brandSecondary!30] (0,1.2) -- (15,1.2);
  \draw[brandSecondary!30] (0,1.5) -- (15,1.5);
  \draw[brandSecondary!30] (0,1.8) -- (15,1.8);
  \draw[-{Stealth}, thick] (0,0) -- (16.8,0) node[right] {$U$, В};
  \draw[-{Stealth}, thick] (0,0) -- (0,2.07) node[left] {$I$, А};
  \node[below left] at (0,0) {0};
  \node[below] at (3,0) {3};
  \node[below] at (9,0) {9};
  \node[below] at (15,0) {15};
  \node[left] at (0,0.6) {0,6};
  \node[left] at (0,1.2) {1,2};
  \node[left] at (0,1.8) {1,8};
  \draw[very thick, brandPrimary] (0,0) -- (9,1.8);
\end{tikzpicture}
```

## Подсказка

По графику найдите сопротивление $R = \dfrac{U}{I}$, затем длину из $R = \dfrac{\rho l}{S}$. Удельное сопротивление возьмите из таблицы.

## Решение

Дано: $S = 0{,}2~\text{мм}^2$, $\rho = 0{,}4~\dfrac{\text{Ом}\cdot\text{мм}^2}{\text{м}}$. Найти $l$.

1. По графику при $U = 9$~В сила тока $I = 1{,}8$~А, значит $R = \dfrac{U}{I} = \dfrac{9}{1{,}8} = 5$~Ом.

2. Из $R = \dfrac{\rho l}{S}$: $l = \dfrac{RS}{\rho} = \dfrac{5\cdot 0{,}2}{0{,}4} = 2{,}5$~м.

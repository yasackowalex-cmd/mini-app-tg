---
id: fipi_oge_6276F7
exam: ОГЭ
kim: 20
section: Электромагнитные явления
theme: ЗАКОН ОМА
topic: 3.1.2
level: П
type: расчётная (часть 2)
answer: "5"
unit: "м"
has_image: true
author_task: false
tags: [ЭЛЕКТРОМАГНИТНЫЕ_ЯВЛЕНИЯ, СОПРОТИВЛЕНИЕ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 6276F7)
---

## Условие

На рисунке приведён график зависимости силы тока в реостате от напряжения на его концах. Обмотка реостата изготовлена из железной проволоки с площадью поперечного сечения $1~\text{мм}^2$. Чему равна длина проволоки?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=3.2cm, y=0.8cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (0.25,0) -- (0.25,2.5);
  \draw[brandSecondary!30] (0.5,0) -- (0.5,2.5);
  \draw[brandSecondary!30] (0.75,0) -- (0.75,2.5);
  \draw[brandSecondary!30] (1,0) -- (1,2.5);
  \draw[brandSecondary!30] (1.25,0) -- (1.25,2.5);
  \draw[brandSecondary!30] (0,0.5) -- (1.25,0.5);
  \draw[brandSecondary!30] (0,1) -- (1.25,1);
  \draw[brandSecondary!30] (0,1.5) -- (1.25,1.5);
  \draw[brandSecondary!30] (0,2) -- (1.25,2);
  \draw[brandSecondary!30] (0,2.5) -- (1.25,2.5);
  \draw[-{Stealth}, thick] (0,0) -- (1.4,0) node[right] {$U$, В};
  \draw[-{Stealth}, thick] (0,0) -- (0,2.875) node[left] {$I$, А};
  \node[below left] at (0,0) {0};
  \node[below] at (0.5,0) {0,5};
  \node[below] at (1,0) {1};
  \node[left] at (0,1) {1};
  \node[left] at (0,2) {2};
  \draw[very thick, brandPrimary] (0,0) -- (1.25,2.5);
\end{tikzpicture}
```

## Подсказка

По графику найдите сопротивление $R = \dfrac{U}{I}$, затем длину из $R = \dfrac{\rho l}{S}$. Удельное сопротивление возьмите из таблицы.

## Решение

Дано: $S = 1~\text{мм}^2$, $\rho = 0{,}1~\dfrac{\text{Ом}\cdot\text{мм}^2}{\text{м}}$. Найти $l$.

1. По графику при $U = 1$~В сила тока $I = 2$~А, значит $R = \dfrac{U}{I} = \dfrac{1}{2} = 0{,}5$~Ом.

2. Из $R = \dfrac{\rho l}{S}$: $l = \dfrac{RS}{\rho} = \dfrac{0{,}5\cdot 1}{0{,}1} = 5$~м.

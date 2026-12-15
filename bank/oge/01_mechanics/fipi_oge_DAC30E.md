---
id: fipi_oge_DAC30E
exam: ОГЭ
kim: 6
section: Механика
theme: СИЛА УПРУГОСТИ. СИЛА ТРЕНИЯ
topic: 1.2.4
level: Б
type: расчётная
answer: "2"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА, ТРЕНИЕ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание DAC30E)
---

## Условие

На рисунке представлен график зависимости силы трения скольжения от силы нормального давления для двух брусков, скользящих по поверхности стола.

[[рис 1]]

Во сколько раз коэффициент трения скольжения второго бруска меньше, чем первого?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.07cm, y=0.12cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (10,0) -- (10,22.5);
  \draw[brandSecondary!30] (20,0) -- (20,22.5);
  \draw[brandSecondary!30] (30,0) -- (30,22.5);
  \draw[brandSecondary!30] (40,0) -- (40,22.5);
  \draw[brandSecondary!30] (0,5) -- (45,5);
  \draw[brandSecondary!30] (0,10) -- (45,10);
  \draw[brandSecondary!30] (0,15) -- (45,15);
  \draw[brandSecondary!30] (0,20) -- (45,20);
  \draw[-{Stealth}, thick] (0,0) -- (58,0) node[right] {$N$, Н};
  \draw[-{Stealth}, thick] (0,0) -- (0,30.5) node[above] {$F_\text{тр}$, Н};
  \node[below] at (10,0) {$10$};
  \node[below] at (20,0) {$20$};
  \node[below] at (30,0) {$30$};
  \node[below] at (40,0) {$40$};
  \node[left] at (0,5) {$5$};
  \node[left] at (0,10) {$10$};
  \node[left] at (0,15) {$15$};
  \node[left] at (0,20) {$20$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary] (0,0) -- (45,22.5) node[right] {1};
  \draw[very thick, brandPrimary] (0,0) -- (45,11.25) node[right] {2};
\end{tikzpicture}
```

## Подсказка

Коэффициент трения $\mu = \dfrac{F_\text{тр}}{N}$.

## Решение

При $N = 40$~Н: $F_1 = 20$~Н, $F_2 = 10$~Н. $\mu_1 = \dfrac{20}{40} = 0{,}5$, $\mu_2 = \dfrac{10}{40} = 0{,}25$.
$$\dfrac{\mu_1}{\mu_2} = 2.$$

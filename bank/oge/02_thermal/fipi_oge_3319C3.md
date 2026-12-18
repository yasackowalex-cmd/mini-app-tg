---
id: fipi_oge_3319C3
exam: ОГЭ
kim: 8
section: Тепловые явления
theme: АГРЕГАТНЫЕ СОСТОЯНИЯ ВЕЩЕСТВА
topic: 2.1
level: Б
type: расчётная
answer: "2500"
unit: "Дж/(кг·°C)"
has_image: true
author_task: false
tags: [ТЕПЛОВЫЕ_ЯВЛЕНИЯ, УДЕЛЬНАЯ_ТЕПЛОЁМКОСТЬ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 3319C3)
---

## Условие

На рисунке представлен график зависимости температуры $t$ твёрдого тела от полученного им количества теплоты $Q$. Масса тела равна $2$~кг. Чему равна удельная теплоёмкость вещества этого тела?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.006cm, y=0.0075cm, every node/.style={font=\small}]
  \foreach \i in {1,...,2} \draw[brandSecondary!30] ({\i*250},0) -- ({\i*250},400);
  \foreach \j in {0,...,4} \draw[brandSecondary!30] (0,{0+\j*100}) -- (500,{0+\j*100});
  \draw[-{Stealth}, thick] (0,0) -- (650,0) node[right] {$Q$, кДж};
  \draw[-{Stealth}, thick] (0,0) -- (0,493) node[left] {$t$, ${}^\circ$C};
  \draw (250,0) -- (250,-10.7) node[below] {$250$};
  \draw (500,0) -- (500,-10.7) node[below] {$500$};
  \node[left] at (0,100) {$100$};
  \node[left] at (0,200) {$200$};
  \node[left] at (0,300) {$300$};
  \node[left] at (0,400) {$400$};
  \node[below left] at (0,0) {$0$};
  \draw[line width=1.2pt, brandPrimary] (0,300) -- (500,400);
\end{tikzpicture}
```

## Подсказка

Найдите по графику полученное количество теплоты и изменение температуры. $Q = cm\Delta t$.

## Решение

По графику тело получило $Q = 500$~кДж $= 500\,000$~Дж и нагрелось от $300$ до $400~^\circ\text{C}$, на $\Delta t = 100~^\circ\text{C}$.

$c = \dfrac{Q}{m\Delta t} = \dfrac{500\,000}{2\cdot 100} = 2500~\dfrac{\text{Дж}}{\text{кг}\cdot{}^\circ\text{C}}$.

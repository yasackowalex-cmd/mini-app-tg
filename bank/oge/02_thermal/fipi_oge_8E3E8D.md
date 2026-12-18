---
id: fipi_oge_8E3E8D
exam: ОГЭ
kim: 8
section: Тепловые явления
theme: АГРЕГАТНЫЕ СОСТОЯНИЯ ВЕЩЕСТВА
topic: 2.1
level: Б
type: расчётная
answer: "200"
unit: "Дж/(кг·°C)"
has_image: true
author_task: false
tags: [ТЕПЛОВЫЕ_ЯВЛЕНИЯ, УДЕЛЬНАЯ_ТЕПЛОЁМКОСТЬ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 8E3E8D)
---

## Условие

На рисунке представлен график зависимости температуры $t$ твёрдого тела от полученного им количества теплоты $Q$. Масса тела $5$~кг. Чему равна удельная теплоёмкость вещества этого тела?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.01cm, y=0.0075cm, every node/.style={font=\small}]
  \foreach \i in {1,...,2} \draw[brandSecondary!30] ({\i*150},0) -- ({\i*150},400);
  \foreach \j in {0,...,4} \draw[brandSecondary!30] (0,{0+\j*100}) -- (300,{0+\j*100});
  \draw[-{Stealth}, thick] (0,0) -- (390,0) node[right] {$Q$, кДж};
  \draw[-{Stealth}, thick] (0,0) -- (0,493) node[left] {$t$, ${}^\circ$C};
  \draw (150,0) -- (150,-10.7) node[below] {$150$};
  \draw (300,0) -- (300,-10.7) node[below] {$300$};
  \node[left] at (0,100) {$100$};
  \node[left] at (0,200) {$200$};
  \node[left] at (0,300) {$300$};
  \node[left] at (0,400) {$400$};
  \node[below left] at (0,0) {$0$};
  \draw[line width=1.2pt, brandPrimary] (0,100) -- (300,400);
\end{tikzpicture}
```

## Подсказка

Найдите по графику полученное количество теплоты и изменение температуры. $Q = cm\Delta t$.

## Решение

По графику тело получило $Q = 300$~кДж $= 300\,000$~Дж и нагрелось от $100$ до $400~^\circ\text{C}$, на $\Delta t = 300~^\circ\text{C}$.

$c = \dfrac{Q}{m\Delta t} = \dfrac{300\,000}{5\cdot 300} = 200~\dfrac{\text{Дж}}{\text{кг}\cdot{}^\circ\text{C}}$.

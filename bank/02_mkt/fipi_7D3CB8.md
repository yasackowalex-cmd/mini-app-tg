---
id: fipi_7D3CB8
exam: ЕГЭ
kim: 8
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: Б
type: расчётная
answer: "0,5"
unit: ""
has_image: true
author_task: false
tags: [МКТ, ТЕРМОДИНАМИКА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 7D3CB8)
---

## Условие

На $pV$-диаграмме (см. рисунок) показано, как изменялось давление газа при его переходе из состояния 1 в состояние 3. Каково отношение $\dfrac{A_{12}}{A_{23}}$ работ газа в процессах 1–2 и 2–3?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=0.6, every node/.style={font=\small}]
  \draw[xstep=1, ystep=1, gray!45, thin] (0,0) grid (5,4);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (5.7,0) node[below] {$V$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,4.8) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.6 with {\arrow{Stealth[scale=1.0]}}}] (1,1) -- (3,1);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.6 with {\arrow{Stealth[scale=1.0]}}}] (3,1) -- (5,3);
  \fill (1,1) circle (1.2pt); \node[above] at (1,1) {1};
  \fill (3,1) circle (1.2pt); \node[below right] at (3,1) {2};
  \fill (5,3) circle (1.2pt); \node[above] at (5,3) {3};
\end{tikzpicture}
```

## Подсказка

Работа газа равна площади под графиком процесса на $pV$-диаграмме.

## Решение

Работа газа равна площади под графиком. Примем сторону клетки по оси $V$ за $V_0$, по оси $p$ — за $p_0$.

На участке 1–2 под графиком прямоугольник: $A_{12} = p_0 \cdot 2V_0 = 2p_0V_0$.

На участке 2–3 под графиком трапеция: $A_{23} = \dfrac{p_0 + 3p_0}{2} \cdot 2V_0 = 4p_0V_0$.

$$\frac{A_{12}}{A_{23}} = \frac{2}{4} = 0{,}5.$$

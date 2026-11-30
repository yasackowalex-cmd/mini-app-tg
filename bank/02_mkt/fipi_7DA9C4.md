---
id: fipi_7DA9C4
exam: ЕГЭ
kim: 8
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: Б
type: расчётная
answer: "2"
unit: ""
has_image: true
author_task: false
tags: [МКТ, ТЕРМОДИНАМИКА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 7DA9C4)
---

## Условие

На рисунке показан циклический процесс изменения состояния $1$~моль одноатомного идеального газа. На каком участке цикла изменение внутренней энергии газа равно полученному газом количеству теплоты?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (4.2,0) node[below] {$T$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,3.2) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[dashed, brandSecondary!55] (0,0) -- (2.4,1.7);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (2.4,0.8) -- (2.4,1.7);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.6 with {\arrow{Stealth[scale=1.0]}}}] (2.4,1.7) -- (3.39,2.4);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.5 with {\arrow{Stealth[scale=1.0]}}}] (3.39,2.4) -- (0.7,2.4);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.5 with {\arrow{Stealth[scale=1.0]}}}] (0.7,2.4) .. controls (0.7,1.4) and (1.6,0.9) .. (2.4,0.8);
  \node[right] at (2.4,1.2) {1}; \node[below right] at (2.9,2.05) {2}; \node[above] at (2.0,2.4) {3}; \node[left] at (1.1,1.3) {4};
\end{tikzpicture}
```

## Подсказка

Первый закон термодинамики: $Q = \Delta U + A$. При изохорном процессе $A = 0$, при изотермическом $\Delta U = 0$.

## Решение

Из первого закона термодинамики $Q = \Delta U + A$: изменение внутренней энергии равно полученной теплоте, когда работа газа $A = 0$, то есть объём не меняется.

На участке 2 продолжение графика проходит через начало координат, $p \sim T$ — это изохора. На участках 1 и 3 объём меняется (участок 1 — изотерма, 3 — изобара), на участке 4 давление и температура меняются не пропорционально.

Подходит участок 2.

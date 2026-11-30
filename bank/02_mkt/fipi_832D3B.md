---
id: fipi_832D3B
exam: ЕГЭ
kim: 8
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: Б
type: расчётная
answer: "20"
unit: "кДж"
has_image: true
author_task: false
tags: [МКТ, ТЕРМОДИНАМИКА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 832D3B)
---

## Условие

На $pT$-диаграмме показан процесс изменения состояния $5$~моль идеального газа. Внутренняя энергия газа увеличилась на $20$~кДж. Какое количество теплоты получил газ в этом процессе?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.4,0) node[below] {$T$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,3.0) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[dashed, brandSecondary!55] (0,0) -- (1,1);
  \draw[dotted] (0,1) -- (1,1) -- (1,0); \draw[dotted] (0,2) -- (2,2) -- (2,0);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.6 with {\arrow{Stealth[scale=1.0]}}}] (1,1) -- (2,2);
  \fill (1,1) circle (1.2pt); \node[above left] at (1,1) {1};
  \fill (2,2) circle (1.2pt); \node[above left] at (2,2) {2};
  \node[left] at (0,1) {$p_0$}; \node[left] at (0,2) {$2p_0$}; \node[below] at (1,0) {$T_0$}; \node[below] at (2,0) {$2T_0$};
\end{tikzpicture}
```

## Подсказка

Первый закон термодинамики: $Q = \Delta U + A$. При изохорном процессе $A = 0$, при изотермическом $\Delta U = 0$.

## Решение

Продолжение графика проходит через начало координат: $p \sim T$, процесс изохорный. Объём не меняется, работа газа $A = 0$.

По первому закону термодинамики

$$Q = \Delta U + A = 20 + 0 = 20~\text{кДж}.$$

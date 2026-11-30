---
id: fipi_71B5A3
exam: ЕГЭ
kim: 8
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: Б
type: расчётная
answer: "50"
unit: "кДж"
has_image: true
author_task: false
tags: [МКТ, ТЕРМОДИНАМИКА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 71B5A3)
---

## Условие

На $TV$-диаграмме показан процесс изменения состояния идеального одноатомного газа. Газ получил количество теплоты, равное $50$~кДж. Какую работу совершил газ в этом процессе, если его масса не меняется?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.6,0) node[below] {$V$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,2.6) node[left] {$T$};
  \node[below left] at (0,0) {$0$};
  \draw[dotted] (0,1.6) -- (1.2,1.6); \draw[dotted] (1.2,0) -- (1.2,1.6); \draw[dotted] (2.6,0) -- (2.6,1.6);
  \node[left] at (0,1.6) {$T_0$}; \node[below] at (1.2,0) {$V_0$}; \node[below] at (2.6,0) {$2V_0$};
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1.2,1.6) -- (2.6,1.6);
  \fill (1.2,1.6) circle (1.2pt) node[above] {1}; \fill (2.6,1.6) circle (1.2pt) node[above] {2};
\end{tikzpicture}
```

## Подсказка

Первый закон термодинамики: $Q = \Delta U + A$. При изохорном процессе $A = 0$, при изотермическом $\Delta U = 0$; работа газа положительна при расширении.

## Решение

Температура не меняется ($T = T_0$), процесс изотермический: внутренняя энергия идеального газа не изменяется, $\Delta U = 0$.

По первому закону термодинамики $Q = \Delta U + A$, откуда

$$A = Q = 50~\text{кДж}.$$

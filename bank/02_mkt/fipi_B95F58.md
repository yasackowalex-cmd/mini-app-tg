---
id: fipi_B95F58
exam: ЕГЭ
kim: 8
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: Б
type: расчётная
answer: "30"
unit: "кДж"
has_image: true
author_task: false
tags: [МКТ, ТЕРМОДИНАМИКА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание B95F58)
---

## Условие

На $pV$-диаграмме показан процесс изменения состояния постоянной массы газа. В этом процессе внутренняя энергия газа уменьшилась на $30$~кДж. Чему равно количество теплоты, отданное газом?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.0,0) node[below] {$V$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,3.4) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[dotted] (0,2.7) -- (1.8,2.7); \draw[dotted] (0,0.9) -- (1.8,0.9); \draw[dotted] (1.8,0) -- (1.8,0.9);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.6 with {\arrow{Stealth[scale=1.0]}}}] (1.8,2.7) -- (1.8,0.9);
  \fill (1.8,2.7) circle (1.2pt); \node[right] at (1.8,2.7) {1};
  \fill (1.8,0.9) circle (1.2pt); \node[right] at (1.8,0.9) {2};
  \node[left] at (0,2.7) {$3p_0$}; \node[left] at (0,0.9) {$p_0$}; \node[below] at (1.8,0) {$V_0$};
\end{tikzpicture}
```

## Подсказка

Первый закон термодинамики: $Q = \Delta U + A$. При изохорном процессе $A = 0$, при изотермическом $\Delta U = 0$.

## Решение

Объём не меняется, процесс изохорный, работа газа $A = 0$.

По первому закону термодинамики

$$Q = \Delta U + A = -30 + 0 = -30~\text{кДж}.$$

Газ отдал $30$~кДж теплоты.

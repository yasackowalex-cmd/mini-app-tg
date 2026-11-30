---
id: fipi_8AD2B8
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
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 8AD2B8)
---

## Условие

На $VT$-диаграмме показан процесс изменения состояния постоянной массы идеального одноатомного газа, где $V$ — объём газа, $T$ — его абсолютная температура. Работа, совершённая над газом в этом процессе, равна $50$~кДж. Какое количество теплоты отдал газ в окружающую среду?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.4,0) node[below] {$T$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,3.0) node[left] {$V$};
  \node[below left] at (0,0) {$0$};
  \draw[dotted] (0,2.2) -- (1.6,2.2); \draw[dotted] (0,1.1) -- (1.6,1.1); \draw[dotted] (1.6,0) -- (1.6,1.1);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.6 with {\arrow{Stealth[scale=1.0]}}}] (1.6,2.2) -- (1.6,1.1);
  \fill (1.6,2.2) circle (1.2pt); \node[right] at (1.6,2.2) {1};
  \fill (1.6,1.1) circle (1.2pt); \node[right] at (1.6,1.1) {2};
  \node[left] at (0,2.2) {$2V_0$}; \node[left] at (0,1.1) {$V_0$}; \node[below] at (1.6,0) {$T_0$};
\end{tikzpicture}
```

## Подсказка

Первый закон термодинамики: $Q = \Delta U + A$. При изохорном процессе $A = 0$, при изотермическом $\Delta U = 0$.

## Решение

Температура не меняется, объём уменьшается — изотермическое сжатие. Внутренняя энергия не меняется: $\Delta U = 0$.

Работа газа отрицательна: $A = -50$~кДж. По первому закону термодинамики

$$Q = \Delta U + A = 0 - 50 = -50~\text{кДж}.$$

Знак минус означает, что газ отдал $50$~кДж теплоты.

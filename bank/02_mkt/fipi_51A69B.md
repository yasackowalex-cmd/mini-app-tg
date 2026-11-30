---
id: fipi_51A69B
exam: ЕГЭ
kim: 10
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: Б
type: соответствие/выбор
answer: "42"
unit: ""
has_image: true
author_task: false
tags: [МКТ, ТЕРМОДИНАМИКА, ГРАФИКИ_ПРОЦЕССОВ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 51A69B)
---

## Условие

Установите соответствие между графиками процессов, в которых участвует $1$~моль одноатомного идеального газа, и физическими величинами ($\Delta U$ — изменение внутренней энергии; $A$ — работа газа), которые их характеризуют.

К каждой позиции первого столбца подберите соответствующую позицию из второго столбца.

\begin{center}
\begin{tabular}{|c|l|}
\hline
\textbf{ГРАФИКИ ПРОЦЕССОВ} & \textbf{ФИЗИЧЕСКИЕ ВЕЛИЧИНЫ} \\ \hline
[[рис 1]] &
1) $\Delta U = 0$; $A = 0$
2) $\Delta U = 0$; $A > 0$
3) $\Delta U < 0$; $A = 0$
4) $\Delta U < 0$; $A < 0$ \\ \hline
\end{tabular}
\end{center}

Запишите в таблицу выбранные цифры под соответствующими буквами.

\begin{center}
\begin{tabular}{|c|c|}
\hline
А & Б \\ \hline
 & \\ \hline
\end{tabular}
\end{center}

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
\begin{scope}[shift={(0,0)}]
  \node at (1.2,2.75) {А)};
  \draw[step=0.25, gray!40, thin] (0,0) grid (2.25,2.25);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (2.75,0) node[below] {$T$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,2.7) node[left] {$V$};
  \node[below left] at (0,0) {$0$};
  \draw[dashed, brandSecondary!55] (0,0) -- (0.5,0.5);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1.5,1.5) -- (0.5,0.5);
  \fill (1.5,1.5) circle (1.2pt) node[above left] {1}; \fill (0.5,0.5) circle (1.2pt) node[above left] {2};
\end{scope}
\begin{scope}[shift={(0,-3.6)}]
  \node at (1.2,2.75) {Б)};
  \draw[step=0.25, gray!40, thin] (0,0) grid (2.25,2.25);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (2.75,0) node[below] {$V$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,2.7) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary, domain=0.5:2, samples=60] plot (\x, {1/\x});
  \draw[very thick, brandPrimary, -{Stealth[scale=0.9]}] (0.95,1.053) -- (1.05,0.952);
  \fill (0.5,2) circle (1.2pt) node[above right] {1}; \fill (2,0.5) circle (1.2pt) node[above right] {2};
\end{scope}
\end{tikzpicture}
```

## Подсказка

Первый закон термодинамики: $Q = \Delta U + A$. При изохорном процессе $A = 0$, при изотермическом $\Delta U = 0$; работа газа положительна при расширении.

## Решение

А) Процесс 1–2 на $V$–$T$ идёт по прямой, продолжение которой проходит через начало координат, — изобара. Температура уменьшается: $\Delta U < 0$; объём уменьшается: $A < 0$ (4).

Б) Процесс 1–2 — гипербола на $p$–$V$, то есть изотерма: $\Delta U = 0$. Объём растёт, работа газа $A > 0$ (2).

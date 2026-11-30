---
id: fipi_3F5FFF
exam: ЕГЭ
kim: 7
section: МКТ и термодинамика
theme: УРАВНЕНИЕ МЕНДЕЛЕЕВА-КЛАПЕЙРОНА. ОСНОВНЫЕ ГАЗОВЫЕ ЗАКОНЫ
topic: 2.2
level: Б
type: расчётная
answer: "15"
unit: ""
has_image: true
author_task: false
tags: [МКТ, ГАЗОВЫЕ_ЗАКОНЫ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 3F5FFF)
---

## Условие

На рисунке показан график процесса, проведённого над $2$~моль газообразного гелия. Найдите отношение температур $\dfrac{T_3}{T_1}$.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=0.75, every node/.style={font=\small}]
  \draw[xstep=1, ystep=1, gray!45, thin] (0,0) grid (5,3);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (5.7,0) node[below] {$V$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,3.8) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary] (1,1) -- (5,3);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.7 with {\arrow{Stealth[scale=1.0]}}}] (3,2) -- (4,2.5);
  \fill (1,1) circle (1.2pt); \node[above left] at (1,1) {1};
  \fill (3,2) circle (1.2pt); \node[above left] at (3,2) {2};
  \fill (5,3) circle (1.2pt); \node[above] at (5,3) {3};
  \node[left] at (0,1) {$p_0$}; \node[left] at (0,2) {$2p_0$}; \node[left] at (0,3) {$3p_0$};
  \node[below] at (1,0) {$V_0$}; \node[below] at (2,0) {$2V_0$}; \node[below] at (3,0) {$3V_0$}; \node[below] at (4,0) {$4V_0$}; \node[below] at (5,0) {$5V_0$};
\end{tikzpicture}
```

## Подсказка

Уравнение Менделеева — Клапейрона: $pV = \nu RT$, для постоянной массы газа $\dfrac{pV}{T} = \text{const}$.

## Решение

По графику: в состоянии 1 $p_1 = p_0$, $V_1 = V_0$; в состоянии 3 $p_3 = 3p_0$, $V_3 = 5V_0$.

Количество газа постоянно, поэтому $T \sim pV$:

$$\frac{T_3}{T_1} = \frac{p_3V_3}{p_1V_1} = \frac{3p_0 \cdot 5V_0}{p_0V_0} = 15.$$

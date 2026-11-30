---
id: fipi_B0ADE8
exam: ЕГЭ
kim: 7
section: МКТ и термодинамика
theme: УРАВНЕНИЕ МЕНДЕЛЕЕВА-КЛАПЕЙРОНА. ОСНОВНЫЕ ГАЗОВЫЕ ЗАКОНЫ
topic: 2.2
level: Б
type: расчётная
answer: "250"
unit: "К"
has_image: true
author_task: false
tags: [МКТ, ГАЗОВЫЕ_ЗАКОНЫ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание B0ADE8)
---

## Условие

На $pV$-диаграмме представлен процесс перехода некоторого постоянного количества идеального газа из состояния 1 в состояние 2. Какова температура газа в состоянии 2, если в состоянии 1 она равна $1000$~К?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.6,0) node[below] {$V$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,3.2) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[dashed] (0,2.4) -- (2.8,2.4) -- (2.8,0); \draw[dashed] (0,1.2) -- (1.4,1.2) -- (1.4,0);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.6 with {\arrow{Stealth[scale=1.0]}}}] (2.8,2.4) -- (1.4,1.2);
  \fill (2.8,2.4) circle (1.2pt); \node[above right] at (2.8,2.4) {1};
  \fill (1.4,1.2) circle (1.2pt); \node[above left] at (1.4,1.2) {2};
  \node[left] at (0,2.4) {$2p_0$}; \node[left] at (0,1.2) {$p_0$}; \node[below] at (1.4,0) {$V_0$}; \node[below] at (2.8,0) {$2V_0$};
\end{tikzpicture}
```

## Подсказка

Уравнение Менделеева — Клапейрона: $pV = \nu RT$, для постоянной массы газа $\dfrac{pV}{T} = \text{const}$.

## Решение

Для постоянного количества газа $\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$. По графику $p_1 = 2p_0$, $V_1 = 2V_0$, $p_2 = p_0$, $V_2 = V_0$.

$$T_2 = T_1 \cdot \frac{p_2V_2}{p_1V_1} = 1000 \cdot \frac{p_0V_0}{2p_0 \cdot 2V_0} = 250~\text{К}.$$

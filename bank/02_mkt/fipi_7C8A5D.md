---
id: fipi_7C8A5D
exam: ЕГЭ
kim: 7
section: МКТ и термодинамика
theme: УРАВНЕНИЕ МЕНДЕЛЕЕВА-КЛАПЕЙРОНА. ОСНОВНЫЕ ГАЗОВЫЕ ЗАКОНЫ
topic: 2.2
level: Б
type: расчётная
answer: "420"
unit: "К"
has_image: true
author_task: false
tags: [МКТ, ГАЗОВЫЕ_ЗАКОНЫ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 7C8A5D)
---

## Условие

На рисунке представлен график зависимости давления некоторой постоянной массы кислорода от его объёма в адиабатном процессе. В исходном состоянии (точка $A$) температура газа равна $300$~К. Какую температуру будет иметь кислород при возрастании давления на $0{,}8 \cdot 10^4$~Па?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=3cm, y=1.6cm, every node/.style={font=\small}]
  \draw[xstep=0.1, ystep=0.2, gray!45, thin] (0,0) grid (1.9,2.6);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (2.05,0) node[below] {$V$, л};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,2.85) node[left] {$p$, $10^4$ Па};
  \node[below left] at (0,0) {$0$};
  \node[below] at (0.5,0) {$0{,}5$}; \node[below] at (1,0) {$1{,}0$}; \node[below] at (1.5,0) {$1{,}5$};
  \node[left] at (0,1) {$1$}; \node[left] at (0,2) {$2$};
  \draw[very thick, brandPrimary] plot[smooth] coordinates {(0.5,2) (0.7,1.2) (1.1,0.6) (1.5,0.4)};
  \fill (0.5,2) circle (1.2pt); \node[above right] at (0.5,2) {$D$};
  \fill (0.7,1.2) circle (1.2pt); \node[above right] at (0.7,1.2) {$C$};
  \fill (1.1,0.6) circle (1.2pt); \node[above right] at (1.1,0.6) {$B$};
  \fill (1.5,0.4) circle (1.2pt); \node[above right] at (1.5,0.4) {$A$};
\end{tikzpicture}
```

## Подсказка

Уравнение Менделеева — Клапейрона: $pV = \nu RT$, для постоянной массы газа $\dfrac{pV}{T} = \text{const}$.

## Решение

В точке $A$: $p_A = 0{,}4 \cdot 10^4$~Па, $V_A = 1{,}5$~л. Давление возрастёт до $p = 0{,}4 \cdot 10^4 + 0{,}8 \cdot 10^4 = 1{,}2 \cdot 10^4$~Па — это точка $C$, где по графику $V_C = 0{,}7$~л.

Масса газа постоянна, поэтому $\dfrac{p_AV_A}{T_A} = \dfrac{p_CV_C}{T_C}$:

$$T_C = T_A \cdot \frac{p_CV_C}{p_AV_A} = 300 \cdot \frac{1{,}2 \cdot 0{,}7}{0{,}4 \cdot 1{,}5} = 420~\text{К}.$$

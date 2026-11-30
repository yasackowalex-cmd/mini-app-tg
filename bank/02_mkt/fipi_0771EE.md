---
id: fipi_0771EE
exam: ЕГЭ
kim: 7
section: МКТ и термодинамика
theme: УРАВНЕНИЕ МЕНДЕЛЕЕВА-КЛАПЕЙРОНА. ОСНОВНЫЕ ГАЗОВЫЕ ЗАКОНЫ
topic: 2.2
level: Б
type: расчётная
answer: "0,24"
unit: "моль"
has_image: true
author_task: false
tags: [МКТ, ГАЗОВЫЕ_ЗАКОНЫ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 0771EE)
---

## Условие

С идеальным газом постоянной массы происходит циклический процесс, $VT$-диаграмма которого представлена на рисунке. Наименьшее давление газа в этом процессе равно $6$~кПа. Определите количество вещества этого газа. Ответ округлите до сотых.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.006cm, y=0.03cm, every node/.style={font=\small}]
  \draw[gray!50, thin] (0,50) -- (700,50); \draw[gray!50, thin] (0,100) -- (700,100); \draw[gray!50, thin] (300,0) -- (300,120); \draw[gray!50, thin] (600,0) -- (600,120);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (760,0) node[below] {$T$, К};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,130) node[left] {$V$, л};
  \node[below left] at (0,0) {$0$}; \node[below] at (300,0) {$300$}; \node[below] at (600,0) {$600$};
  \node[left] at (0,50) {$50$}; \node[left] at (0,100) {$100$};
  \draw[ultra thick, brandPrimary] (300,50) rectangle (600,100);
\end{tikzpicture}
```

## Подсказка

Уравнение Менделеева — Клапейрона: $pV = \nu RT$, для постоянной массы газа $\dfrac{pV}{T} = \text{const}$.

## Решение

Из $pV = \nu RT$ давление $p = \dfrac{\nu RT}{V}$ наименьшее при наименьшей температуре и наибольшем объёме: $T = 300$~К, $V = 100~\text{л} = 0{,}1~\text{м}^3$.

$$\nu = \frac{pV}{RT} = \frac{6 \cdot 10^3 \cdot 0{,}1}{8{,}31 \cdot 300} \approx 0{,}24~\text{моль}.$$

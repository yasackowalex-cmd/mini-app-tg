---
id: fipi_E9B775
exam: ЕГЭ
kim: 22
section: Механика
theme: ДАВЛЕНИЕ. СИЛА АРХИМЕДА
topic: 1.4.2
level: П
type: расчётная (часть 2)
answer: "13"
unit: "Н"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание E9B775)
---

## Условие

Груз массой $m = 2{,}0$~кг и объёмом $V = 10^{-3}$~м³, подвешенный на тонкой нити, целиком погружён в жидкость и не касается дна сосуда (см. рисунок). Плотность жидкости $\rho = 700$~кг/м³. Найдите модуль силы натяжения нити.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!50] (-0.4,3.0) rectangle (0.4,3.15); \draw[thick] (-0.4,3.0) -- (0.4,3.0);
  \fill[brandPrimary!12] (-1.2,0) rectangle (1.2,2.0); \draw[brandPrimary] (-1.2,2.0) -- (1.2,2.0);
  \draw[thick] (-1.2,2.5) -- (-1.2,0) -- (1.2,0) -- (1.2,2.5);
  \draw (0,3.0) -- (0,1.2); \draw[thick, fill=white] (-0.3,0.6) rectangle (0.3,1.2);
\end{tikzpicture}
```

## Подсказка

Нить и сила Архимеда вместе уравновешивают силу тяжести.

## Решение

На груз действуют сила тяжести $m\vec g$, сила натяжения нити $\vec T$ и сила Архимеда $\vec F_{\text{А}}$ (рис. 1).

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!50] (-0.4,3.0) rectangle (0.4,3.15); \draw[thick] (-0.4,3.0) -- (0.4,3.0);
  \fill[brandPrimary!12] (-1.4,0) rectangle (1.4,2.0); \draw[brandPrimary] (-1.4,2.0) -- (1.4,2.0);
  \draw[thick] (-1.4,2.5) -- (-1.4,0) -- (1.4,0) -- (1.4,2.5);
  \draw (0,3.0) -- (0,1.2); \draw[thick, fill=white] (-0.3,0.6) rectangle (0.3,1.2);
  \draw[Fvec] (0.12,1.2) -- (0.12,2.2) node[right] {$\vec T$};
  \draw[Fvec] (-0.15,0.9) -- (-0.15,1.6) node[left] {$\vec F_{\text{А}}$};
  \draw[Fvec] (0.15,0.9) -- (0.15,0.15) node[right] {$m\vec g$};
\end{tikzpicture}
```

Груз покоится: $\vec T + \vec F_{\text{А}} + m\vec g = 0$, в проекции на вертикаль $T + F_{\text{А}} = mg$.

$F_{\text{А}} = \rho gV = 700\cdot 10\cdot 10^{-3} = 7$~Н.

$T = mg - F_{\text{А}} = 20 - 7 = 13$~Н.

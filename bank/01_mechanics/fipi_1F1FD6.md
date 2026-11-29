---
id: fipi_1F1FD6
exam: ЕГЭ
kim: 22
section: Механика
theme: ДАВЛЕНИЕ. СИЛА АРХИМЕДА
topic: 1.4.2
level: П
type: расчётная (часть 2)
answer: "1250"
unit: "кг/м³"
has_image: false
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 1F1FD6)
---

## Условие

Однородный цилиндр объёмом $4\cdot 10^{-4}~\text{м}^3$ подвешен на нити и наполовину погружён в воду. Какова плотность материала цилиндра, если сила натяжения нити $F = 3$~Н?

## Рисунок (TikZ)



## Подсказка

Нить и сила Архимеда вместе уравновешивают силу тяжести. В воде половина объёма цилиндра.

## Решение

На цилиндр действуют сила тяжести $m\vec g$, сила натяжения нити $\vec T$ и сила Архимеда $\vec F_{\text{А}}$ (рис. 1).

```latex
\begin{tikzpicture}[scale=0.9, every node/.style={font=\small}]
  \fill[brandPrimary!12] (-1.4,0) rectangle (1.4,1.2);
  \draw[thick] (-1.4,1.8) -- (-1.4,-0.2) -- (1.4,-0.2) -- (1.4,1.8);
  \draw[thick, fill=brandSecondary!30] (-0.4,0.75) rectangle (0.4,1.65);
  \draw[thick] (0,1.65) -- (0,2.6);
  \draw[Fvec] (0.15,1.2) -- (0.15,2.2) node[right] {$\vec T$};
  \draw[Fvec] (-0.15,1.2) -- (-0.15,1.75) node[left] {$\vec F_{\text{А}}$};
  \draw[Fvec] (0,1.2) -- (0,0.2) node[right] {$m\vec g$};
\end{tikzpicture}
```

Цилиндр покоится, поэтому по второму закону Ньютона $\vec T + \vec F_{\text{А}} + m\vec g = 0$. В проекции на вертикальную ось: $T + F_{\text{А}} = mg$.

В воде находится половина объёма: $F_{\text{А}} = \rho_{\text{в}}g\dfrac{V}{2} = 1000\cdot 10\cdot 2\cdot 10^{-4} = 2$~Н.

Масса цилиндра $m = \rho V$, поэтому $\rho Vg = T + F_{\text{А}}$:

$\rho = \dfrac{T + F_{\text{А}}}{gV} = \dfrac{3 + 2}{10\cdot 4\cdot 10^{-4}} = 1250~\text{кг/м}^3$.

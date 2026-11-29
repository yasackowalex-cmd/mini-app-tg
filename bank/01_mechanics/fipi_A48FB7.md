---
id: fipi_A48FB7
exam: ЕГЭ
kim: 22
section: Механика
theme: ДАВЛЕНИЕ. СИЛА АРХИМЕДА
topic: 1.4.2
level: П
type: расчётная (часть 2)
answer: "867"
unit: "кг/м³"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание A48FB7)
---

## Условие

В стакан налита вода, а поверх неё — керосин. Однородный шар плавает, погружённый в обе жидкости. При этом треть объёма шара находится в воде. Найдите плотность материала шара.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.2, font=\small]
  \fill[pattern=crosshatch dots, pattern color=brandSecondary!70] (-1.2,0) rectangle (1.2,1.2);
  \fill[pattern=dots, pattern color=brandSecondary!40] (-1.2,1.2) rectangle (1.2,2.4);
  \fill[white] (0,1.337) circle (0.6);
  \draw[thick,brandSecondary] (0,1.337) circle (0.6);
  \draw[thick,brandSecondary] (-1.2,1.2)--(-0.584,1.2) (0.584,1.2)--(1.2,1.2);
  \draw[thick,brandSecondary] (-1.2,2.4)--(1.2,2.4);
  \draw[thick,brandSecondary] (-1.2,3)--(-1.2,0)--(1.2,0)--(1.2,3);
  \node[right] at (1.25,1.80) {керосин};
  \node[right] at (1.25,0.60) {вода};
\end{tikzpicture}
```

## Подсказка

Сила Архимеда складывается из веса вытесненной воды и веса вытесненного керосина.

## Решение

На шар действуют сила тяжести $m\vec g$ и выталкивающая сила $\vec F_{\text{А}}$ со стороны обеих жидкостей (рис. 1).

```latex
\begin{tikzpicture}[scale=1.2, font=\small]
  \fill[pattern=crosshatch dots, pattern color=brandSecondary!70] (-1.2,0) rectangle (1.2,1.2);
  \fill[pattern=dots, pattern color=brandSecondary!40] (-1.2,1.2) rectangle (1.2,2.4);
  \fill[white] (0,1.337) circle (0.6);
  \draw[thick,brandSecondary] (0,1.337) circle (0.6);
  \draw[thick,brandSecondary] (-1.2,1.2)--(-0.584,1.2) (0.584,1.2)--(1.2,1.2);
  \draw[thick,brandSecondary] (-1.2,2.4)--(1.2,2.4);
  \draw[thick,brandSecondary] (-1.2,3)--(-1.2,0)--(1.2,0)--(1.2,3);
  \draw[Fvec] (-0.12,1.337) -- (-0.12,2.25) node[left] {$\vec F_{\text{А}}$};
  \draw[Fvec] (0.12,1.337) -- (0.12,0.3) node[right] {$m\vec g$};
\end{tikzpicture}
```

Шар плавает: $F_{\text{А}} = mg$. Выталкивающая сила равна весу вытесненных жидкостей: в воде $\dfrac{V}{3}$, в керосине $\dfrac{2V}{3}$.

$\rho_{\text{в}}g\dfrac{V}{3} + \rho_{\text{к}}g\dfrac{2V}{3} = \rho Vg$.

$\rho = \dfrac{\rho_{\text{в}} + 2\rho_{\text{к}}}{3} = \dfrac{1000 + 2\cdot 800}{3} \approx 867~\text{кг/м}^3$.

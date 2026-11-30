---
id: fipi_74F8B1
exam: ЕГЭ
kim: 22
section: Механика
theme: МЕХАНИКА (ВЫСОКИЙ УРОВЕНЬ СЛОЖНОСТИ)
topic: 1.3.3
level: П
type: расчётная (часть 2)
answer: "2,5"
unit: "м"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 74F8B1)
---

## Условие

Небольшой кубик массой $m = 1$~кг начинает соскальзывать с высоты $H = 3$~м по гладкой горке, переходящей в мёртвую петлю (см. рисунок). Определите радиус петли $R$, если на высоте $h = 2{,}5$~м от нижней точки петли кубик давит на её стенку с силой $F = 4$~Н. Сделайте рисунок с указанием сил, поясняющий решение.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=0.85, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-0.3,-0.15) rectangle (6.2,0); \draw[thick] (-0.3,0) -- (6.2,0);
  \draw[thick] (0,3.2) .. controls (0.4,0.6) and (1.6,0) .. (4.0,0);
  \draw[thick] (4.0,1.5) circle (1.5);
  \fill (4.0,1.5) circle (1.3pt) node[above] {$O$};
  \draw[-{Stealth[scale=0.6]}] (4.0,1.5) -- (3.0,0.38); \node at (3.35,1.05) {$R$};
  \draw[thick, fill=brandSecondary!45, rotate around={-30:(0.12,2.75)}] (-0.05,2.65) rectangle (0.3,2.95);
  \draw[thick, fill=brandSecondary!45, rotate around={53:(5.38,2.15)}] (5.22,2.0) rectangle (5.56,2.32);
  \draw[thin] (-0.5,3.2) -- (0,3.2); \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (-0.35,0) -- (-0.35,3.2) node[midway, left] {$H$};
  \draw[thin] (5.6,2.15) -- (6.1,2.15); \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (5.95,0) -- (5.95,2.15) node[midway, right] {$h$};
\end{tikzpicture}
```

## Подсказка

Скорость в точке на высоте $h$ найдите из закона сохранения энергии; запишите второй закон Ньютона в проекции на радиус.

## Решение

Горка и петля гладкие, сила реакции перпендикулярна скорости и работы не совершает, поэтому механическая энергия кубика сохраняется. В точке на высоте $h$ кубик движется по окружности радиусом $R$; по второму закону Ньютона проекция равнодействующей на направление к центру $O$ равна $\dfrac{mv^2}{R}$. По третьему закону Ньютона кубик давит на стенку с силой, равной силе реакции $N$.

Пусть радиус, проведённый в точку, где находится кубик, составляет угол $\varphi$ с горизонталью, $\sin\varphi = \dfrac{h - R}{R}$. На кубик действуют сила тяжести и сила реакции $\vec N$, направленная к центру (рис. 1).

```latex
\begin{tikzpicture}[scale=0.85, every node/.style={font=\small}]
  \draw[thick] (4.0,1.5) circle (1.5);
  \fill (4.0,1.5) circle (1.3pt) node[left] {$O$};
  \draw[dashed, thin] (2.3,1.5) -- (5.7,1.5);
  \fill[brandSecondary] (5.5,1.5) circle (2pt);
  \draw[Fvec] (5.5,1.5) -- (4.6,1.5) node[above] {$\vec N$};
  \draw[Fvec] (5.5,1.5) -- (5.5,0.3999999999999999) node[right] {$m\vec g$};
  \draw[thin] (5.5,1.5) -- (6.3,1.5); \draw[thin] (4.0,0) -- (6.3,0);
  \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (6.2,0) -- (6.2,1.5) node[midway, right] {$h$};
\end{tikzpicture}
```

Закон сохранения энергии: $mv^2 = 2mg(H - h)$.

Второй закон Ньютона в проекции на направление к центру: $N + mg\sin\varphi = \dfrac{mv^2}{R}$, т. е.

$N + mg\dfrac{h - R}{R} = \dfrac{2mg(H - h)}{R}$, $NR = 2mg(H - h) - mg(h - R)$.

$4R = 2\cdot 10\cdot 0{,}5 - 10\cdot(2{,}5 - R) = 10R - 15$, $R = 2{,}5$~м.

Значит, кубик находится на уровне центра петли, и сила реакции горизонтальна.

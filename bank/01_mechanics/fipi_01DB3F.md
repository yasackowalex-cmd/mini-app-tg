---
id: fipi_01DB3F
exam: ЕГЭ
kim: 22
section: Механика
theme: МЕХАНИКА (ВЫСОКИЙ УРОВЕНЬ СЛОЖНОСТИ)
topic: 1.3.3
level: П
type: расчётная (часть 2)
answer: "3,25"
unit: "м"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 01DB3F)
---

## Условие

Небольшой кубик массой $m = 1$~кг начинает скользить с нулевой начальной скоростью по гладкой горке, переходящей в «мёртвую петлю» радиусом $R = 2$~м (см. рисунок). С какой высоты $H$ был отпущен кубик, если на высоте $h = 2{,}5$~м от нижней точки петли сила давления кубика на стенку петли $F = 5$~Н? Сделайте рисунок с указанием сил, поясняющий решение.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=0.85, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-0.3,-0.15) rectangle (6.2,0); \draw[thick] (-0.3,0) -- (6.2,0);
  \draw[thick] (0,3.2) .. controls (0.4,0.6) and (1.6,0) .. (4.0,0);
  \draw[thick] (4.0,1.5) circle (1.5);
  \fill (4.0,1.5) circle (1.3pt) node[above] {$O$};
  \draw[-{Stealth[scale=0.6]}] (4.0,1.5) -- (3.0,0.38); \node at (3.35,1.05) {$R$};
  \draw[thick, fill=brandSecondary!45, shift={(0.237,2.786)}, rotate=11.88] (-0.16,-0.16) rectangle (0.16,0.16);
  \draw[thick, fill=brandSecondary!45, shift={(5.297,1.835)}, rotate=14.48] (-0.16,-0.16) rectangle (0.16,0.16);
  \draw[thin] (-0.5,3.2) -- (0,3.2); \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (-0.35,0) -- (-0.35,3.2) node[midway, left] {$H$};
  \draw[thin] (5.5,1.875) -- (6.1,1.875); \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (5.95,0) -- (5.95,1.875) node[midway, right] {$h$};
\end{tikzpicture}
```

## Подсказка

Скорость в точке на высоте $h$ найдите из закона сохранения энергии; запишите второй закон Ньютона в проекции на радиус.

## Решение

Горка и петля гладкие, сила реакции перпендикулярна скорости и работы не совершает, поэтому механическая энергия кубика сохраняется. В точке на высоте $h$ кубик движется по окружности радиусом $R$; по второму закону Ньютона проекция равнодействующей на направление к центру $O$ равна $\dfrac{mv^2}{R}$. По третьему закону Ньютона кубик давит на стенку с силой, равной силе реакции $N$.

Кубик выше центра петли на $h - R = 0{,}5$~м. Радиус, проведённый к кубику, составляет с горизонталью угол $\varphi$, $\sin\varphi = \dfrac{h - R}{R} = 0{,}25$. На кубик действуют сила тяжести и сила реакции $\vec N$, направленная к центру (рис. 1).

```latex
\begin{tikzpicture}[scale=0.85, every node/.style={font=\small}]
  \draw[thick] (4.0,1.5) circle (1.5);
  \fill (4.0,1.5) circle (1.3pt) node[left] {$O$};
  \draw[dashed, thin] (2.3,1.5) -- (5.5,1.5);
  \coordinate (P) at (5.452,1.875);
  \fill[brandSecondary] (P) circle (2pt);
  \draw[dashed, thin] (4.0,1.5) -- (P);
  \draw (4.45,1.5) arc (0:14.5:0.45); \node at (4.62,1.58) {\scriptsize $\varphi$};
  \draw[Fvec] (P) -- ++(-0.58,-0.15) node[above, yshift=2pt] {$\vec N$};
  \draw[Fvec] (P) -- ++(0,-1.1) node[right] {$m\vec g$};
  \draw[thin] (P) -- (6.4,1.875); \draw[thin] (4.0,0) -- (6.4,0);
  \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (6.3,0) -- (6.3,1.875) node[midway, right] {$h$};
\end{tikzpicture}
```

Закон сохранения энергии: $mv^2 = 2mg(H - h)$.

Второй закон Ньютона в проекции на направление к центру: $N + mg\sin\varphi = \dfrac{mv^2}{R}$:

$5 + 10\cdot 0{,}25 = \dfrac{2\cdot 10\cdot(H - 2{,}5)}{2}$, $7{,}5 = 10(H - 2{,}5)$, $H = 3{,}25$~м.

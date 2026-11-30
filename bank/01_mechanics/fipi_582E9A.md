---
id: fipi_582E9A
exam: ЕГЭ
kim: 22
section: Механика
theme: МЕХАНИКА (ВЫСОКИЙ УРОВЕНЬ СЛОЖНОСТИ)
topic: 1.3.3
level: П
type: расчётная (часть 2)
answer: "0,02"
unit: "Дж"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 582E9A)
---

## Условие

Небольшая шайба массой $m = 10$~г, начав движение из нижней точки закреплённого вертикального гладкого кольца радиусом $R = 0{,}14$~м, скользит по его внутренней поверхности. На высоте $h = 0{,}18$~м она отрывается от кольца и свободно падает. Какую кинетическую энергию имела шайба в начале движения? Сделайте рисунок с указанием сил, действующих на шайбу в точке $A$.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.1, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-1.6,-0.15) rectangle (2.0,0); \draw[thick] (-1.6,0) -- (2.0,0);
  \draw[thick] (0,1.2) circle (1.2);
  \fill (0,1.2) circle (1.1pt);
  \draw[-{Stealth[scale=0.6]}] (0,1.2) -- (-0.75,1.94); \node at (-0.6,1.45) {$R$};
  \draw[thick, fill=brandSecondary!45] (-0.18,0) rectangle (0.18,0.13);
  \draw[vvec] (0.25,0.3) -- (0.75,0.3) node[above] {$\vec v$};
  \node[below] at (0,-0.15) {$O$};
  \fill (1.150,1.543) circle (1.3pt) node[above right] {$A$};
  \draw[thin] (1.150,1.543) -- (1.75,1.543);
  \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (1.65,0) -- (1.65,1.543) node[midway, right] {$h$};
\end{tikzpicture}
```

## Подсказка

В точке отрыва сила реакции равна нулю. Запишите второй закон Ньютона в проекции на радиус и закон сохранения энергии.

## Решение

Точка отрыва $A$ выше центра кольца на $h - R = 0{,}04$~м. Радиус $O_1A$ составляет с горизонталью угол $\varphi$: $\sin\varphi = \dfrac{h - R}{R} = \dfrac{0{,}04}{0{,}14} = \dfrac27$.

В момент отрыва сила реакции кольца равна нулю, на шайбу действует только сила тяжести (рис. 1).

```latex
\begin{tikzpicture}[scale=1.4, every node/.style={font=\small}]
  \draw[thick] (0,1.2) circle (1.2);
  \fill (0,1.2) circle (1.1pt) node[below left] {$O_1$};
  \draw[dashed, thin] (-1.3,1.2) -- (1.5,1.2);
  \draw[dashed, thin] (0,1.2) -- (1.150,1.543);
  \draw (0.5,1.2) arc (0:16.6:0.5); \node at (0.68,1.3) {\scriptsize $\varphi$};
  \fill[brandSecondary] (1.150,1.543) circle (1.6pt) node[right] {$A$};
  \draw[Fvec] (1.150,1.543) -- (1.150,0.75) node[right] {$m\vec g$};
  \draw[vvec] (1.150,1.543) -- (0.94,2.25) node[above] {$\vec v$};
\end{tikzpicture}
```

Второй закон Ньютона в проекции на направление к центру: $mg\sin\varphi = \dfrac{mv^2}{R}$, $v^2 = gR\sin\varphi = 10\cdot 0{,}14\cdot\dfrac27 = 0{,}4$~м²/с².

Кольцо гладкое, сила реакции работы не совершает, механическая энергия сохраняется:

$E_0 = \dfrac{mv^2}{2} + mgh = 0{,}01\cdot 0{,}2 + 0{,}01\cdot 10\cdot 0{,}18 = 0{,}002 + 0{,}018 = 0{,}02$~Дж.

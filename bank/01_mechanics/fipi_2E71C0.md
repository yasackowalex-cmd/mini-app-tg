---
id: fipi_2E71C0
exam: ЕГЭ
kim: 22
section: Механика
theme: МОМЕНТ СИЛЫ. СТАТИКА
topic: 1.4.1
level: П
type: расчётная (часть 2)
answer: "350"
unit: "Н"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 2E71C0)
---

## Условие

Груз массой $M = 75$~кг медленно поднимают с помощью рычага, приложив вертикальную силу $\vec F$ (см. рисунок). Рычаг, сделанный из однородного стержня массой $m = 10$~кг и длиной $L = 4$~м, шарнирно закреплён. Определите модуль силы $\vec F$, если расстояние $b$ от оси шарнира до точки подвеса груза равно $1{,}6$~м. Считать, что трение в шарнире отсутствует.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-1.4,-0.2) rectangle (0.3,0); \fill[pattern=north east lines, pattern color=brandSecondary!60] (0.3,-2.8) rectangle (0.5,0);
  \draw[thick] (-1.4,0) -- (0.5,0) -- (0.5,-2.8);
  \draw[thick] (-0.25,0) -- (0,0.6) -- (0.25,0);
  \draw[thick, fill=white] (0,0.6) circle (0.12);
  \draw[line width=2.4pt, brandSecondary] (0,0.6) -- (4.0,0.6);
  \node[below] at (3.3,0.55) {$m$};
  \draw[thick] (1.6,0.6) -- (1.6,-1.6); \draw[thick, fill=white] (1.25,-2.3) rectangle (1.95,-1.6); \node at (1.6,-1.95) {$M$};
  \draw[Fvec] (4.0,0.6) -- (4.0,1.8) node[right] {$\vec F$};
  \draw[thin] (0,0.75) -- (0,1.6); \draw[thin] (1.6,0.75) -- (1.6,1.1);
  \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (0,1.0) -- (1.6,1.0) node[midway, above] {$b$};
  \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (0,1.5) -- (4.0,1.5) node[midway, above] {$L$};
\end{tikzpicture}
```

## Подсказка

Запишите правило моментов относительно шарнира: силу тяжести стержня приложите в его середине.

## Решение

Груз поднимают медленно, поэтому рычаг находится в равновесии. На рычаг действуют сила $\vec F$ (плечо $L$), сила тяжести стержня $m\vec g$ (приложена в середине, плечо $\dfrac{L}{2}$), сила натяжения нити $\vec T$, равная по модулю весу груза $Mg$ (плечо $b$), и сила реакции шарнира $\vec R$ (рис. 1).

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[thick] (-0.25,0) -- (0,0.6) -- (0.25,0); \draw[thick] (-0.5,0) -- (0.5,0);
  \draw[thick, fill=white] (0,0.6) circle (0.12);
  \draw[line width=2.4pt, brandSecondary] (0,0.6) -- (4.0,0.6);
  \draw[Fvec] (1.6,0.6) -- (1.6,-0.6) node[below] {$\vec T$};
  \draw[Fvec] (2.0,0.6) -- (2.0,-0.1) node[below] {$m\vec g$};
  \draw[Fvec] (4.0,0.6) -- (4.0,1.8) node[right] {$\vec F$};
  \draw[Fvec] (0,0.6) -- (0,1.3) node[left] {$\vec R$};
  \draw[thin] (1.6,0.75) -- (1.6,1.05); \draw[thin] (2.0,0.75) -- (2.0,1.6); \draw[thin] (0,1.35) -- (0,2.1);
  \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (0,0.95) -- (1.6,0.95) node[midway, above] {$b$};
  \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (0,1.5) -- (2.0,1.5) node[midway, above] {$L/2$};
  \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (0,2.0) -- (4.0,2.0) node[midway, above] {$L$};
\end{tikzpicture}
```

Правило моментов относительно оси шарнира (момент $\vec R$ равен нулю): момент силы $F$ против часовой стрелки равен сумме моментов по часовой стрелке:

$FL = Mgb + mg\dfrac{L}{2}$.

$F = \dfrac{Mgb + mgL/2}{L} = \dfrac{750\cdot 1{,}6 + 100\cdot 2}{4} = \dfrac{1200 + 200}{4} = 350$~Н.

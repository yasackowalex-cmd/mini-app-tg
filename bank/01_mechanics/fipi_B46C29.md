---
id: fipi_B46C29
exam: ЕГЭ
kim: 22
section: Механика
theme: МЕХАНИКА (ВЫСОКИЙ УРОВЕНЬ СЛОЖНОСТИ)
topic: 1.3.3
level: П
type: расчётная (часть 2)
answer: "30"
unit: "°"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание B46C29)
---

## Условие

Шарик падает с высоты $H = 2$~м над поверхностью Земли из состояния покоя. На высоте $h = 1$~м он абсолютно упруго ударяется о доску, расположенную под углом к горизонту (см. рисунок). После этого удара шарик поднялся на максимальную высоту $h_1 = 1{,}25$~м от поверхности Земли. Какой угол $\alpha$ составляет доска с горизонтом? Сопротивлением воздуха пренебречь.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=0.9, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-0.8,-0.15) rectangle (4.4,0); \draw[thick] (-0.8,0) -- (4.4,0);
  \draw[thick, fill=white] (0,4) circle (0.12);
  \draw[dashed, thin] (0,3.88) -- (0,2.05);
  \draw[very thick] (-0.45,2.26) -- (0.45,1.74);
  \draw[dashed, thin] (-0.6,2.0) -- (0.6,2.0);
  \draw (0.4,2.0) arc (0:-30:0.4); \node at (0.68,1.86) {$\alpha$};
  \draw[dashed] plot[domain=0:0.42, samples=30] ({7.746*\x}, {2 + 2*(2.236*\x - 5*\x*\x)});
  \draw[thin] (-1.15,4) -- (-0.1,4); \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (-1.1,0) -- (-1.1,4) node[midway, left] {$H$};
  \draw[thin] (0,2.0) -- (0,0); \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (0.15,0) -- (0.15,1.72) node[midway, right] {$h$};
  \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (1.73,0) -- (1.73,2.5) node[midway, right] {$h_1$};
\end{tikzpicture}
```

## Подсказка

Найдите вертикальную проекцию скорости сразу после удара по высоте подъёма, а модуль скорости — по высоте падения.

## Решение

Скорость шарика перед ударом: $v^2 = 2g(H - h) = 20$~м²/с². Удар абсолютно упругий, поэтому модуль скорости не меняется, а угол отражения равен углу падения.

После удара шарик поднимается ещё на $h_1 - h = 0{,}25$~м. В верхней точке остаётся только горизонтальная скорость, поэтому вертикальная проекция сразу после удара: $v_y^2 = 2g(h_1 - h) = 5$~м²/с².

$\sin\gamma = \dfrac{v_y}{v} = \sqrt{\dfrac{5}{20}} = \dfrac12$, т. е. скорость после удара направлена под углом $\gamma = 30^\circ$ к горизонту, или $60^\circ$ к вертикали.

Нормаль к доске составляет с вертикалью угол $\alpha$, а скорость отражается симметрично относительно нормали, поэтому угол между падающей вертикальной скоростью и отражённой равен $2\alpha$ (рис. 1):

```latex
\begin{tikzpicture}[scale=1.2, every node/.style={font=\small}]
  \draw[very thick] (-1.04,0.6) -- (1.04,-0.6);
  \draw[dashed, thin] (-1.2,0) -- (1.2,0);
  \draw[dashed, thin] (0,0) -- (0.6,1.04) node[above] {нормаль};
  \draw[dashed, thin] (0,0) -- (0,1.5);
  \draw[vvec] (0,1.5) -- (0,0.06) node[pos=0.25, left] {$\vec v$};
  \draw[vvec] (0,0) -- (1.3,0.75) node[right] {$\vec v\,'$};
  \draw (0.8,0) arc (0:30:0.8); \node at (0.98,0.22) {\scriptsize $30^\circ$};
  \draw (0,0.45) arc (90:60:0.45); \node at (0.12,0.65) {\scriptsize $\alpha$};
  \draw (0.39,0.225) arc (30:60:0.45); \node at (0.55,0.5) {\scriptsize $\alpha$};
  \draw (0.7,-0.404) arc (-30:0:0.8); \node at (0.98,-0.2) {\scriptsize $\alpha$};
\end{tikzpicture}
```

$2\alpha = 60^\circ$, $\alpha = 30^\circ$.

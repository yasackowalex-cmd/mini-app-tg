---
id: fipi_5BCC1F
exam: ЕГЭ
kim: 22
section: Механика
theme: МЕХАНИКА (ВЫСОКИЙ УРОВЕНЬ СЛОЖНОСТИ)
topic: 1.3.3
level: П
type: расчётная (часть 2)
answer: "0,15"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 5BCC1F)
---

## Условие

Небольшая шайба после удара скользит вверх по наклонной плоскости из точки $A$ (см. рисунок). В точке касания $B$ наклонная плоскость без излома переходит в наружную поверхность горизонтальной трубы радиусом $R = 0{,}4$~м. Если в точке $A$ скорость шайбы превосходит $v_0 = 4$~м/с, то в точке $B$ шайба отрывается от опоры. Длина наклонной плоскости $AB$ $L = 1$~м, угол $\alpha = 30^\circ$. Найдите коэффициент трения $\mu$ между наклонной плоскостью и шайбой.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[thick] (-0.3,0) -- (4.2,0);
  \draw[thick] (0,0) -- (2.598,1.5);
  \draw[thick] (2.998,0.807) circle (0.8);
  \fill (2.998,0.807) circle (1.1pt);
  \draw[-{Stealth[scale=0.6]}] (2.998,0.807) -- (3.564,1.373); \node at (3.45,0.95) {$R$};
  \fill (2.598,1.5) circle (1.3pt) node[above left] {$B$};
  \draw (0.7,0) arc (0:30:0.7); \node at (0.9,0.2) {$\alpha$};
  \node[below] at (0,0) {$A$};
  \draw[thick, fill=brandSecondary!45, rotate around={30:(0.2,0.115)}] (0.05,0.03) rectangle (0.35,0.18);
  \draw[vvec] (0.35,0.42) -- (1.05,0.82) node[above left] {$\vec v_0$};
\end{tikzpicture}
```

## Подсказка

Запишите условие отрыва в точке B (сила реакции равна нулю) и закон изменения энергии на участке AB.

## Решение

При $v_A = v_0$ шайба отрывается в точке $B$ на границе: сила реакции там равна нулю. Радиус $OB$ перпендикулярен наклонной плоскости, поэтому составляет угол $\alpha$ с вертикалью (рис. 1).

```latex
\begin{tikzpicture}[scale=1.3, every node/.style={font=\small}]
  \draw[thick] (1.6,0.43) -- (2.598,1.5);
  \draw[thick] (2.998,0.807) circle (0.8);
  \fill (2.998,0.807) circle (1.1pt) node[below right] {$O$};
  \draw[dashed] (2.998,0.807) -- (2.598,1.5); \draw[dashed] (2.998,0.807) -- (2.998,1.75);
  \draw (2.998,1.107) arc (90:120:0.3); \node at (2.9,1.25) {\scriptsize $\alpha$};
  \fill[brandSecondary] (2.598,1.5) circle (1.6pt) node[above left] {$B$};
  \draw[Fvec] (2.598,1.5) -- (2.598,0.6) node[below] {$m\vec g$};
  \draw[vvec] (2.598,1.5) -- (3.29,1.9) node[above] {$\vec v_B$};
\end{tikzpicture}
```

Второй закон Ньютона в проекции на направление к центру трубы: $mg\cos\alpha = \dfrac{mv_B^2}{R}$, $v_B^2 = gR\cos\alpha$.

На наклонной плоскости $N = mg\cos\alpha$, сила трения $\mu mg\cos\alpha$. Изменение механической энергии равно работе силы трения:

$\dfrac{mv_B^2}{2} + mgL\sin\alpha - \dfrac{mv_0^2}{2} = -\mu mg\cos\alpha\cdot L$.

$\mu = \dfrac{v_0^2 - v_B^2 - 2gL\sin\alpha}{2gL\cos\alpha} = \dfrac{16 - 10\cdot 0{,}4\cdot 0{,}866 - 2\cdot 10\cdot 0{,}5}{2\cdot 10\cdot 0{,}866} = \dfrac{2{,}54}{17{,}3} \approx 0{,}15$.

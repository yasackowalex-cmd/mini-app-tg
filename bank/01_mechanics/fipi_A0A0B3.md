---
id: fipi_A0A0B3
exam: ЕГЭ
kim: 26
section: Механика
theme: СИЛА ТРЕНИЯ
topic: 1.2.4
level: В
type: расчётная (часть 2)
answer: "0,18"
unit: "м/с²"
has_image: false
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание A0A0B3)
---

## Условие

На горизонтальном столе лежит деревянный брусок. Коэффициент трения между поверхностью стола и бруском $\mu = 0{,}1$. Если приложить к бруску силу, направленную вверх под углом $\alpha = 45^\circ$ к горизонту, то брусок будет двигаться по столу равномерно прямолинейно. С каким ускорением будет двигаться этот брусок по столу, если приложить к нему такую же по модулю силу, направленную вверх под углом $\beta = 30^\circ$ к горизонту? Сделайте рисунок с указанием сил, действующих на брусок.

## Рисунок (TikZ)



## Подсказка

Сила $F$ прижимает брусок к столу слабее, чем $mg$: $N = mg - F\sin\alpha$. Из первого опыта выразите $F$ через $mg$.

## Решение

На брусок действуют сила тяжести $m\vec g$, сила $\vec F$, сила нормальной реакции $\vec N$ и сила трения скольжения $\vec F_{\text{тр}}$ (рис. 1).

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \fill[brandSecondary!25] (-2.2,-0.2) rectangle (2.4,0); \draw[thick] (-2.2,0) -- (2.4,0);
  \draw[thick, fill=brandSecondary!30] (-0.7,0) rectangle (0.7,0.8);
  \draw[Fvec] (0,0.4) -- (1.3,1.7) node[right] {$\vec F$};
  \draw (0.5,0.4) arc (0:45:0.5); \node at (0.75,0.62) {$\alpha$};
  \draw[dashed, brandSecondary!55] (0,0.4) -- (1.0,0.4);
  \draw[Fvec] (-0.2,0.8) -- (-0.2,1.7) node[left] {$\vec N$};
  \draw[Fvec] (0,0.4) -- (0,-0.8) node[below] {$m\vec g$};
  \draw[Fvec] (-0.7,0.1) -- (-1.7,0.1) node[above] {$\vec F_{\text{тр}}$};
\end{tikzpicture}
```

По вертикали ускорения нет: $N + F\sin\alpha = mg$, $N = mg - F\sin\alpha$. Сила трения $F_{\text{тр}} = \mu(mg - F\sin\alpha)$.

При угле $\alpha$ движение равномерное: $F\cos\alpha = \mu(mg - F\sin\alpha)$, откуда $F = \dfrac{\mu mg}{\cos\alpha + \mu\sin\alpha} = \dfrac{0{,}1mg}{0{,}707\cdot 1{,}1} \approx 0{,}129mg$.

При угле $\beta$ по второму закону Ньютона $ma = F\cos\beta - \mu(mg - F\sin\beta)$:

$a = g\left(0{,}129\cdot 0{,}866 - 0{,}1\cdot(1 - 0{,}129\cdot 0{,}5)\right) = 10\cdot(0{,}1117 - 0{,}0936) \approx 0{,}18~\text{м/с}^2$.

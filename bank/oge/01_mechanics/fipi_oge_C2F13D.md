---
id: fipi_oge_C2F13D
exam: ОГЭ
kim: 20
section: Механика
theme: МЕХАНИЧЕСКАЯ РАБОТА. МОЩНОСТЬ. КПД
topic: 1.3.2
level: П
type: расчётная (часть 2)
answer: "800"
unit: "м"
has_image: false
author_task: false
tags: [МЕХАНИКА, РАБОТА, ТРЕНИЕ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание C2F13D)
---

## Условие

Автомобиль массой $1{,}2$~т движется по горизонтальной поверхности равномерно и прямолинейно. На какое расстояние переместился автомобиль, если силой тяги была совершена работа $960$~кДж? Коэффициент трения равен $0{,}1$.

## Рисунок (TikZ)



## Подсказка

При равномерном движении сила тяги равна силе трения.

## Решение

Дано: $m = 1200$~кг, $A = 960\,000$~Дж, $\mu = 0{,}1$, $g = 10~\dfrac{\text{м}}{\text{с}^2}$. Найти $s$.

1. На автомобиль действуют сила тяжести, сила реакции опоры, сила тяги и сила трения.

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-1.6,-0.18) rectangle (2.2,0);
  \draw[thick] (-1.6,0) -- (2.2,0);
  \draw[thick, fill=brandSecondary!25] (-0.6,0) rectangle (0.6,0.6);
  \draw[Fvec] (0.6,0.3) -- (1.8,0.3) node[above] {$\vec F_\text{т}$};
  \draw[Fvec] (-0.6,0.05) -- (-1.4,0.05) node[above] {$\vec F_\text{тр}$};
  \draw[Fvec] (0,0.3) -- (0,1.3) node[left] {$\vec N$};
  \draw[Fvec] (0,0.3) -- (0,-0.7) node[right] {$m\vec g$};
\end{tikzpicture}
```

2. Движение равномерное, поэтому $F_\text{т} = F_\text{тр} = \mu mg = 0{,}1\cdot 1200\cdot 10 = 1200$~Н.

3. $A = F_\text{т}s$, откуда $s = \dfrac{A}{F_\text{т}} = \dfrac{960\,000}{1200} = 800$~м.

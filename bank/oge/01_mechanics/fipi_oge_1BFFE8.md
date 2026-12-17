---
id: fipi_oge_1BFFE8
exam: ОГЭ
kim: 20
section: Механика
theme: МЕХАНИЧЕСКАЯ РАБОТА. МОЩНОСТЬ. КПД
topic: 1.3.2
level: П
type: расчётная (часть 2)
answer: "2"
unit: "м"
has_image: false
author_task: false
tags: [МЕХАНИКА, ТРЕНИЕ, ЭНЕРГИЯ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 1BFFE8)
---

## Условие

Брусок массой $100$~г движется по гладкой горизонтальной поверхности. Со скоростью $4~\dfrac{\text{м}}{\text{с}}$ он подъезжает к границе, где гладкая поверхность заканчивается и начинается шероховатая. Коэффициент трения скольжения бруска по шероховатой поверхности равен $0{,}4$. Какое расстояние брусок пройдёт по шероховатой поверхности до полной остановки?

## Рисунок (TikZ)



## Подсказка

Вся кинетическая энергия бруска уходит на работу против силы трения.

## Решение

Дано: $m = 0{,}1$~кг, $v_0 = 4~\dfrac{\text{м}}{\text{с}}$, $\mu = 0{,}4$, $g = 10~\dfrac{\text{м}}{\text{с}^2}$. Найти $s$.

1. На шероховатой поверхности на брусок действует сила трения $F_\text{тр} = \mu mg$, направленная против движения.

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-1.6,-0.18) rectangle (2.2,0);
  \draw[thick] (-1.6,0) -- (2.2,0);
  \draw[thick, fill=brandSecondary!25] (-0.6,0) rectangle (0.6,0.6);
  \draw[Fvec] (-0.6,0.05) -- (-1.4,0.05) node[above] {$\vec F_\text{тр}$};
  \draw[Fvec] (0,0.3) -- (0,1.3) node[left] {$\vec N$};
  \draw[Fvec] (0,0.3) -- (0,-0.7) node[right] {$m\vec g$};
  \draw[-{Stealth}, thick, brandPrimary] (0.9,1.0) -- (1.6,1.0) node[right] {$\vec v$};
\end{tikzpicture}
```

2. Работа силы трения равна изменению кинетической энергии: $\mu mgs = \dfrac{mv_0^2}{2}$.

3. $s = \dfrac{v_0^2}{2\mu g} = \dfrac{4^2}{2\cdot 0{,}4\cdot 10} = 2$~м.

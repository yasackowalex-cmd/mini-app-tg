---
id: fipi_63FE2B
exam: ЕГЭ
kim: 22
section: Механика
theme: КИНЕТИЧЕСКАЯ И ПОТЕНЦИАЛЬНАЯ ЭНЕРГИЯ. ЗСЭ
topic: 1.3.3
level: П
type: расчётная (часть 2)
answer: "87,5"
unit: "кДж"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 63FE2B)
---

## Условие

Автомобиль массой $1750$~кг двигался по прямолинейному участку дороги вдоль оси $OX$. Координата автомобиля изменялась с течением времени согласно графику, приведённому на рисунке. Определите максимальную кинетическую энергию автомобиля на этом участке дороги.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.6cm, y=0.0017cm, every node/.style={font=\footnotesize}]
  \foreach \x in {1,...,7} \draw[gray!45, thin, dashed] (\x,0) -- (\x,1800);
  \foreach \y in {300,600,...,1800} \draw[gray!45, thin, dashed] (0,\y) -- (7,\y);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (7.8,0) node[right] {$t$, мин};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,2050) node[above] {$x$, м};
  \foreach \y in {600,1200,1800} \node[left] at (0,\y) {$\y$};
  \node[below left] at (0,0) {$0$};
  \foreach \x in {2,4,6} \node[below] at (\x,0) {$\x$};
  \draw[ultra thick, brandPrimary] (0,600) -- (1,300);
  \draw[ultra thick, brandPrimary] plot[smooth, tension=0.7] coordinates {(1,300) (1.25,220) (1.5,200) (1.75,220) (2,300)};
  \draw[ultra thick, brandPrimary] (2,300) -- (3.2,1020);
  \draw[ultra thick, brandPrimary] plot[smooth, tension=0.6] coordinates {(3.2,1020) (3.45,1140) (3.8,1220)};
  \draw[ultra thick, brandPrimary] (3.8,1220) -- (7,1600);
\end{tikzpicture}
```

## Подсказка

Найдите по графику участок, где координата меняется быстрее всего.

## Решение

Модуль скорости равен модулю наклона графика $x(t)$. Наклон наибольший на прямолинейном участке от $2$ до $3$ мин: за $1$ мин координата увеличилась с $300$ до $900$~м.

$v_{\max} = \dfrac{\Delta x}{\Delta t} = \dfrac{600~\text{м}}{60~\text{с}} = 10$~м/с.

На других участках наклон меньше: от $0$ до $1$ мин — $300$~м за минуту, после $4$ мин — около $130$~м за минуту.

$E_{\max} = \dfrac{mv_{\max}^2}{2} = \dfrac{1750\cdot 10^2}{2} = 87\,500~\text{Дж} = 87{,}5$~кДж.

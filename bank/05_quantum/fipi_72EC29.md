---
id: fipi_72EC29
exam: ЕГЭ
kim: 16
section: Квантовая физика
theme: ФИЗИКА ЯДРА. РАДИОАКТИВНЫЙ РАСПАД. СТРОЕНИЕ АТОМА
topic: 4.6
level: Б
type: расчётная
answer: "1"
unit: ""
has_image: true
author_task: false
tags: [КВАНТОВАЯ_ФИЗИКА, РАДИОАКТИВНЫЙ_РАСПАД, ПЕРИОД_ПОЛУРАСПАДА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 72EC29)
---

## Условие

Ядра платины $^{197}_{\;78}\text{Pt}$ испытывают $\beta^-$-распад с периодом полураспада $20$~ч. В момент начала наблюдения в образце содержится $8\cdot 10^{17}$ ядер платины (см. рисунок). Через какую из точек (1, 2, 3 или 4), кроме точки $A$, пройдёт график зависимости от времени числа ещё нераспавшихся ядер радиоактивной платины в образце?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.05000cm, y=0.36000cm, every node/.style={font=\footnotesize}]
  \foreach \x in {20,40,...,120} \draw[gray!35, thin] (\x,0) -- (\x,10);
  \foreach \y in {1,...,10} \draw[gray!35, thin] (0,\y) -- (120,\y);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (129.6,0) node[right] {$t$, ч};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,11.2) node[above] {$N$, $10^{17}$};
  \foreach \y in {2,4,...,10} \node[left] at (0,\y) {$\y$};
  \node[below left] at (0,0) {$0$};
  \foreach \x in {20,40,...,120} \node[below] at (\x,0) {$\x$};
  \fill[brandPrimary] (0,8) circle (2.2pt); \node[above right] at (0,8) {$A$}; \fill[brandPrimary] (20,4) circle (2.2pt); \node[above right] at (20,4) {$1$}; \fill[brandPrimary] (40,2.5) circle (2.2pt); \node[above right] at (40,2.5) {$2$}; \fill[brandPrimary] (60,2) circle (2.2pt); \node[above right] at (60,2) {$3$}; \fill[brandPrimary] (80,1.5) circle (2.2pt); \node[above right] at (80,1.5) {$4$};
\end{tikzpicture}
```

## Подсказка

Период полураспада — время, за которое число нераспавшихся ядер уменьшается вдвое: $N = N_0\cdot 2^{-t/T}$.

## Решение

За каждый период полураспада ($20$~ч) число ядер платины уменьшается вдвое: при $t = 20$~ч $N = 4\cdot 10^{17}$, при $t = 40$~ч $N = 2\cdot 10^{17}$, при $t = 60$~ч $N = 1\cdot 10^{17}$, при $t = 80$~ч $N = 0{,}5\cdot 10^{17}$.

Точка 1 ($20$~ч; $4\cdot 10^{17}$) лежит на графике. Точки 2 ($2{,}5\cdot 10^{17}$ при $40$~ч), 3 ($2\cdot 10^{17}$ при $60$~ч) и 4 ($1{,}5\cdot 10^{17}$ при $80$~ч) — нет.

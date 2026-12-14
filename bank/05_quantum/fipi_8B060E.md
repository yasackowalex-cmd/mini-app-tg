---
id: fipi_8B060E
exam: ЕГЭ
kim: 16
section: Квантовая физика
theme: ФИЗИКА ЯДРА. РАДИОАКТИВНЫЙ РАСПАД. СТРОЕНИЕ АТОМА
topic: 4.6
level: Б
type: расчётная
answer: "2"
unit: ""
has_image: true
author_task: false
tags: [КВАНТОВАЯ_ФИЗИКА, РАДИОАКТИВНЫЙ_РАСПАД, ПЕРИОД_ПОЛУРАСПАДА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 8B060E)
---

## Условие

Ядра нептуния $^{240}_{\;93}\text{Np}$ испытывают $\beta^-$-распад с периодом полураспада $60$~мин. В момент начала наблюдения в образце содержится $8\cdot 10^{20}$ ядер нептуния. Через какую из точек (1, 2, 3 или 4), кроме точки $A$, пройдёт график зависимости от времени числа ядер радиоактивного нептуния в образце?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.02500cm, y=0.36000cm, every node/.style={font=\footnotesize}]
  \foreach \x in {30,60,...,240} \draw[gray!35, thin] (\x,0) -- (\x,10);
  \foreach \y in {1,...,10} \draw[gray!35, thin] (0,\y) -- (240,\y);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (259.2,0) node[right] {$t$, мин};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,11.2) node[above] {$N$, $10^{20}$};
  \foreach \y in {2,4,...,10} \node[left] at (0,\y) {$\y$};
  \node[below left] at (0,0) {$0$};
  \foreach \x in {60,120,...,240} \node[below] at (\x,0) {$\x$};
  \fill[brandPrimary] (0,8) circle (2.2pt); \node[above right] at (0,8) {$A$}; \fill[brandPrimary] (60,5) circle (2.2pt); \node[above right] at (60,5) {$1$}; \fill[brandPrimary] (120,2) circle (2.2pt); \node[above right] at (120,2) {$2$}; \fill[brandPrimary] (210,1) circle (2.2pt); \node[above right] at (210,1) {$3$}; \fill[brandPrimary] (240,0) circle (2.2pt); \node[above right] at (240,0) {$4$};
\end{tikzpicture}
```

## Подсказка

Период полураспада — время, за которое число нераспавшихся ядер уменьшается вдвое: $N = N_0\cdot 2^{-t/T}$.

## Решение

За каждый период полураспада ($60$~мин) число ядер нептуния уменьшается вдвое: при $t = 60$~мин $N = 4\cdot 10^{20}$, при $t = 120$~мин $N = 2\cdot 10^{20}$, при $t = 180$~мин $N = 1\cdot 10^{20}$, при $t = 240$~мин $N = 0{,}5\cdot 10^{20}$.

Точка 1 ($60$~мин; $5\cdot 10^{20}$), точка 3 ($210$~мин; $1\cdot 10^{20}$) и точка 4 ($240$~мин; $0$) этим значениям не соответствуют. Через точку 2 ($120$~мин; $2\cdot 10^{20}$) график проходит.

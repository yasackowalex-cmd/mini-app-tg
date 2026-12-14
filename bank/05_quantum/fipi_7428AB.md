---
id: fipi_7428AB
exam: ЕГЭ
kim: 16
section: Квантовая физика
theme: ФИЗИКА ЯДРА. РАДИОАКТИВНЫЙ РАСПАД. СТРОЕНИЕ АТОМА
topic: 4.6
level: Б
type: расчётная
answer: "5"
unit: "ч"
has_image: true
author_task: false
tags: [КВАНТОВАЯ_ФИЗИКА, РАДИОАКТИВНЫЙ_РАСПАД, ПЕРИОД_ПОЛУРАСПАДА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 7428AB)
---

## Условие

Дан график зависимости числа нераспавшихся ядер некоторого изотопа от времени. Каков период полураспада этого изотопа?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.17143cm, y=0.25714cm, every node/.style={font=\footnotesize}]
  \foreach \x in {5,10,...,35} \draw[gray!35, thin] (\x,0) -- (\x,14);
  \foreach \y in {2,4,...,14} \draw[gray!35, thin] (0,\y) -- (35,\y);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (37.8,0) node[right] {$t$, ч};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,15.68) node[above] {$N$, $10^{20}$};
  \draw[ultra thick, brandPrimary, domain=0:35, samples=120] plot (\x, {12*exp(-0.138629*\x)});
  \node[below] at (5,0) {$5$}; \node[below] at (10,0) {$10$}; \node[below] at (15,0) {$15$}; \node[below] at (20,0) {$20$}; \node[below] at (25,0) {$25$}; \node[below] at (30,0) {$30$}; \node[below] at (35,0) {$35$};
  \node[left] at (0,2) {$2$}; \node[left] at (0,4) {$4$}; \node[left] at (0,6) {$6$}; \node[left] at (0,8) {$8$}; \node[left] at (0,10) {$10$}; \node[left] at (0,12) {$12$}; \node[left] at (0,14) {$14$};
  \node[below left] at (0,0) {$0$};
\end{tikzpicture}
```

## Подсказка

Период полураспада — время, за которое число нераспавшихся ядер уменьшается вдвое: $N = N_0\cdot 2^{-t/T}$.

## Решение

Период полураспада — время, за которое число нераспавшихся ядер уменьшается вдвое. В начальный момент $N_0 = 12\cdot 10^{20}$, а значение $N_0/2 = 6\cdot 10^{20}$ график принимает при $t = 5$~ч. Ещё через столько же, при $t = 10$~ч, остаётся $N_0/4 = 3\cdot 10^{20}$, что подтверждает результат:
$$T = 5~\text{ч}.$$

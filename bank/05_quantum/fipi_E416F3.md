---
id: fipi_E416F3
exam: ЕГЭ
kim: 16
section: Квантовая физика
theme: ФИЗИКА ЯДРА. РАДИОАКТИВНЫЙ РАСПАД. СТРОЕНИЕ АТОМА
topic: 4.6
level: Б
type: расчётная
answer: "25"
unit: "мин"
has_image: true
author_task: false
tags: [КВАНТОВАЯ_ФИЗИКА, РАДИОАКТИВНЫЙ_РАСПАД, ПЕРИОД_ПОЛУРАСПАДА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание E416F3)
---

## Условие

Дан график зависимости числа нераспавшихся ядер некоторого изотопа от времени. Каков период полураспада этого изотопа?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.03429cm, y=0.51429cm, every node/.style={font=\footnotesize}]
  \foreach \x in {25,50,...,175} \draw[gray!35, thin] (\x,0) -- (\x,7);
  \foreach \y in {1,2,...,7} \draw[gray!35, thin] (0,\y) -- (175,\y);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (189,0) node[right] {$t$, мин};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,7.84) node[above] {$N$, $10^{20}$};
  \draw[ultra thick, brandPrimary, domain=0:175, samples=120] plot (\x, {6*exp(-0.027726*\x)});
  \node[below] at (25,0) {$25$}; \node[below] at (50,0) {$50$}; \node[below] at (75,0) {$75$}; \node[below] at (100,0) {$100$}; \node[below] at (125,0) {$125$}; \node[below] at (150,0) {$150$}; \node[below] at (175,0) {$175$};
  \node[left] at (0,1) {$1$}; \node[left] at (0,2) {$2$}; \node[left] at (0,3) {$3$}; \node[left] at (0,4) {$4$}; \node[left] at (0,5) {$5$}; \node[left] at (0,6) {$6$}; \node[left] at (0,7) {$7$};
  \node[below left] at (0,0) {$0$};
\end{tikzpicture}
```

## Подсказка

Период полураспада — время, за которое число нераспавшихся ядер уменьшается вдвое: $N = N_0\cdot 2^{-t/T}$.

## Решение

Период полураспада — время, за которое число нераспавшихся ядер уменьшается вдвое. В начальный момент $N_0 = 6\cdot 10^{20}$, а значение $N_0/2 = 3\cdot 10^{20}$ график принимает при $t = 25$~мин. Ещё через столько же, при $t = 50$~мин, остаётся $N_0/4 = 1{,}5\cdot 10^{20}$, что подтверждает результат:
$$T = 25~\text{мин}.$$

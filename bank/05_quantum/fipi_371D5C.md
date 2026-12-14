---
id: fipi_371D5C
exam: ЕГЭ
kim: 16
section: Квантовая физика
theme: ФИЗИКА ЯДРА. РАДИОАКТИВНЫЙ РАСПАД. СТРОЕНИЕ АТОМА
topic: 4.6
level: Б
type: расчётная
answer: "4"
unit: "мкс"
has_image: true
author_task: false
tags: [КВАНТОВАЯ_ФИЗИКА, РАДИОАКТИВНЫЙ_РАСПАД, ПЕРИОД_ПОЛУРАСПАДА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 371D5C)
---

## Условие

Дан график зависимости числа нераспавшихся ядер полония $^{213}_{\;84}\text{Po}$ от времени. Чему равен период полураспада этого изотопа полония?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.60000cm, y=0.72000cm, every node/.style={font=\footnotesize}]
  \foreach \x in {1,2,...,10} \draw[gray!35, thin] (\x,0) -- (\x,5);
  \foreach \y in {0.5,1.0,...,5} \draw[gray!35, thin] (0,\y) -- (10,\y);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (10.8,0) node[right] {$t$, мкс};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,5.6) node[above] {$N$, $10^{20}$};
  \draw[ultra thick, brandPrimary, domain=0:10, samples=120] plot (\x, {5*exp(-0.173287*\x)});
  \node[below] at (2,0) {$2$}; \node[below] at (4,0) {$4$}; \node[below] at (6,0) {$6$}; \node[below] at (8,0) {$8$}; \node[below] at (10,0) {$10$};
  \node[left] at (0,1) {$1$}; \node[left] at (0,2) {$2$}; \node[left] at (0,3) {$3$}; \node[left] at (0,4) {$4$}; \node[left] at (0,5) {$5$};
  \node[below left] at (0,0) {$0$};
\end{tikzpicture}
```

## Подсказка

Период полураспада — время, за которое число нераспавшихся ядер уменьшается вдвое: $N = N_0\cdot 2^{-t/T}$.

## Решение

Период полураспада — время, за которое число нераспавшихся ядер уменьшается вдвое. В начальный момент $N_0 = 5\cdot 10^{20}$, а значение $N_0/2 = 2{,}5\cdot 10^{20}$ график принимает при $t = 4$~мкс. Ещё через столько же, при $t = 8$~мкс, остаётся $N_0/4 = 1{,}25\cdot 10^{20}$, что подтверждает результат:
$$T = 4~\text{мкс}.$$

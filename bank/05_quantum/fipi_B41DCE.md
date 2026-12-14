---
id: fipi_B41DCE
exam: ЕГЭ
kim: 16
section: Квантовая физика
theme: ФИЗИКА ЯДРА. РАДИОАКТИВНЫЙ РАСПАД. СТРОЕНИЕ АТОМА
topic: 4.6
level: Б
type: расчётная
answer: "30"
unit: "мин"
has_image: true
author_task: false
tags: [КВАНТОВАЯ_ФИЗИКА, РАДИОАКТИВНЫЙ_РАСПАД, ПЕРИОД_ПОЛУРАСПАДА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание B41DCE)
---

## Условие

Дан график зависимости числа нераспавшихся ядер иода $^{128}_{\;53}\text{I}$ от времени. Чему равен период полураспада этого изотопа иода?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.12000cm, y=0.45000cm, every node/.style={font=\footnotesize}]
  \foreach \x in {10,20,...,50} \draw[gray!35, thin] (\x,0) -- (\x,8);
  \foreach \y in {2,4,...,8} \draw[gray!35, thin] (0,\y) -- (50,\y);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (54,0) node[right] {$t$, мин};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,8.96) node[above] {$N$, $10^{20}$};
  \draw[ultra thick, brandPrimary, domain=0:50, samples=120] plot (\x, {8*exp(-0.023105*\x)});
  \node[below] at (10,0) {$10$}; \node[below] at (20,0) {$20$}; \node[below] at (30,0) {$30$}; \node[below] at (40,0) {$40$}; \node[below] at (50,0) {$50$};
  \node[left] at (0,2) {$2$}; \node[left] at (0,4) {$4$}; \node[left] at (0,6) {$6$}; \node[left] at (0,8) {$8$};
  \node[below left] at (0,0) {$0$};
\end{tikzpicture}
```

## Подсказка

Период полураспада — время, за которое число нераспавшихся ядер уменьшается вдвое: $N = N_0\cdot 2^{-t/T}$.

## Решение

Период полураспада — время, за которое число нераспавшихся ядер уменьшается вдвое. В начальный момент $N_0 = 8\cdot 10^{20}$, а значение $N_0/2 = 4\cdot 10^{20}$ график принимает при $t = 30$~мин. Ещё через столько же, при $t = 60$~мин, остаётся $N_0/4 = 2\cdot 10^{20}$, что подтверждает результат:
$$T = 30~\text{мин}.$$

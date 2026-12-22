---
id: fipi_8F92A7
exam: ЕГЭ
kim: 13
section: Электродинамика
theme: КОЛЕБАТЕЛЬНЫЙ КОНТУР
topic: 3.2.3
level: Б
type: расчётная
answer: "0,002"
unit: "с"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, КОЛЕБАТЕЛЬНЫЙ_КОНТУР]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 8F92A7)
---

## Условие

В идеальном колебательном контуре (см. рисунок) напряжение между обкладками конденсатора меняется по закону $U_C = U_0\cos\omega t$, где $U_0 = 5$~В, $\omega = 1000\pi$~с$^{-1}$. Определите период колебаний напряжения на конденсаторе.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.2, every node/.style={font=\small}]
\draw[thick] (0,0) -- (1.4,0) -- (1.4,0.35); \draw[thick] (1.4,0.65) -- (1.4,1.0) -- (0,1.0);
  \draw[thick] (1.15,0.35) -- (1.65,0.35); \draw[thick] (1.15,0.65) -- (1.65,0.65);
  \draw[thick] (0,0) -- (0,0.15); \draw[thick] (0,0.85) -- (0,1.0);
  \draw[thick, decorate, decoration={coil, aspect=0.6, segment length=3pt, amplitude=4pt}] (0,0.15) -- (0,0.85);
  \node[left] at (-0.2,0.5) {$L$}; \node[right] at (1.7,0.5) {$C$};
\end{tikzpicture}
```

## Подсказка

Циклическая частота $\omega$ стоит в законе колебаний при $t$; период $T = \dfrac{2\pi}{\omega}$.

## Решение

$$T = \frac{2\pi}{\omega} = \frac{2\pi}{1000\pi} = 0{,}002~\text{с}.$$

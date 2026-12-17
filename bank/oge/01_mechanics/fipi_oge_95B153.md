---
id: fipi_oge_95B153
exam: ОГЭ
kim: 20
section: Механика
theme: ВТОРОЙ ЗАКОН НЬЮТОНА
topic: 1.2.2
level: П
type: расчётная (часть 2)
answer: "1,1"
unit: "Н"
has_image: false
author_task: false
tags: [МЕХАНИКА, ВТОРОЙ_ЗАКОН]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 95B153)
---

## Условие

Брусок массой $100$~г, подвешенный на лёгкой нити, поднимают вертикально вверх с ускорением, равным по модулю $1~\dfrac{\text{м}}{\text{с}^2}$ и направленным вверх. Чему равен модуль силы натяжения нити?

## Рисунок (TikZ)



## Подсказка

Запишите второй закон Ньютона в проекции на вертикальную ось.

## Решение

Дано: $m = 0{,}1$~кг, $a = 1~\dfrac{\text{м}}{\text{с}^2}$, $g = 10~\dfrac{\text{м}}{\text{с}^2}$. Найти $T$.

1. На брусок действуют сила тяжести $m\vec g$ (вниз) и сила натяжения нити $\vec T$ (вверх).

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \draw[thick] (0,1.6) -- (0,0.35);
  \draw[thick, fill=brandSecondary!45] (-0.4,-0.35) rectangle (0.4,0.35);
  \draw[Fvec] (0.12,0.35) -- (0.12,1.3) node[right] {$\vec T$};
  \draw[Fvec] (0,0) -- (0,-1.0) node[right] {$m\vec g$};
  \draw[-{Stealth}, thick, brandPrimary] (0.9,-0.2) -- (0.9,0.5) node[right] {$\vec a$};
\end{tikzpicture}
```

2. Второй закон Ньютона в проекции на ось, направленную вверх: $ma = T - mg$.

3. $T = m(g + a) = 0{,}1\cdot(10 + 1) = 1{,}1$~Н.

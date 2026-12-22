---
id: fipi_oge_97E962
exam: ОГЭ
kim: 20
section: Механика
theme: СИЛА УПРУГОСТИ. СИЛА ТРЕНИЯ
topic: 1.2.4
level: П
type: расчётная (часть 2)
answer: "0,3"
unit: "Н"
has_image: false
author_task: false
tags: [МЕХАНИКА, ТРЕНИЕ, ВТОРОЙ_ЗАКОН]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 97E962)
---

## Условие

Брусок массой $100$~г покоится на горизонтальной поверхности. Какую силу, направленную горизонтально, нужно приложить к бруску, чтобы он мог двигаться с ускорением $2~\dfrac{\text{м}}{\text{с}^2}$? Коэффициент трения между бруском и поверхностью равен $0{,}1$.

## Рисунок (TikZ)



## Подсказка

Запишите второй закон Ньютона в проекции на направление движения.

## Решение

Дано: $m = 0{,}1$~кг, $a = 2~\dfrac{\text{м}}{\text{с}^2}$, $\mu = 0{,}1$, $g = 10~\dfrac{\text{м}}{\text{с}^2}$. Найти $F$.

1. На брусок действуют сила тяжести, сила реакции опоры, приложенная сила $\vec F$ и сила трения.

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-1.6,-0.18) rectangle (2.2,0);
  \draw[thick] (-1.6,0) -- (2.2,0);
  \draw[thick, fill=brandSecondary!25] (-0.6,0) rectangle (0.6,0.6);
  \draw[Fvec] (0.6,0.3) -- (1.8,0.3) node[above] {$\vec F$};
  \draw[Fvec] (-0.6,0.05) -- (-1.4,0.05) node[above] {$\vec F_\text{тр}$};
  \draw[Fvec] (0,0.3) -- (0,1.3) node[left] {$\vec N$};
  \draw[Fvec] (0,0.3) -- (0,-0.7) node[right] {$m\vec g$};
  \draw[-{Stealth}, thick, brandPrimary] (0.9,1.0) -- (1.5,1.0) node[right] {$\vec a$};
\end{tikzpicture}
```

2. По вертикали $N = mg$, сила трения $F_\text{тр} = \mu mg$.

3. Второй закон Ньютона по горизонтали: $ma = F - \mu mg$.

4. $F = m(a + \mu g) = 0{,}1\cdot(2 + 0{,}1\cdot 10) = 0{,}3$~Н.

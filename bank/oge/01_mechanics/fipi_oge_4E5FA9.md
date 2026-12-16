---
id: fipi_oge_4E5FA9
exam: ОГЭ
kim: 20
section: Механика
theme: СИЛА УПРУГОСТИ. СИЛА ТРЕНИЯ
topic: 1.2.4
level: П
type: расчётная (часть 2)
answer: "0,4"
unit: ""
has_image: false
author_task: false
tags: [МЕХАНИКА, ТРЕНИЕ, ЗАКОН_ГУКА]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 4E5FA9)
---

## Условие

Коробку массой $10$~кг равномерно и прямолинейно тянут по горизонтальной поверхности с помощью горизонтальной пружины жёсткостью $200~\dfrac{\text{Н}}{\text{м}}$. Удлинение пружины $0{,}2$~м. Чему равен коэффициент трения?

## Рисунок (TikZ)



## Подсказка

При равномерном движении сила упругости пружины равна силе трения.

## Решение

Дано: $m = 10$~кг, $k = 200$~Н/м, $x = 0{,}2$~м, $g = 10~\dfrac{\text{м}}{\text{с}^2}$. Найти $\mu$.

1. На коробку действуют сила тяжести, сила реакции опоры, сила упругости пружины и сила трения.

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-1.6,-0.18) rectangle (2.2,0);
  \draw[thick] (-1.6,0) -- (2.2,0);
  \draw[thick, fill=brandSecondary!25] (-0.6,0) rectangle (0.6,0.6);
  \draw[Fvec] (0.6,0.3) -- (1.8,0.3) node[above] {$\vec F_\text{упр}$};
  \draw[Fvec] (-0.6,0.05) -- (-1.4,0.05) node[above] {$\vec F_\text{тр}$};
  \draw[Fvec] (0,0.3) -- (0,1.3) node[left] {$\vec N$};
  \draw[Fvec] (0,0.3) -- (0,-0.7) node[right] {$m\vec g$};
\end{tikzpicture}
```

2. Коробка движется равномерно, силы уравновешены: $kx = \mu mg$.

3. $\mu = \dfrac{kx}{mg} = \dfrac{200\cdot 0{,}2}{10\cdot 10} = 0{,}4$.

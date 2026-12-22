---
id: fipi_oge_F69E29
exam: ОГЭ
kim: 20
section: Механика
theme: СИЛА УПРУГОСТИ. СИЛА ТРЕНИЯ
topic: 1.2.4
level: П
type: расчётная (часть 2)
answer: "3,2"
unit: "кг"
has_image: true
author_task: false
tags: [МЕХАНИКА, ЗАКОН_ГУКА]
source: Открытый банк заданий ФИПИ, ОГЭ (задание F69E29)
---

## Условие

Однородный стержень (см. рисунок) подвешен на двух одинаковых вертикальных пружинах жёсткостью $800~\dfrac{\text{Н}}{\text{м}}$ каждая.

[[рис 1]]

Какова масса стержня, если удлинение каждой пружины равно $2$~см? Стержень неподвижен.

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-0.3,0) rectangle (2.7,0.15);
  \draw[thick] (-0.3,0) -- (2.7,0);
  \draw[thick, decorate, decoration={coil, aspect=0.5, segment length=1.8mm, amplitude=2mm}] (0.2,0) -- (0.2,-1.3);
  \draw[thick, decorate, decoration={coil, aspect=0.5, segment length=1.8mm, amplitude=2mm}] (2.2,0) -- (2.2,-1.3);
  \draw[thick, fill=brandSecondary!70] (-0.1,-1.3) rectangle (2.5,-1.45);
\end{tikzpicture}
```

## Подсказка

Каждая пружина держит половину веса стержня.

## Решение

Дано: $k = 800~\dfrac{\text{Н}}{\text{м}}$, $x = 0{,}02$~м, $g = 10~\dfrac{\text{м}}{\text{с}^2}$. Найти $m$.

1. Стержень неподвижен: сила тяжести уравновешена силами упругости двух пружин, $mg = 2kx$.

2. $m = \dfrac{2kx}{g} = \dfrac{2\cdot 800\cdot 0{,}02}{10} = 3{,}2$~кг.

---
id: fipi_oge_571583
exam: ОГЭ
kim: 20
section: Механика
theme: СИЛА УПРУГОСТИ. СИЛА ТРЕНИЯ
topic: 1.2.4
level: П
type: расчётная (часть 2)
answer: "500"
unit: "Н/м"
has_image: true
author_task: false
tags: [МЕХАНИКА, ЗАКОН_ГУКА]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 571583)
---

## Условие

Однородный стержень массой $2$~кг подвешен на двух одинаковых невесомых вертикальных пружинах (см. рисунок).

[[рис 1]]

Какова жёсткость каждой пружины, если удлинение каждой пружины равно $2$~см? Стержень неподвижен.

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

Дано: $m = 2$~кг, $x = 0{,}02$~м, $g = 10~\dfrac{\text{м}}{\text{с}^2}$. Найти $k$.

1. Стержень неподвижен: сила тяжести уравновешена силами упругости двух пружин, $mg = 2kx$.

2. $k = \dfrac{mg}{2x} = \dfrac{2\cdot 10}{2\cdot 0{,}02} = 500~\dfrac{\text{Н}}{\text{м}}$.

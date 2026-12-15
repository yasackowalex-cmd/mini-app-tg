---
id: fipi_oge_2A246A
exam: ОГЭ
kim: 7
section: Механика
theme: МОМЕНТ СИЛЫ. УСЛОВИЕ РАВНОВЕСИЯ ТВЁРДОГО ТЕЛА
topic: 1.4.1
level: Б
type: расчётная
answer: "3"
unit: "кг"
has_image: true
author_task: false
tags: [МЕХАНИКА, ПРОСТЫЕ_МЕХАНИЗМЫ, ПОДВИЖНЫЙ_БЛОК]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 2A246A)
---

## Условие

Изображённая на рисунке система находится в равновесии. Блоки и нить очень лёгкие, трение пренебрежимо мало. Масса груза 1 равна $6$~кг. Чему равна масса груза 2?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \draw[thick] (0.0,0) -- (1.9,0);
  \foreach \x in {0.05,0.20,...,1.80} \draw (\x,0) -- (\x+0.12,0.15);
  \draw[thick] (1.2,0) -- (1.2,-0.6);
  \draw[thick] (0.3,0) -- (0.3,-2.0); \draw[thick] (0.9,-2.0) -- (0.9,-0.6);
  \draw[thick] (0.3,-2.0) arc (180:360:0.3); \draw[thick] (0.9,-0.6) arc (180:0:0.3);
  \draw[thick] (1.5,-0.6) -- (1.5,-1.4);
  \draw[thick, fill=white] (1.2,-0.6) circle (0.3); \fill (1.2,-0.6) circle (1.3pt);
  \draw[thick, fill=white] (0.6,-2.0) circle (0.3); \fill (0.6,-2.0) circle (1.3pt);
  \draw[thick] (0.6,-2.0) -- (0.6,-2.6);
  \draw[thick, fill=brandSecondary!45] (0.40,-3.10) rectangle (0.80,-2.60); \node[left] at (0.40,-2.85) {1};
  \draw[thick, fill=brandSecondary!45] (1.30,-1.90) rectangle (1.70,-1.40); \node[right] at (1.70,-1.65) {2};
\end{tikzpicture}
```

## Подсказка

Груз 1 висит на подвижном блоке, его держат два куска нити. Натяжение нити везде одинаково и равно весу груза 2.

## Решение

Натяжение нити $T = m_2 g$. Подвижный блок с грузом 1 держат два куска нити:
$$m_1 g = 2m_2 g, \qquad m_2 = \frac{m_1}{2} = \frac{6}{2} = 3~\text{кг}.$$

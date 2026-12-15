---
id: fipi_oge_F6029B
exam: ОГЭ
kim: 7
section: Механика
theme: МОМЕНТ СИЛЫ. УСЛОВИЕ РАВНОВЕСИЯ ТВЁРДОГО ТЕЛА
topic: 1.4.1
level: Б
type: расчётная
answer: "2"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА, ПРОСТЫЕ_МЕХАНИЗМЫ, ПОДВИЖНЫЙ_БЛОК]
source: Открытый банк заданий ФИПИ, ОГЭ (задание F6029B)
---

## Условие

Какой выигрыш в силе при подъёме тела даёт система из идеальных блоков, показанная на рисунке?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \draw[thick] (-0.3,0) -- (2.7,0);
  \foreach \x in {-0.25,-0.10,...,2.60} \draw (\x,0) -- (\x+0.12,0.15);
  \draw[thick] (0.9,0) -- (0.9,-0.6); \draw[thick] (2.1,0) -- (2.1,-0.6);
  \draw[thick] (0,0) -- (0,-2.0); \draw[thick] (0.6,-2.0) -- (0.6,-0.6);
  \draw[thick] (0,-2.0) arc (180:360:0.3);
  \draw[thick] (0.6,-0.6) arc (180:90:0.3) -- (2.1,-0.3) arc (90:0:0.3);
  \draw[thick] (2.4,-0.6) -- (2.4,-1.4);
  \draw[thick, -{Stealth}] (2.4,-1.4) -- (2.4,-2.0) node[right] {$\vec F$};
  \draw[thick, fill=white] (0.9,-0.6) circle (0.3); \fill (0.9,-0.6) circle (1.3pt);
  \draw[thick, fill=white] (2.1,-0.6) circle (0.3); \fill (2.1,-0.6) circle (1.3pt);
  \draw[thick, fill=white] (0.3,-2.0) circle (0.3); \fill (0.3,-2.0) circle (1.3pt);
  \draw[thick] (0.3,-2.0) -- (0.3,-2.6);
  \draw[thick, fill=brandSecondary!45] (0.10,-3.10) rectangle (0.50,-2.60);
\end{tikzpicture}
```

## Подсказка

Неподвижные блоки выигрыша в силе не дают. Сколько подвижных блоков в системе?

## Решение

Два верхних блока неподвижные, они только меняют направление силы. Груз висит на одном подвижном блоке, его держат два куска нити с натяжением $F$:
$$2F = mg, \qquad \frac{mg}{F} = 2.$$
Выигрыш в силе в $2$ раза.

---
id: fipi_24CD61
exam: ЕГЭ
kim: 22
section: Механика
theme: КИНЕТИЧЕСКАЯ И ПОТЕНЦИАЛЬНАЯ ЭНЕРГИЯ. ЗСЭ
topic: 1.3.3
level: П
type: расчётная (часть 2)
answer: "1"
unit: "см"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 24CD61)
---

## Условие

Нить, удерживающая лёгкую пружину в сжатом состоянии, внезапно оборвалась (см. рисунок). На сколько сантиметров была сжата пружина жёсткостью $20$~кН/м, если она сообщила бруску массой $20$~г максимальную скорость $10$~м/с? Трением бруска о поверхность и массой пружины пренебречь.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-0.2,-0.2) rectangle (3.6,0); \draw[thick] (-0.2,0) -- (3.6,0);
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (3.4,0) rectangle (3.6,1.4); \draw[thick] (3.4,0) -- (3.4,1.4);
  \draw[thick, fill=white] (0,0) rectangle (1.0,0.9);
  \draw[thick, decorate, decoration={coil, aspect=0.5, segment length=2.6mm, amplitude=3mm}] (1.0,0.45) -- (3.4,0.45);
  \draw[brandPrimary, thick] (1.0,0.45) -- (3.4,0.45);
\end{tikzpicture}
```

## Подсказка

Энергия сжатой пружины переходит в кинетическую энергию бруска.

## Решение

Трения нет, пружина лёгкая, поэтому вся потенциальная энергия сжатой пружины переходит в кинетическую энергию бруска. Скорость максимальна, когда пружина распрямилась:

$\dfrac{kx^2}{2} = \dfrac{mv^2}{2}$.

$x = v\sqrt{\dfrac{m}{k}} = 10\cdot\sqrt{\dfrac{0{,}02}{20\,000}} = 10\cdot 10^{-3} = 0{,}01~\text{м} = 1$~см.

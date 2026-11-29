---
id: fipi_7D75F6
exam: ЕГЭ
kim: 22
section: Механика
theme: МЕХАНИЧЕСКИЕ КОЛЕБАНИЯ И ВОЛНЫ
topic: 1.5.1
level: П
type: расчётная (часть 2)
answer: "20"
unit: "Н"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 7D75F6)
---

## Условие

Груз массой $2$~кг, закреплённый на лёгкой пружине жёсткостью $200$~Н/м, совершает горизонтальные свободные гармонические колебания (см. рисунок). Максимальная скорость груза при этом равна $1$~м/с. Чему равна максимальная сила упругости пружины?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
\fill[pattern=north east lines, pattern color=brandSecondary!60] (-0.25,0) rectangle (0,1.6);
  \draw[thick] (0,0) -- (0,1.6);
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-0.25,-0.2) rectangle (4.0,0);
  \draw[thick] (-0.25,0) -- (4.0,0);
  \draw[thick] (0,0.7) -- (0.15,0.7);
  \draw[thick, decorate, decoration={coil, aspect=0.6, segment length=2.2mm, amplitude=2.3mm}] (0.15,0.7) -- (1.6,0.7);
  \draw[thick] (1.6,0.7) -- (1.8,0.7);
  \draw[thick, fill=white] (1.8,0.3) rectangle (3.4,1.2);
  \draw[thick, fill=white] (2.15,0.15) circle (0.15); \fill (2.15,0.15) circle (0.8pt);
  \draw[thick, fill=white] (3.05,0.15) circle (0.15); \fill (3.05,0.15) circle (0.8pt);
\end{tikzpicture}
```

## Подсказка

Амплитуду найдите из закона сохранения энергии, затем примените закон Гука.

## Решение

Трения нет, поэтому механическая энергия системы сохраняется: в положении равновесия вся энергия кинетическая, в крайнем положении — потенциальная энергия пружины, растянутой (сжатой) на амплитуду $A$:

$\dfrac{mv_{\max}^2}{2} = \dfrac{kA^2}{2}$, $A = v_{\max}\sqrt{\dfrac{m}{k}} = 1\cdot\sqrt{\dfrac{2}{200}} = 0{,}1$~м.

Сила упругости максимальна при наибольшей деформации пружины: $F_{\max} = kA = 200\cdot 0{,}1 = 20$~Н.

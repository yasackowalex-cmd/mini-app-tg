---
id: fipi_CCDEE7
exam: ЕГЭ
kim: 22
section: Механика
theme: МЕХАНИЧЕСКИЕ КОЛЕБАНИЯ И ВОЛНЫ
topic: 1.5.1
level: П
type: расчётная (часть 2)
answer: "1"
unit: "м/с"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание CCDEE7)
---

## Условие

Тележка массой $2$~кг, прикреплённая к горизонтальной пружине жёсткостью $200$~Н/м, совершает свободные гармонические колебания (см. рисунок). Амплитуда колебаний тележки равна $0{,}1$~м. Какова максимальная скорость тележки? Массой колёс можно пренебречь.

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

Приравняйте энергию пружины в крайнем положении и кинетическую энергию в положении равновесия.

## Решение

Трения нет, механическая энергия сохраняется. В крайнем положении тележка покоится, энергия системы равна энергии пружины $\dfrac{kA^2}{2}$; в положении равновесия пружина не деформирована, а скорость максимальна:

$\dfrac{kA^2}{2} = \dfrac{mv_{\max}^2}{2}$.

$v_{\max} = A\sqrt{\dfrac{k}{m}} = 0{,}1\cdot\sqrt{\dfrac{200}{2}} = 1$~м/с.

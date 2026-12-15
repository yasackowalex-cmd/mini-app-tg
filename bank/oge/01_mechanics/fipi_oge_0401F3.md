---
id: fipi_oge_0401F3
exam: ОГЭ
kim: 15
section: Механика
theme: КОЛЕБАНИЯ И ВОЛНЫ
topic: 1.4.3
level: Б
type: соответствие/выбор
answer: "3"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА, КОЛЕБАНИЯ, ЭКСПЕРИМЕНТ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 0401F3)
---

## Условие

Изучая колебания пружинного маятника, ученик собрал из пружин разной жёсткости и грузов одинаковой массы четыре установки (см. рисунок). Какую из указанных пар установок можно использовать для исследования зависимости периода колебаний маятника от жёсткости пружины?

[[рис 1]]

1) В и Г\\
2) Б и В\\
3) Б и Г\\
4) А и Г

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \fill[brandSecondary!30] (-0.4,2.8) rectangle (5.4,3.0); \draw[thick] (-0.4,2.8) rectangle (5.4,3.0);
  \node at (0.3,3.25) {А};
  \draw[thick] (0.3,2.8) -- (0.3,2.7);
  \node[left] at (0.08,2.0) {$k$};
  \draw[thick, decorate, decoration={coil, aspect=0.5, segment length=0.15cm, amplitude=4pt}] (0.3,2.7) -- (0.3,1.3);
  \draw[thick] (0.3,1.3) -- (0.3,1.2);
  \fill[brandSecondary, rounded corners=1pt] (0.14,0.88) rectangle (0.46,1.20);
  \node at (1.8,3.25) {Б};
  \draw[thick] (1.8,2.8) -- (1.8,2.7);
  \node[left] at (1.58,2.0) {$k$};
  \draw[thick, decorate, decoration={coil, aspect=0.5, segment length=0.15cm, amplitude=4pt}] (1.8,2.7) -- (1.8,1.3);
  \draw[thick] (1.8,1.3) -- (1.8,1.2);
  \fill[brandSecondary, rounded corners=1pt] (1.64,0.88) rectangle (1.96,1.20);
  \draw[thick] (1.8,0.88) -- (1.8,0.78);
  \fill[brandSecondary, rounded corners=1pt] (1.64,0.46) rectangle (1.96,0.78);
  \draw[thick] (1.8,0.46) -- (1.8,0.36);
  \fill[brandSecondary, rounded corners=1pt] (1.64,0.04) rectangle (1.96,0.36);
  \draw[thick] (1.8,0.04) -- (1.8,-0.06);
  \fill[brandSecondary, rounded corners=1pt] (1.64,-0.38) rectangle (1.96,-0.06);
  \node at (3.3,3.25) {В};
  \draw[thick] (3.3,2.8) -- (3.3,2.7);
  \node[left] at (3.08,2.0) {$\frac{k}{4}$};
  \draw[thick, decorate, decoration={coil, aspect=0.5, segment length=0.15cm, amplitude=4pt}] (3.3,2.7) -- (3.3,1.3);
  \draw[thick] (3.3,1.3) -- (3.3,1.2);
  \fill[brandSecondary, rounded corners=1pt] (3.14,0.88) rectangle (3.46,1.20);
  \draw[thick] (3.3,0.88) -- (3.3,0.78);
  \fill[brandSecondary, rounded corners=1pt] (3.14,0.46) rectangle (3.46,0.78);
  \node at (4.8,3.25) {Г};
  \draw[thick] (4.8,2.8) -- (4.8,2.7);
  \node[left] at (4.58,2.0) {$\frac{k}{4}$};
  \draw[thick, decorate, decoration={coil, aspect=0.5, segment length=0.15cm, amplitude=4pt}] (4.8,2.7) -- (4.8,1.3);
  \draw[thick] (4.8,1.3) -- (4.8,1.2);
  \fill[brandSecondary, rounded corners=1pt] (4.64,0.88) rectangle (4.96,1.20);
  \draw[thick] (4.8,0.88) -- (4.8,0.78);
  \fill[brandSecondary, rounded corners=1pt] (4.64,0.46) rectangle (4.96,0.78);
  \draw[thick] (4.8,0.46) -- (4.8,0.36);
  \fill[brandSecondary, rounded corners=1pt] (4.64,0.04) rectangle (4.96,0.36);
  \draw[thick] (4.8,0.04) -- (4.8,-0.06);
  \fill[brandSecondary, rounded corners=1pt] (4.64,-0.38) rectangle (4.96,-0.06);
\end{tikzpicture}
```

## Подсказка

Чтобы проверить зависимость от одной величины, нужно взять установки, у которых эта величина разная, а все остальные одинаковые.

## Решение

Нужны установки с разной жёсткостью и одинаковой массой груза. У Б и Г по четыре груза, жёсткости $k$ и $\dfrac{k}{4}$ — подходят.

1) В и Г: разная масса. 2) Б и В: разные и масса, и жёсткость. 4) А и Г: разные и масса, и жёсткость.

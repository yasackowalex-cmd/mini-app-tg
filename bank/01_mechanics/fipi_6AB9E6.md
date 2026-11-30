---
id: fipi_6AB9E6
exam: ЕГЭ
kim: 26
section: Механика
theme: МЕХАНИКА (ВЫСОКИЙ УРОВЕНЬ СЛОЖНОСТИ)
topic: 1.4.2
level: В
type: расчётная (часть 2)
answer: "25"
unit: "Н"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 6AB9E6)
---

## Условие

Железный шар массой $2{,}5$~кг подвешен на нити и полностью погружён в воду (см. рисунок). Нить образует с вертикалью угол $\alpha = 30^\circ$. Определите силу, с которой шар действует на нить. Трением шара о стенку пренебречь. Сделайте схематический рисунок с указанием сил, действующих на шар.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=0.9, every node/.style={font=\small}]
\fill[brandPrimary!10] (-1,-1.2) rectangle (1.5,1.3);
  \draw[thick] (-1,2.3) -- (-1,-1.2) -- (1.5,-1.2) -- (1.5,2.3);
  \draw[thin] (-1,1.3) -- (1.5,1.3);
  \draw[thick, fill=white] (0,0) circle (1);
  \draw[thick] (-1,1.732) -- (-0.5,0.866);
  \draw (-1,1.232) arc (-90:-60:0.5); \node at (-0.82,1.05) {\scriptsize $\alpha$};
  \node at (1.15,1.05) {$\rho_0$}; \node at (0.35,-0.45) {$\rho$};
\end{tikzpicture}
```

## Подсказка

Запишите равенство нулю вертикальных составляющих сил: натяжения, Архимеда и тяжести.

## Решение

\textbf{Обоснование.} Систему отсчёта, связанную с Землёй, считаем инерциальной. Шар описываем моделью твёрдого тела. Он покоится, поэтому сумма внешних сил равна нулю и сумма их моментов относительно любой оси равна нулю. Сила тяжести, сила Архимеда и сила реакции стенки (трения нет, она перпендикулярна стенке) проходят через центр шара, поэтому и нить направлена вдоль прямой, проходящей через центр. По третьему закону Ньютона шар действует на нить с силой, равной по модулю силе натяжения $T$.

\textbf{Решение.} На шар действуют сила тяжести $m\vec g$, сила Архимеда $\vec F_{\text{А}}$, сила натяжения нити $\vec T$ и сила реакции стенки $\vec N$ (рис. 1).

```latex
\begin{tikzpicture}[scale=1.1, every node/.style={font=\small}]
\fill[brandPrimary!10] (-1,-1.2) rectangle (1.5,1.3);
  \draw[thick] (-1,2.3) -- (-1,-1.2) -- (1.5,-1.2) -- (1.5,2.3);
  \draw[thin] (-1,1.3) -- (1.5,1.3);
  \draw[thick, fill=white] (0,0) circle (1);
  \draw[thick] (-1,1.732) -- (-0.5,0.866);
  \draw (-1,1.232) arc (-90:-60:0.5); \node at (-0.82,1.05) {\scriptsize $\alpha$};
  \node at (1.15,1.05) {$\rho_0$}; \node at (0.35,-0.45) {$\rho$};

  \fill (0,0) circle (1.5pt);
  \draw[-{Stealth[scale=0.9]}, very thick, brandPrimary] (0,0) -- (0,-1.6) node[right] {$m\vec g$};
  \draw[-{Stealth[scale=0.9]}, very thick, brandPrimary] (0.08,0) -- (0.08,0.5) node[right] {$\vec F_\text{А}$};
  \draw[-{Stealth[scale=0.9]}, very thick, brandPrimary] (0,0) -- (-0.6,1.04) node[above right] {$\vec T$};
  \draw[-{Stealth[scale=0.9]}, very thick, brandPrimary] (0,0) -- (0.8,0) node[above] {$\vec N$};
\end{tikzpicture}
```

В проекциях на горизонталь и вертикаль: $N = T\sin\alpha$, $T\cos\alpha + F_{\text{А}} = mg$.

Плотность железа $\rho = 7800~\text{кг/м}^3$, объём шара $V = \dfrac{m}{\rho}$, $F_{\text{А}} = \rho_{\text{в}}g\dfrac{m}{\rho}$.

$T = \dfrac{mg\left(1 - \dfrac{\rho_{\text{в}}}{\rho}\right)}{\cos\alpha} = \dfrac{25\cdot\left(1 - \dfrac{1000}{7800}\right)}{0{,}866} \approx 25$~Н.

---
id: fipi_EE2ADC
exam: ЕГЭ
kim: 26
section: Механика
theme: МЕХАНИКА (ВЫСОКИЙ УРОВЕНЬ СЛОЖНОСТИ)
topic: 1.2.4
level: В
type: расчётная (часть 2)
answer: "0,9"
unit: "Н"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание EE2ADC)
---

## Условие

Однородный тонкий стержень массой $m = 1$~кг одним концом шарнирно прикреплён к потолку, а другим концом опирается на массивную горизонтальную доску, образуя с ней угол $\alpha = 30^\circ$. Под действием горизонтальной силы $\vec F$ доска движется поступательно влево с постоянной скоростью (см. рисунок). Стержень при этом неподвижен. Найдите $F$, если коэффициент трения стержня по доске $\mu = 0{,}2$. Трением доски по опоре и трением в шарнире пренебречь.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.1, every node/.style={font=\small}]
\fill[pattern=north east lines, pattern color=brandSecondary!40] (-1,-0.2) rectangle (5.2,0);
  \draw[thick, brandSecondary] (-1,0) -- (5.2,0);
  \fill[pattern=north east lines, pattern color=brandSecondary!40] (3.9,2.6) rectangle (5.2,2.8);
  \draw[thick, brandSecondary] (3.9,2.6) -- (5.2,2.6);
  \draw[thick, fill=brandPrimary!8] (-0.5,0) rectangle (4.0,0.6);
  \coordinate (A) at (1.04,0.6);
  \coordinate (B) at (4.5,2.6);
  \draw[line width=2pt, brandSecondary] (A) -- (B);
  \draw[thick, fill=white] (B) circle (2pt);
  \draw (1.74,0.6) arc (0:30:0.7);
  \node at (1.95,0.78) {$\alpha$};
  \node[above left] at (2.77,1.6) {$m$};
  \draw[-{Stealth[scale=0.8]}, thick] (3.7,0.95) -- (2.7,0.95) node[right, xshift=1.05cm] {$\vec v = \text{const}$};
  \draw[Fvec] (-0.5,0.3) -- (-1.3,0.3) node[above] {$\vec F$};
\end{tikzpicture}
```

## Подсказка

Сила трения, действующая на доску, уравновешивает $F$. Для стержня запишите правило моментов относительно шарнира.

## Решение

\textbf{Обоснование.} Систему отсчёта, связанную с Землёй, считаем инерциальной. Стержень — твёрдое тело в равновесии: сумма сил, действующих на него, равна нулю, и сумма моментов сил относительно оси шарнира равна нулю. Доска движется поступательно с постоянной скоростью, поэтому сумма горизонтальных сил, приложенных к ней, равна нулю. По третьему закону Ньютона силы взаимодействия доски и стержня равны по модулю и противоположны. Доска скользит относительно стержня, поэтому сила трения — сила трения скольжения $F_{\text{тр}} = \mu N$.

\textbf{Решение.} Силы, действующие на стержень и доску, показаны на рисунке 1 (силы тяжести доски, реакции опоры и давления стержня на доску вертикальны и для решения не нужны).

```latex
\begin{tikzpicture}[scale=1.1, every node/.style={font=\small}]
\fill[pattern=north east lines, pattern color=brandSecondary!40] (-1,-0.2) rectangle (5.2,0);
  \draw[thick, brandSecondary] (-1,0) -- (5.2,0);
  \fill[pattern=north east lines, pattern color=brandSecondary!40] (4.7,3.4) rectangle (5.6,3.55);
  \draw[thick, brandSecondary] (4.7,3.4) -- (5.6,3.4);
  \draw[thick, brandSecondary] (4.5,2.6) -- (5.15,3.4);
  \draw[thick, brandSecondary, fill=brandPrimary!8] (-0.5,0) rectangle (4.0,0.6);
  \coordinate (A) at (1.04,0.6);
  \coordinate (B) at (4.5,2.6);
  \draw[line width=2pt, brandSecondary] (A) -- (B);
  \draw[thick, fill=white] (B) circle (2pt);
  \draw (1.74,0.6) arc (0:30:0.7);
  \node at (1.95,0.78) {$\alpha$};
  \coordinate (C) at (2.77,1.6);
  \draw[Fvec] (C) -- ++(0,-0.8) node[right, yshift=3pt] {$m\vec g$};
  \draw[Fvec] (A) -- ++(0,0.9) node[above] {$\vec N$};
  \draw[Fvec] (A) -- ++(-0.8,0) node[above, xshift=2pt] {$\vec F_{\text{тр}2}$};
  \draw[Fvec] (B) -- ++(0.14,0.85) node[left] {$\vec R$};
  \draw[Fvec] (-0.5,0.3) -- (-1.3,0.3) node[above] {$\vec F$};
  \draw[Fvec] (1.04,0.45) -- (1.84,0.45) node[right, inner sep=1pt] {$\vec F_{\text{тр}1}$};
\end{tikzpicture}
```

Для доски: $F = F_{\text{тр}1}$. По третьему закону Ньютона на стержень действует сила трения $F_{\text{тр}2} = F$, направленная влево, и $F_{\text{тр}2} = \mu N$.

Правило моментов для стержня относительно оси шарнира (длина стержня $L$):

$mg\dfrac{L}{2}\cos\alpha - F_{\text{тр}2}L\sin\alpha - NL\cos\alpha = 0$.

С учётом $N = \dfrac{F}{\mu}$: $mg\cos\alpha = 2F\sin\alpha + \dfrac{2F}{\mu}\cos\alpha$,

$F = \dfrac{mg}{2\left(\dfrac1\mu + \mathrm{tg}\,\alpha\right)} = \dfrac{10}{2\cdot(5 + 0{,}577)} \approx 0{,}9$~Н.

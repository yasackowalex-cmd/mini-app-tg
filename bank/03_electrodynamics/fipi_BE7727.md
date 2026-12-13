---
id: fipi_BE7727
exam: ЕГЭ
kim: 20
section: Электродинамика
theme: ПЛАНИРОВАНИЕ ОПЫТА
topic: 4.8
level: Б
type: соответствие/выбор
answer: "24"
unit: ""
has_image: true
author_task: false
tags: [МЕТОДЫ, ПЛАНИРОВАНИЕ_ОПЫТА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание BE7727)
---

## Условие

Необходимо экспериментально обнаружить зависимость силы тока, протекающего в цепи, от внутреннего сопротивления источника тока. Какие \textbf{две} схемы следует использовать для проведения такого исследования?

[[рис 1]]

Запишите в ответ номера выбранных схем.

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
\begin{scope}[shift={(0,-0.0)}]
  \node at (-0.55,1.0) {1)};
  \draw[thick] (0,0) -- (0,1.0) -- (0.6,1.0); \draw[thick] (0.75,1.0) -- (1.6,1.0) -- (1.6,0) -- (0,0);
  \draw[thick] (0.6,0.8) -- (0.6,1.2); \draw[ultra thick] (0.75,0.88) -- (0.75,1.12);
  \node[above right, inner sep=1pt] at (0.8,1.05) {$2\mathcal{E},\,2r$};
  \draw[thick, fill=white] (0,0.5) circle (0.2); \node at (0,0.5) {\scriptsize A};
  \draw[thick, fill=white] (0.5,-0.1) rectangle (1.1,0.1); \node[above] at (0.8,0.08) {$R$};
  \end{scope}
\begin{scope}[shift={(0,-1.9)}]
  \node at (-0.55,1.0) {2)};
  \draw[thick] (0,0) -- (0,1.0) -- (0.6,1.0); \draw[thick] (0.75,1.0) -- (1.6,1.0) -- (1.6,0) -- (0,0);
  \draw[thick] (0.6,0.8) -- (0.6,1.2); \draw[ultra thick] (0.75,0.88) -- (0.75,1.12);
  \node[above right, inner sep=1pt] at (0.8,1.05) {$3\mathcal{E},\,r$};
  \draw[thick, fill=white] (0,0.5) circle (0.2); \node at (0,0.5) {\scriptsize A};
  \draw[thick, fill=white] (0.5,-0.1) rectangle (1.1,0.1); \node[above] at (0.8,0.08) {$4R$};
  \end{scope}
\begin{scope}[shift={(0,-3.8)}]
  \node at (-0.55,1.0) {3)};
  \draw[thick] (0,0) -- (0,1.0) -- (0.6,1.0); \draw[thick] (0.75,1.0) -- (1.6,1.0) -- (1.6,0) -- (0,0);
  \draw[thick] (0.6,0.8) -- (0.6,1.2); \draw[ultra thick] (0.75,0.88) -- (0.75,1.12);
  \node[above right, inner sep=1pt] at (0.8,1.05) {$\mathcal{E},\,2r$};
  \draw[thick, fill=white] (0,0.5) circle (0.2); \node at (0,0.5) {\scriptsize A};
  \draw[thick, fill=white] (0.5,-0.1) rectangle (1.1,0.1); \node[above] at (0.8,0.08) {$R$};
  \end{scope}
\begin{scope}[shift={(3.3,-0.0)}]
  \node at (-0.55,1.0) {4)};
  \draw[thick] (0,0) -- (0,1.0) -- (0.6,1.0); \draw[thick] (0.75,1.0) -- (1.6,1.0) -- (1.6,0) -- (0,0);
  \draw[thick] (0.6,0.8) -- (0.6,1.2); \draw[ultra thick] (0.75,0.88) -- (0.75,1.12);
  \node[above right, inner sep=1pt] at (0.8,1.05) {$3\mathcal{E},\,2r$};
  \draw[thick, fill=white] (0,0.5) circle (0.2); \node at (0,0.5) {\scriptsize A};
  \draw[thick, fill=white] (0.5,-0.1) rectangle (1.1,0.1); \node[above] at (0.8,0.08) {$4R$};
  \end{scope}
\begin{scope}[shift={(3.3,-1.9)}]
  \node at (-0.55,1.0) {5)};
  \draw[thick] (0,0) -- (0,1.0) -- (0.6,1.0); \draw[thick] (0.75,1.0) -- (1.6,1.0) -- (1.6,0) -- (0,0);
  \draw[thick] (0.6,0.8) -- (0.6,1.2); \draw[ultra thick] (0.75,0.88) -- (0.75,1.12);
  \node[above right, inner sep=1pt] at (0.8,1.05) {$\mathcal{E},\,r$};
  \draw[thick, fill=white] (0,0.5) circle (0.2); \node at (0,0.5) {\scriptsize A};
  \draw[thick, fill=white] (0.5,-0.1) rectangle (1.1,0.1); \node[above] at (0.8,0.08) {$4R$};
  \end{scope}
\end{tikzpicture}
```

## Подсказка

Чтобы проверить зависимость от одной величины, берут две установки, в которых различается только она, а остальные одинаковы. Сила тока в цепи $I = \dfrac{\mathcal{E}}{R + r}$.

## Решение

Нужно, чтобы различалось только внутреннее сопротивление источника, а ЭДС и сопротивление резистора совпадали. Так у схем $2$ и $4$: $3\mathcal{E}$ и $4R$, внутреннее сопротивление $r$ и $2r$.

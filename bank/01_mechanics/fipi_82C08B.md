---
id: fipi_82C08B
exam: ЕГЭ
kim: 22
section: Механика
theme: ВТОРОЙ ЗАКОН НЬЮТОНА (ДИНАМИКА)
topic: 1.2.2
level: П
type: расчётная (часть 2)
answer: "1,8"
unit: "м/с²"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 82C08B)
---

## Условие

Два тела подвешены за нерастяжимую и невесомую нить к идеальному блоку, как показано на рисунке. При этом первое тело массой $m_1 = 500$~г движется из состояния покоя вниз с ускорением $a$. Если первое тело опустить в воду с плотностью $\rho = 1000$~кг/м³, находящуюся в большом объёме, система будет находиться в равновесии. При этом объём погружённой в воду части тела равен $V = 1{,}5\cdot 10^{-4}$~м³. Сделайте рисунки с указанием сил, действующих на тела в обоих случаях. Определите ускорение $a$ первого тела.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \foreach \sx/\cap in {0/1, 3.6/2} {
    \begin{scope}[shift={(\sx,0)}]
      \fill[pattern=north east lines, pattern color=brandSecondary!60] (-0.6,3.2) rectangle (0.6,3.35); \draw[thick] (-0.6,3.2) -- (0.6,3.2);
      \draw[thick] (0,3.2) -- (0,2.7); \draw[thick, fill=white] (0,2.7) circle (0.3); \fill (0,2.7) circle (1pt);
    \end{scope}}
  \draw[thick] (-0.3,2.7) -- (-0.3,0.6); \draw[thick, fill=white] (-0.55,0.2) rectangle (-0.05,0.6); \node[left] at (-0.55,0.4) {$m_1$};
  \draw[thick] (0.3,2.7) -- (0.3,1.0); \draw[thick, fill=white] (0.05,0.6) rectangle (0.55,1.0); \node[right] at (0.55,0.8) {$m_2$};
  \fill[brandPrimary!25] (2.6,-0.4) rectangle (4.6,0.5); \draw[thick] (2.6,1.1) -- (2.6,-0.4) -- (4.6,-0.4) -- (4.6,1.1);
  \draw[thick] (3.3,2.7) -- (3.3,0.6); \draw[thick, fill=white] (3.05,0.2) rectangle (3.55,0.6); \node[right] at (3.55,0.3) {$m_1$};
  \draw[thick] (3.9,2.7) -- (3.9,1.8); \draw[thick, fill=white] (3.65,1.4) rectangle (4.15,1.8);
  \node at (4.2,-0.1) {$\rho$};
\end{tikzpicture}
```

## Подсказка

Из условия равновесия в воде найдите массу второго тела.

## Решение

Блок идеален, нить невесома и нерастяжима, поэтому сила натяжения одинакова на обоих концах, а ускорения тел равны по модулю. Силы в обоих случаях показаны на рисунке 1.

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \foreach \sx in {0, 4.2} {
    \begin{scope}[shift={(\sx,0)}]
      \fill[pattern=north east lines, pattern color=brandSecondary!60] (-0.6,3.2) rectangle (0.6,3.35); \draw[thick] (-0.6,3.2) -- (0.6,3.2);
      \draw[thick] (0,3.2) -- (0,2.7); \draw[thick, fill=white] (0,2.7) circle (0.3); \fill (0,2.7) circle (1pt);
    \end{scope}}
  \draw[thick] (-0.3,2.7) -- (-0.3,0.9); \draw[thick, fill=white] (-0.55,0.5) rectangle (-0.05,0.9);
  \draw[Fvec] (-0.3,0.9) -- (-0.3,1.6) node[left] {$\vec T$};
  \draw[Fvec] (-0.3,0.5) -- (-0.3,-0.4) node[left] {$m_1\vec g$};
  \draw[vvec] (-0.85,0.9) -- (-0.85,0.3) node[left] {$\vec a$};
  \draw[thick] (0.3,2.7) -- (0.3,1.4); \draw[thick, fill=white] (0.05,1.0) rectangle (0.55,1.4);
  \draw[Fvec] (0.3,1.4) -- (0.3,2.1) node[right] {$\vec T$};
  \draw[Fvec] (0.3,1.0) -- (0.3,0.3) node[right] {$m_2\vec g$};
  \fill[brandPrimary!25] (2.6,-1.0) rectangle (5.4,0.15); \draw[thick] (2.6,1.2) -- (2.6,-1.0) -- (5.4,-1.0) -- (5.4,1.2);
  \draw[thick] (3.9,2.7) -- (3.9,0.4); \draw[thick, fill=white] (3.5,-0.1) rectangle (4.3,0.4);
  \draw[Fvec] (3.9,0.4) -- (3.9,1.1) node[above left, inner sep=1pt] {$\vec T'$};
  \draw[Fvec] (3.6,0.4) -- (3.6,0.95) node[left] {$\vec F_{\text{А}}$};
  \draw[Fvec] (3.9,-0.1) -- (3.9,-0.85) node[right] {$m_1\vec g$};
  \draw[thick] (4.5,2.7) -- (4.5,1.8); \draw[thick, fill=white] (4.25,1.4) rectangle (4.75,1.8);
  \draw[Fvec] (4.5,1.8) -- (4.5,2.4) node[right] {$\vec T'$};
  \draw[Fvec] (4.5,1.4) -- (4.5,0.8) node[right] {$m_2\vec g$};
\end{tikzpicture}
```

Равновесие (тело 1 в воде): для второго тела $T' = m_2g$, для первого $T' + \rho gV = m_1g$, откуда

$m_2 = m_1 - \rho V = 0{,}5 - 1000\cdot 1{,}5\cdot 10^{-4} = 0{,}35$~кг.

Движение (тело 1 опускается): $m_1g - T = m_1a$, $T - m_2g = m_2a$. Складывая:

$a = \dfrac{(m_1 - m_2)g}{m_1 + m_2} = \dfrac{0{,}15\cdot 10}{0{,}85} \approx 1{,}8~\text{м/с}^2$.

---
id: fipi_2A7ADB
exam: ЕГЭ
kim: 26
section: Механика
theme: МЕХАНИКА (ВЫСОКИЙ УРОВЕНЬ СЛОЖНОСТИ)
topic: 1.4.1
level: В
type: расчётная (часть 2)
answer: "1,44"
unit: "кг"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 2A7ADB)
---

## Условие

Тонкий однородный стержень $AB$ постоянного сечения шарнирно закреплён в точке $A$ и удерживается горизонтальной нитью $BC$ (см. рисунок), угол наклона стержня к горизонту $\alpha = 60^\circ$. Трение в шарнире пренебрежимо мало. Найдите массу стержня $m$, если модуль силы $\vec F$, с которой шарнир действует на стержень, равен $15$~Н. Сделайте рисунок, на котором укажите все силы, действующие на стержень. Обоснуйте применимость законов, используемых для решения задачи.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.3, every node/.style={font=\footnotesize}]
  \fill[pattern=north east lines, pattern color=brandSecondary!50] (-0.15,0) rectangle (0,2.6); \draw[thick] (0,0) -- (0,2.6);
  \fill[pattern=north east lines, pattern color=brandSecondary!50] (-0.15,-0.15) rectangle (3.0,0); \draw[thick] (0,0) -- (3.0,0);
  \coordinate (A) at (1.2,0.4); \coordinate (B) at (2.19,2.115);
  \draw[thick] (1.0,0) -- (A) -- (1.4,0);
  \fill (A) circle (1.5pt) node[left=3pt] {$A$};
  \begin{scope}[shift={(A)}, rotate=60] \draw[thick, fill=white] (0,-0.05) rectangle (1.98,0.05); \end{scope}
  \fill (B) circle (1.5pt) node[above right] {$B$};
  \draw[thick] (0,2.115) -- (B); \node[above right] at (0,2.115) {$C$};
  \draw[dashed, thin] (A) -- (2.2,0.4);
  \draw (1.6,0.4) arc (0:60:0.4); \node at (1.75,0.65) {$\alpha$};
\end{tikzpicture}
```

## Подсказка

Из правила моментов относительно шарнира выразите натяжение нити через $mg$, затем найдите силу шарнира.

## Решение

\textbf{Обоснование.} Систему отсчёта, связанную с Землёй, считаем инерциальной. Стержень — твёрдое тело, находящееся в равновесии, поэтому векторная сумма действующих на него сил равна нулю и сумма моментов сил относительно любой оси (в частности, относительно оси шарнира $A$) равна нулю. Стержень однородный, поэтому сила тяжести приложена к его середине. Нить невесома, сила её натяжения направлена вдоль нити, т. е. горизонтально. Трения в шарнире нет, поэтому момент силы реакции шарнира относительно оси $A$ равен нулю.

\textbf{Решение.} На стержень действуют сила тяжести $m\vec g$ (в середине стержня), сила натяжения нити $\vec T$ (в точке $B$, горизонтально к стене) и сила $\vec F$ со стороны шарнира (рис. 1). Обозначим $L$ длину стержня, $F_x$ и $F_y$ — составляющие силы $\vec F$.

```latex
\begin{tikzpicture}[scale=1.0, font=\small]
  \fill[pattern=north east lines, pattern color=brandSecondary!40] (-0.15,0) rectangle (0,3.5);
  \fill[pattern=north east lines, pattern color=brandSecondary!40] (-0.15,-0.15) rectangle (3.4,0);
  \draw[thick, brandSecondary] (0,3.5) -- (0,0) -- (3.4,0);
  \coordinate (A) at (1.2,0.5); \coordinate (B) at (2.7,3.098);
  \draw[thick] (1.0,0) -- (A) -- (1.4,0);
  \draw[line width=3pt, brandPrimary!35] (A) -- (B);
  \draw[thick, fill=white] (A) circle (2pt);
  \node[left, xshift=-2pt] at (A) {$A$};
  \node[above right, inner sep=1pt] at (B) {$B$};
  \draw[thick] (0,3.098) -- (B); \node[above right, inner sep=1pt] at (0,3.098) {$C$};
  \draw[dashed, thin] (A) -- (1.85,0.5);
  \draw (1.55,0.5) arc (0:60:0.35); \node at (1.68,0.72) {$\alpha$};
  \draw[Fvec] (B) -- (2.0,3.098) node[above] {$\vec T$};
  \fill (1.95,1.799) circle (1.2pt);
  \draw[Fvec] (1.95,1.799) -- (1.95,0.4) node[right] {$m\vec g$};
  \draw[dashed, -{Stealth[scale=0.7]}, brandSecondary] (A) -- (1.6,0.5); \node[below] at (1.45,0.45) {$F_x$};
  \draw[dashed, -{Stealth[scale=0.7]}, brandSecondary] (A) -- (1.2,1.9); \node[left] at (1.2,1.4) {$F_y$};
  \draw[dashed, thin, gray] (1.2,1.9) -- (1.6,1.9) -- (1.6,0.5);
  \draw[Fvec] (A) -- (1.6,1.9) node[above] {$\vec F$};
\end{tikzpicture}
```

Правило моментов относительно оси $A$: $TL\sin\alpha = mg\dfrac{L}{2}\cos\alpha$, откуда $T = \dfrac{mg}{2\,\mathrm{tg}\,\alpha} = \dfrac{mg}{2\sqrt3}$.

Сумма сил равна нулю: $F_x = T = \dfrac{mg}{2\sqrt3}$, $F_y = mg$.

$F = \sqrt{F_x^2 + F_y^2} = mg\sqrt{\dfrac{1}{12} + 1} = mg\sqrt{\dfrac{13}{12}}$.

$m = \dfrac{F}{g}\sqrt{\dfrac{12}{13}} = \dfrac{15}{10}\cdot 0{,}961 \approx 1{,}44$~кг.

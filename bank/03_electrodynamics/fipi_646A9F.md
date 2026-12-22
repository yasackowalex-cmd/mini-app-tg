---
id: fipi_646A9F
exam: ЕГЭ
kim: 15
section: Электродинамика
theme: КОЛЕБАТЕЛЬНЫЙ КОНТУР
topic: 3.2.3
level: Б
type: соответствие/выбор
answer: "42"
unit: ""
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, КОЛЕБАТЕЛЬНЫЙ_КОНТУР, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 646A9F)
---

## Условие

На рисунке приведён график зависимости силы тока от времени в катушке индуктивности идеального колебательного контура. Графики А и Б представляют изменения физических величин, характеризующих колебания в контуре ($T$ — период колебаний).

[[рис 1]]

Установите соответствие между графиками и физическими величинами, зависимости которых от времени эти графики могут представлять.

\begin{center}
\begin{tabular}{|c|l|}
\hline
\textbf{ГРАФИКИ} & \textbf{ФИЗИЧЕСКИЕ ВЕЛИЧИНЫ} \\ \hline
[[рис 2]] &
1) индуктивность катушки
2) напряжение на обкладках конденсатора
3) энергия электрического поля конденсатора
4) энергия магнитного поля катушки \\ \hline
\end{tabular}
\end{center}

К каждой позиции первого столбца подберите соответствующую позицию из второго столбца и запишите в таблицу выбранные цифры под соответствующими буквами.

\begin{center}
\begin{tabular}{|c|c|}
\hline
А & Б \\ \hline
 & \\ \hline
\end{tabular}
\end{center}

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=0.6, every node/.style={font=\footnotesize}]
\draw[-{Stealth[scale=0.8]}, thick] (0,-1.6) -- (0,2.0) node[left] {$I$}; \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.6,0) node[right] {$t$};\node[below left] at (0,0) {$0$};\draw[very thick, brandPrimary, domain=0:3, samples=120] plot (\x, {1.3*cos(360*\x/3)}); \draw[dashed, thin] (3,0) -- (3,1.3); \node[below] at (3,0) {$T$};
\end{tikzpicture}
```

```latex
\begin{tikzpicture}[scale=0.6, every node/.style={font=\footnotesize}]
\begin{scope}[shift={(0,0)}]\draw[-{Stealth[scale=0.8]}, thick] (0,-0.3) -- (0,2.0); \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.6,0) node[right] {$t$};\node[below left] at (0,0) {$0$};\draw[very thick, brandPrimary, domain=0:3, samples=120] plot (\x, {1.5*cos(180*\x/1.5)^2}); \draw[dashed, thin] (3,0) -- (3,1.5); \node[below] at (3,0) {$T$};\end{scope}\begin{scope}[shift={(0,-4.6)}]\draw[-{Stealth[scale=0.8]}, thick] (0,-1.6) -- (0,2.0); \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.6,0) node[right] {$t$};\node[below left] at (0,0) {$0$};\draw[very thick, brandPrimary, domain=0:3, samples=120] plot (\x, {1.3*sin(360*\x/3)}); \node[above right] at (3,0) {$T$};\end{scope}\node at (1.6,2.4) {А)}; \node at (1.6,-2.2) {Б)};
\end{tikzpicture}
```

## Подсказка

При максимальном токе конденсатор разряжен: напряжение на нём равно нулю. Энергия катушки $W_L = \dfrac{LI^2}{2}$ максимальна вместе с модулем тока.

## Решение

По графику $I = I_0\cos\dfrac{2\pi t}{T}$: в момент $t = 0$ ток максимален, значит, конденсатор разряжен.

А) Величина неотрицательна и максимальна в моменты $0$, $\dfrac T2$, $T$, когда максимален модуль тока, — это энергия магнитного поля катушки $W_L = \dfrac{LI^2}{2}$ (4).

Б) Величина меняется по закону синуса с периодом $T$ и в момент $t=0$ равна нулю (конденсатор разряжен) — это напряжение на обкладках конденсатора (2). Энергия конденсатора отрицательной не бывает, индуктивность катушки не меняется.

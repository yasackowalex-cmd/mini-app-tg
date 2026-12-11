---
id: fipi_DDF127
exam: ЕГЭ
kim: 15
section: Электродинамика
theme: МАГНИТНОЕ ПОЛЕ. СИЛА АМПЕРА. СИЛА ЛОРЕНЦА
topic: 3.2.1
level: Б
type: соответствие/выбор
answer: "41"
unit: ""
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, МАГНИТНОЕ_ПОЛЕ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание DDF127)
---

## Условие

В первой экспериментальной установке положительно заряженная частица влетает в однородное электрическое поле так, что вектор $\vec\upsilon_0$ перпендикулярен вектору напряжённости электрического поля $\vec E$ (рис. 1). Во второй экспериментальной установке вектор $\vec\upsilon_0$ такой же частицы параллелен вектору индукции магнитного поля $\vec B$ (рис. 2). По каким траекториям движутся частицы в этих установках? Силу тяжести не учитывать.

[[рис 1]]

[[рис 2]]

К каждой позиции первого столбца подберите соответствующую позицию из второго столбца и запишите в таблицу выбранные цифры под соответствующими буквами.

\begin{center}
\begin{tabular}{|l|l|}
\hline
\textbf{ДВИЖЕНИЕ ЧАСТИЦЫ} & \textbf{ТРАЕКТОРИЯ} \\ \hline
А) в первой установке & 1) прямая линия \\
Б) во второй установке & 2) окружность \\
 & 3) спираль \\
 & 4) парабола \\ \hline
\end{tabular}
\end{center}

\begin{center}
\begin{tabular}{|c|c|}
\hline
А & Б \\ \hline
 & \\ \hline
\end{tabular}
\end{center}

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[every node/.style={font=\small}]
\foreach \i in {0,...,5} \foreach \j in {0,...,4} {\draw (0.7*\i,0.7*\j) circle (0.07); \fill (0.7*\i,0.7*\j) circle (0.022);}
\node[right] at (3.6,2.8) {$\vec E$};
\draw[thick, fill=white] (2.45,1.75) circle (0.17); \node at (2.45,1.75) {\scriptsize $+$};
\draw[-{Stealth[scale=0.8]}, very thick, brandPrimary] (2.28,1.75) -- (1.62,1.75) node[left, inner sep=1pt] {$\vec\upsilon_0$};
\node at (1.75,-0.6) {Рис. 1};
\end{tikzpicture}
```

```latex
\begin{tikzpicture}[every node/.style={font=\small}]
\foreach \x in {0,1,2} \draw[-{Stealth[scale=0.9]}, thick] (\x,0) -- (\x,3.2); \node[right] at (2,3.1) {$\vec B$};
\draw[thick, fill=white] (0.5,1.9) circle (0.17); \node at (0.5,1.9) {\scriptsize $+$};
\draw[-{Stealth[scale=0.8]}, very thick, brandPrimary] (0.5,1.73) -- (0.5,1.05) node[right] {$\vec\upsilon_0$};
\node at (1,-0.6) {Рис. 2};
\end{tikzpicture}
```

## Подсказка

Постоянная сила, перпендикулярная начальной скорости, даёт параболу. Сила Лоренца пропорциональна $\sin\alpha$, где $\alpha$ — угол между $\vec\upsilon$ и $\vec B$.

## Решение

А) В электрическом поле на частицу действует постоянная сила $q\vec E$, перпендикулярная начальной скорости. Частица движется с постоянным ускорением, как тело, брошенное горизонтально: траектория — парабола (4).

Б) Сила Лоренца $F_\text{Л} = q\upsilon B\sin\alpha$ при скорости вдоль линий индукции ($\alpha = 0^\circ$ или $180^\circ$) равна нулю. Частица движется равномерно и прямолинейно: траектория — прямая линия (1).

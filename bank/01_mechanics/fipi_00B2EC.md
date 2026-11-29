---
id: fipi_00B2EC
exam: ЕГЭ
kim: 6
section: Механика
theme: Задание №6 (Изменение величин и соответствие графиков в кинематике/динамике)
topic: 1.1.3
level: Б
type: соответствие/выбор
answer: "43"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 00B2EC)
---

## Условие

После удара в момент времени $t = 0$ шайба начала скользить вверх по гладкой наклонной плоскости с начальной скоростью $\vec v_0$, как показано на рисунке. Графики А и Б отображают изменение с течением времени физических величин, характеризующих движение шайбы ($t_0$ — время движения шайбы по наклонной плоскости).

[[рис 1]]

Установите соответствие между графиками и физическими величинами, зависимости которых от времени эти графики могут представлять.

\begin{center}
\begin{tabular}{|c|l|}
\hline
\textbf{ГРАФИКИ} & \textbf{ФИЗИЧЕСКИЕ ВЕЛИЧИНЫ} \\ \hline
[[рис 2]] &
1) кинетическая энергия $E_{\text{к}}$
2) проекция импульса $p_x$
3) проекция ускорения $a_y$
4) координата $y$ \\ \hline
\end{tabular}
\end{center}

Запишите в таблицу выбранные цифры под соответствующими буквами.

\begin{center}
\begin{tabular}{|c|c|}
\hline
А & Б \\ \hline
 & \\ \hline
\end{tabular}
\end{center}

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=0.8, every node/.style={font=\footnotesize}]
    \draw[thick] (0,0) -- (3,1.2) -- (3,0) -- cycle;
    \begin{scope}[rotate=21.8]
        \draw[fill=gray!60] (0,0) rectangle (0.5,0.35);
        \draw[-{Stealth[scale=0.8]}, ultra thick, black] (0.5,0.175) -- (1.3,0.175) node[above] {$\vec{v}_0$};
    \end{scope}
    \draw[->] (0,0) -- (3.5,0) node[right] {$x$};
    \draw[->] (0,0) -- (0,2.0) node[above] {$y$};
    \node[below left] at (0,0) {0};
\end{tikzpicture}
```

```latex
\begin{tikzpicture}[scale=0.65, every node/.style={font=\footnotesize}]
  \begin{scope}[shift={(0,0)}]
    \node at (1.5,2.3) {А)};
    \draw[-{Stealth[scale=0.8]}, thick] (0,-1.6) -- (0,1.9);
    \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.6,0) node[right] {$t$};
    \node[below left] at (0,0) {0};
    \draw[very thick, brandPrimary, domain=0:3, samples=80] plot (\x, {1.6*\x*(3-\x)/2.25});
    \node[below] at (3,0) {$t_0$};
  \end{scope}
  \begin{scope}[shift={(0,-4.4)}]
    \node at (1.5,2.3) {Б)};
    \draw[-{Stealth[scale=0.8]}, thick] (0,-1.6) -- (0,1.9);
    \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.6,0) node[right] {$t$};
    \node[below left] at (0,0) {0};
    \draw[very thick, brandPrimary] (0,-1.0) -- (3,-1.0);
    \draw[dashed, brandSecondary!55] (3,0) -- (3,-1.0);
    \node[above] at (3,0) {$t_0$};
  \end{scope}
\end{tikzpicture}
```

## Подсказка

Гладкая плоскость: ускорение постоянно и направлено вниз вдоль плоскости.

## Решение

Плоскость гладкая, поэтому шайба движется с постоянным ускорением $g\sin\alpha$, направленным вниз вдоль плоскости: поднимается, останавливается в середине интервала и возвращается.

График А — парабола: из нуля растёт до максимума в середине интервала и возвращается в ноль. Так меняется координата $y$: шайба поднимается, останавливается и съезжает обратно. Кинетическая энергия, наоборот, в середине равна нулю (4).

График Б — постоянное отрицательное значение. Это проекция ускорения $a_y$: ускорение $g\sin\alpha$ всё время направлено вниз вдоль плоскости, его вертикальная проекция отрицательна (3).

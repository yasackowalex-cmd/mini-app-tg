---
id: fipi_8E57B1
exam: ЕГЭ
kim: 6
section: Механика
theme: Задание №6 (Изменение величин и соответствие графиков в кинематике/динамике)
topic: 1.1.3
level: Б
type: соответствие/выбор
answer: "42"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА, КИНЕМАТИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 8E57B1)
---

## Условие

На рисунке показан график зависимости координаты $x$ тела, движущегося вдоль оси $Ox$, от времени $t$ (парабола). Графики А и Б представляют собой зависимости физических величин, характеризующих движение этого тела, от времени $t$.

[[рис 1]]

Установите соответствие между графиками и физическими величинами, зависимости которых от времени эти графики могут представлять.

\begin{center}
\begin{tabular}{|c|l|}
\hline
\textbf{ГРАФИКИ} & \textbf{ФИЗИЧЕСКИЕ ВЕЛИЧИНЫ} \\ \hline
[[рис 2]] &
1) кинетическая энергия тела
2) проекция скорости тела на ось $Ox$
3) проекция перемещения тела на ось $Ox$
4) модуль ускорения тела \\ \hline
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
\begin{tikzpicture}[scale=0.75, every node/.style={font=\footnotesize}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,-1.5) -- (0,2.4) node[left] {$x$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.7,0) node[right] {$t$};
  \node[below left] at (0,0) {0};
  \draw[dashed, brandSecondary!55] (1.2,0) -- (1.2,-1.0);
  \node[above] at (1.2,0) {$t_1$};
  \draw[very thick, brandPrimary, domain=0:3.1, samples=80] plot (\x, {-1.0*(1.44-(\x-1.2)^2)/1.44});
\end{tikzpicture}
```

```latex
\begin{tikzpicture}[scale=0.65, every node/.style={font=\footnotesize}]
  \begin{scope}[shift={(0,0)}]
    \node at (1.5,2.3) {А)};
    \draw[-{Stealth[scale=0.8]}, thick] (0,-1.6) -- (0,1.9);
    \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.6,0) node[right] {$t$};
    \node[below left] at (0,0) {0};
    \draw[very thick, brandPrimary] (0,1.1) -- (3,1.1);
    \node[below] at (1.2,0) {$t_1$};
  \end{scope}
  \begin{scope}[shift={(0,-4.4)}]
    \node at (1.5,2.3) {Б)};
    \draw[-{Stealth[scale=0.8]}, thick] (0,-1.6) -- (0,1.9);
    \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.6,0) node[right] {$t$};
    \node[below left] at (0,0) {0};
    \draw[very thick, brandPrimary] (0,-0.9) -- (3,1.35);
    \node[above left] at (1.2,0) {$t_1$};
  \end{scope}
\end{tikzpicture}
```

## Подсказка

Ветви параболы направлены вверх: $a_x > 0$. Наклон касательной к $x(t)$ — проекция скорости.

## Решение

График А — постоянное положительное значение. Движение равноускоренное, поэтому постоянен модуль ускорения (4).

График Б — прямая, которая растёт и в момент $t_1$ переходит из отрицательных значений в положительные. Так меняется проекция скорости $v_x$: до вершины параболы координата убывает ($v_x < 0$), в вершине тело останавливается, затем координата растёт ($v_x > 0$) (2).

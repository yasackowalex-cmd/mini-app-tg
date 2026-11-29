---
id: fipi_9B4F94
exam: ЕГЭ
kim: 6
section: Механика
theme: Задание №6 (Изменение величин и соответствие графиков в кинематике/динамике)
topic: 1.1.4
level: Б
type: соответствие/выбор
answer: "32"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА, КИНЕМАТИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 9B4F94)
---

## Условие

Шарик бросили вертикально вверх с начальной скоростью $\vec v_0$ (см. рисунок). Сопротивление воздуха пренебрежимо мало. Потенциальная энергия шарика отсчитывается от уровня броска. Графики А и Б отображают изменение физических величин, характеризующих движение шарика ($t_0$ — время полёта).

[[рис 1]]

Установите соответствие между графиками и физическими величинами, зависимости которых от времени эти графики могут представлять.

\begin{center}
\begin{tabular}{|c|l|}
\hline
\textbf{ГРАФИКИ} & \textbf{ФИЗИЧЕСКИЕ ВЕЛИЧИНЫ} \\ \hline
[[рис 2]] &
1) проекция скорости шарика $v_y$
2) проекция ускорения шарика $a_y$
3) кинетическая энергия шарика
4) потенциальная энергия шарика \\ \hline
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
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
\draw[-{Stealth[scale=0.8]}, thick] (0,-0.2) -- (0,2.2) node[left] {$y$};
  \fill (0,0) circle (0.1);
  \node[left] at (-0.1,0) {$0$};
  \draw[-{Stealth[scale=0.8]}, very thick] (0.25,0.1) -- (0.25,0.9) node[right] {$\vec v_0$};
\end{tikzpicture}
```

```latex
\begin{tikzpicture}[scale=0.65, every node/.style={font=\footnotesize}]
  \begin{scope}[shift={(0,0)}]
    \node at (1.5,2.3) {А)};
    \draw[-{Stealth[scale=0.8]}, thick] (0,-1.6) -- (0,1.9);
    \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.6,0) node[right] {$t$};
    \node[below left] at (0,0) {0};
    \draw[very thick, brandPrimary, domain=0:3, samples=80] plot (\x, {1.5*(\x-1.5)^2/2.25});
    \draw[dashed, brandSecondary!55] (3,0) -- (3,1.5);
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

Ускорение свободного падения постоянно. В верхней точке скорость равна нулю, высота максимальна.

## Решение

Шарик летит с постоянным ускорением $\vec g$, направленным вниз: $a_y = -g$. Проекция скорости $v_y = v_0 - gt$ линейно убывает, в верхней точке (момент $\dfrac{t_0}{2}$) она равна нулю, затем шарик падает обратно и в момент $t_0$ приземляется со скоростью $v_0$.

График А — парабола: в начале и в конце полёта максимальна, в середине равна нулю. Это кинетическая энергия $E_{\text{к}} = \dfrac{mv_y^2}{2}$: в верхней точке шарик останавливается (3).

График Б — постоянное отрицательное значение. Это проекция ускорения $a_y = -g$ (2).

---
id: fipi_50F5BA
exam: ЕГЭ
kim: 6
section: Механика
theme: Задание №6 (Изменение величин и соответствие графиков в кинематике/динамике)
topic: 1.1.3
level: Б
type: соответствие/выбор
answer: "32"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА, КИНЕМАТИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 50F5BA)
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
1) проекция скорости тела на ось $Ox$
2) кинетическая энергия тела
3) модуль импульса тела
4) проекция перемещения тела на ось $Ox$ \\ \hline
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
  \draw[-{Stealth[scale=0.8]}, thick] (0,-0.3) -- (0,2.4) node[left] {$x$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.7,0) node[right] {$t$};
  \node[below left] at (0,0) {0};
  \draw[dashed, brandSecondary!55] (1.2,0) -- (1.2,1.9);
  \node[below] at (1.2,0) {$t_1$};
  \draw[very thick, brandPrimary, domain=0:2.85, samples=80] plot (\x, {0.9+1.0*(1.2*1.2-(\x-1.2)^2)/1.44});
\end{tikzpicture}
```

```latex
\begin{tikzpicture}[scale=0.65, every node/.style={font=\footnotesize}]
  \begin{scope}[shift={(0,0)}]
    \node at (1.5,2.3) {А)};
    \draw[-{Stealth[scale=0.8]}, thick] (0,-1.6) -- (0,1.9);
    \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.6,0) node[right] {$t$};
    \node[below left] at (0,0) {0};
    \draw[very thick, brandPrimary] (0,1.0) -- (1.2,0) -- (3,1.5);
    \node[below] at (1.2,0) {$t_1$};
  \end{scope}
  \begin{scope}[shift={(0,-4.4)}]
    \node at (1.5,2.3) {Б)};
    \draw[-{Stealth[scale=0.8]}, thick] (0,-1.6) -- (0,1.9);
    \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.6,0) node[right] {$t$};
    \node[below left] at (0,0) {0};
    \draw[very thick, brandPrimary, domain=0:3, samples=80] plot (\x, {0.45*(\x-1.2)^2});
    \node[below] at (1.2,0) {$t_1$};
  \end{scope}
\end{tikzpicture}
```

## Подсказка

В вершине параболы $x(t)$ тело останавливается. Проекция скорости — линейная функция времени.

## Решение

Ветви параболы направлены вниз, значит $a_x < 0$ и постоянно, проекция скорости $v_x$ линейно убывает и обращается в ноль в вершине параболы, в момент $t_1$.

График А — модуль линейно уменьшается до нуля в момент $t_1$, затем линейно растёт («галочка»). Так ведёт себя модуль импульса $p = m|v_x|$: проекция скорости линейно меняется и меняет знак в $t_1$, а модуль берёт её без знака (3).

График Б — парабола, которая касается оси времени в момент $t_1$. Это кинетическая энергия $E_{\text{к}} = \dfrac{mv_x^2}{2}$: скорость — линейная функция времени, её квадрат — парабола, равная нулю при остановке (2).

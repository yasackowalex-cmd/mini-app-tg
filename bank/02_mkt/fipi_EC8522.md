---
id: fipi_EC8522
exam: ЕГЭ
kim: 10
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: Б
type: соответствие/выбор
answer: "32"
unit: ""
has_image: true
author_task: false
tags: [МКТ, ТЕРМОДИНАМИКА, ГРАФИКИ_ПРОЦЕССОВ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание EC8522)
---

## Условие

На рисунках А и Б приведены графики двух процессов: 1–2 и 3–4, в каждом из которых участвует $1$~моль разреженного аргона. Графики построены в координатах $p$–$T$ и $V$–$T$, где $p$ — давление, $V$ — объём и $T$ — абсолютная температура газа. Установите соответствие между графиками и утверждениями, характеризующими изображённые на графиках процессы.

К каждой позиции первого столбца подберите соответствующую позицию из второго столбца.

\begin{center}
\begin{tabular}{|c|l|}
\hline
\textbf{ГРАФИКИ} & \textbf{УТВЕРЖДЕНИЯ} \\ \hline
[[рис 1]] &
1) Над газом совершают положительную работу, при этом газ отдаёт тепло.
2) Газ отдаёт количество теплоты, при этом его внутренняя энергия уменьшается.
3) Газ получает количество теплоты и совершает положительную работу.
4) Газ получает количество теплоты, при этом его внутренняя энергия увеличивается. \\ \hline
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
\begin{scope}[shift={(0,0)}]
  \node at (1.2,2.75) {А)};
  \draw[step=0.25, gray!40, thin] (0,0) grid (2.25,2.25);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (2.75,0) node[below] {$T$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,2.7) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1,2) -- (1,0.5);
  \fill (1,2) circle (1.2pt) node[right] {1}; \fill (1,0.5) circle (1.2pt) node[right] {2};
\end{scope}
\begin{scope}[shift={(0,-3.6)}]
  \node at (1.2,2.75) {Б)};
  \draw[step=0.25, gray!40, thin] (0,0) grid (2.25,2.25);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (2.75,0) node[below] {$T$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,2.7) node[left] {$V$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (2,1.25) -- (0.5,1.25);
  \fill (2,1.25) circle (1.2pt) node[above] {3}; \fill (0.5,1.25) circle (1.2pt) node[above] {4};
\end{scope}
\end{tikzpicture}
```

## Подсказка

Первый закон термодинамики: $Q = \Delta U + A$. При изохорном процессе $A = 0$, при изотермическом $\Delta U = 0$; работа газа положительна при расширении.

## Решение

А) Процесс 1–2: температура постоянна, давление уменьшается — изотермическое расширение ($V = \dfrac{\nu RT}{p}$ растёт). $\Delta U = 0$, газ совершает положительную работу и получает теплоту $Q = A$ (3).

Б) Процесс 3–4: объём постоянен, температура уменьшается — изохорное охлаждение. Работа не совершается, внутренняя энергия уменьшается, газ отдаёт теплоту (2).

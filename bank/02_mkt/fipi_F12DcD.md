---
id: fipi_F12DcD
exam: ЕГЭ
kim: 10
section: МКТ и термодинамика
theme: УРАВНЕНИЕ МЕНДЕЛЕЕВА-КЛАПЕЙРОНА. ОСНОВНЫЕ ГАЗОВЫЕ ЗАКОНЫ
topic: 2.2
level: Б
type: соответствие/выбор
answer: "11"
unit: ""
has_image: true
author_task: false
tags: [МКТ, ГАЗОВЫЕ_ЗАКОНЫ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание F12DcD)
---

## Условие

Один моль идеального газа участвует в процессе 1–2–3, график которого изображён на рисунке в координатах $V$–$T$, где $V$ — объём газа, $T$ — абсолютная температура газа. Как изменяются давление газа $p$ в ходе процесса 1–2 и концентрация молекул газа $n$ в ходе процесса 2–3? Масса газа остаётся постоянной.

[[рис 1]]

Для каждой величины определите соответствующий характер изменения:

1) увеличивается\\
2) уменьшается\\
3) не изменяется

Запишите в таблицу выбранные цифры для каждой физической величины. Цифры в ответе могут повторяться.

\begin{center}
\begin{tabular}{|c|c|}
\hline
Давление газа в ходе процесса 1–2 & Концентрация молекул газа в ходе процесса 2–3 \\ \hline
 & \\ \hline
\end{tabular}
\end{center}

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.6,0) node[below] {$T$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,3.3) node[left] {$V$};
  \node[below left] at (0,0) {$0$};
  \draw[dashed, brandSecondary!55] (0,0) -- (1.2,0.46);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (2.6,2.8) -- (2.6,1);
  \fill (2.6,2.8) circle (1.2pt) node[right] {1}; \fill (2.6,1) circle (1.2pt) node[right] {2};
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.6 with {\arrow{Stealth[scale=1.0]}}}] (2.6,1.0) -- (1.2,0.46);
  \fill (1.2,0.46) circle (1.2pt) node[above left] {3};
\end{tikzpicture}
```

## Подсказка

Для идеального газа $pV = \nu RT$ и $p = nkT$. Внутренняя энергия одноатомного газа $U = \dfrac32\nu RT$ зависит только от температуры.

## Решение

Процесс 1–2: температура постоянна, объём уменьшается. Из $pV = \nu RT$ давление $p = \dfrac{\nu RT}{V}$ увеличивается (1).

Процесс 2–3: объём уменьшается, число молекул прежнее, поэтому концентрация $n = \dfrac{N}{V}$ увеличивается (1).

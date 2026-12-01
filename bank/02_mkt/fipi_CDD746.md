---
id: fipi_CDD746
exam: ЕГЭ
kim: 24
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: В
type: расчётная (часть 2)
answer: "15"
unit: "кДж"
has_image: true
author_task: false
tags: [МКТ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание CDD746)
---

## Условие

Один моль одноатомного идеального газа совершает процесс 1–2–3, график которого показан на рисунке в координатах $T$–$V$. Известно, что в процессе 1–2 газ совершил работу $2{,}5$~кДж, а в процессе 2–3 объём газа $V$ увеличился в $3$ раза. Какое количество теплоты было сообщено газу в процессе 1–2–3, если его температура $T$ в состоянии 1 равна $300$~К?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.75cm, y=0.75cm, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (6.2,0) node[below] {$V$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,4.4) node[left] {$T$};
  \node[below left] at (0,0) {$0$};
  \draw[dashed, brandSecondary!55] (0,0) -- (1.8,1.2);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (0.9,1.2) -- (1.8,1.2);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1.8,1.2) -- (5.4,3.6);
  \fill (0.9,1.2) circle (1.2pt); \node[above left] at (0.9,1.2) {1};
  \fill (1.8,1.2) circle (1.2pt); \node[below right] at (1.8,1.2) {2};
  \fill (5.4,3.6) circle (1.2pt); \node[right] at (5.4,3.6) {3};
\end{tikzpicture}
```

## Подсказка

На графике $T$–$V$ горизонтальный участок — изотерма, прямая через начало координат — изобара. В изотермическом процессе $Q = A$, в изобарном для одноатомного газа $Q = \dfrac52\nu R\Delta T$.

## Решение

Процесс 1–2 — изотермический ($T = \text{const}$), $\Delta U_{12} = 0$:
$$Q_{12} = A_{12} = 2500~\text{Дж}.$$

Процесс 2–3 — прямая через начало координат на графике $T$–$V$, это изобара. Объём вырос в $3$ раза, значит, температура тоже: $T_3 = 3T_1 = 900$~К. Для одноатомного газа при изобарном процессе
$$Q_{23} = \frac52\nu R(T_3 - T_2) = \frac52 \cdot 1 \cdot 8{,}31 \cdot 600 \approx 12\,465~\text{Дж}.$$

$$Q = Q_{12} + Q_{23} = 2500 + 12\,465 \approx 15\,000~\text{Дж} = 15~\text{кДж}.$$

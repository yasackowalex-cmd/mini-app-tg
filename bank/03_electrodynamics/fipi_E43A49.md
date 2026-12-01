---
id: fipi_E43A49
exam: ЕГЭ
kim: 12
section: Электродинамика
theme: СОЕДИНЕНИЕ ПРОВОДНИКОВ. ЗАКОН ОМА ДЛЯ ПОЛНОЙ ЦЕПИ
topic: 3.1.5
level: Б
type: расчётная
answer: "0,75"
unit: "А"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ПОСТОЯННЫЙ_ТОК]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание E43A49)
---

## Условие

По участку цепи (см. рисунок) течёт постоянный ток $I = 1$~А. Чему равна сила тока, которую показывает амперметр, если сопротивление $r = 1$~Ом? Сопротивлением амперметра пренебречь.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[thick, dotted] (-0.7,0) -- (-0.2,0);
  \draw[thick] (-0.2,0) -- (1.6,0);
  \draw[-{Stealth[scale=0.9]}, thick] (-0.2,0) -- (0.35,0); \node[above] at (0.075,0) {$I$};
  \draw[thick] (1.6,-0.6) -- (1.6,0.6) -- (4.8,0.6) -- (4.8,-0.6) -- (1.6,-0.6);
  \draw[thick] (4.8,0) -- (5.8,0);
  \draw[thick, dotted] (5.8,0) -- (6.3,0);
  \draw[-{Stealth[scale=0.9]}, thick] (5.2,0) -- (5.75,0); \node[above] at (5.475,0) {$I$};
  \draw[thick, fill=white] (0.55,-0.14) rectangle (1.35,0.14); \node[above] at (0.95,0.14) {$r$};
  \fill (1.6,0) circle (1.5pt); \fill (4.8,0) circle (1.5pt);
  \draw[thick, fill=white] (1.733,0.46) rectangle (2.533,0.74); \node[above] at (2.133,0.74) {$r$};
  \draw[thick, fill=white] (2.8,0.46) rectangle (3.6,0.74); \node[above] at (3.2,0.74) {$r$};
  \draw[thick, fill=white] (3.867,0.46) rectangle (4.667,0.74); \node[above] at (4.267,0.74) {$r$};
  \draw[thick, fill=white] (2.4,-0.6) circle (0.22); \node at (2.4,-0.6) {\small A};
  \draw[thick, fill=white] (3.6,-0.74) rectangle (4.4,-0.46); \node[below] at (4,-0.74) {$r$};
\end{tikzpicture}
```

## Подсказка

Ток делится между параллельными ветвями обратно пропорционально их сопротивлениям. Сопротивление идеального амперметра равно нулю.

## Решение

Сопротивление ветви с амперметром $r$, другой ветви — $3r$. Напряжение на ветвях одинаковое, поэтому ток в ветви с амперметром в $3$ раза больше: $I_A = 3I_2$, $I_A + I_2 = I$.
$$I_A = \frac{3}{4}I = \frac{3}{4} \cdot 1 = 0{,}75~\text{А}.$$

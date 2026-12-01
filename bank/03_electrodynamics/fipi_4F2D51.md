---
id: fipi_4F2D51
exam: ЕГЭ
kim: 12
section: Электродинамика
theme: СОЕДИНЕНИЕ ПРОВОДНИКОВ. ЗАКОН ОМА ДЛЯ ПОЛНОЙ ЦЕПИ
topic: 3.1.5
level: Б
type: расчётная
answer: "50"
unit: "В"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ПОСТОЯННЫЙ_ТОК]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 4F2D51)
---

## Условие

Пять одинаковых резисторов с сопротивлением $25$~Ом каждый соединены в электрическую цепь, через которую течёт ток $I = 4$~А (см. рисунок). Какое напряжение показывает идеальный вольтметр?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.2, every node/.style={font=\small}]
  \draw[thick] (1,-0.8) -- (1,0.8) -- (4.4,0.8) -- (4.4,-0.8) -- (1,-0.8);
  \draw[thick] (0.2,0) -- (1,0);
  \draw[thick] (4.4,0) -- (6.2,0);
  \draw[thick, dotted] (-0.4,0) -- (0.2,0); \draw[thick, dotted] (6.2,0) -- (6.8,0);
  \draw[thick] (2.35,-0.8) -- (2.35,-0.152) -- (3.65,-0.152) -- (3.65,-0.8);
  \draw[thick, fill=white] (3,-0.152) circle (0.22); \node at (3,-0.152) {\small V};
  \draw[thick, fill=white] (1.3,0.66) rectangle (2.1,0.94); \node[above] at (1.7,0.94) {$R$};
  \draw[thick, fill=white] (2.6,0.66) rectangle (3.4,0.94); \node[above] at (3,0.94) {$R$};
  \draw[thick, fill=white] (1.3,-0.94) rectangle (2.1,-0.66); \node[below] at (1.7,-0.94) {$R$};
  \draw[thick, fill=white] (2.6,-0.94) rectangle (3.4,-0.66); \node[below] at (3,-0.94) {$R$};
  \draw[thick, fill=white] (4.8,-0.14) rectangle (5.6,0.14); \node[above] at (5.2,0.14) {$R$};
  \fill (1,0) circle (1.5pt); \fill (4.4,0) circle (1.5pt); \fill (2.35,-0.8) circle (1.5pt); \fill (3.65,-0.8) circle (1.5pt);
  \draw[-{Stealth[scale=0.9]}, thick] (0.75,0) -- (0.2,0); \node[above] at (0.475,0) {$I$};
  \draw[-{Stealth[scale=0.9]}, thick] (6.15,0) -- (5.6,0); \node[above] at (5.875,0) {$I$};
  \node at (2.55,0.148) {\scriptsize $-$}; \node at (3.45,0.148) {\scriptsize $+$};
\end{tikzpicture}
```

## Подсказка

Сравните сопротивления ветвей: если они одинаковы, ток делится поровну. Напряжение на резисторе $U = IR$, идеальный вольтметр ток не потребляет.

## Решение

Обе параллельные ветви состоят из двух резисторов, их сопротивления равны $2R$, поэтому ток делится поровну: по каждой ветви течёт $2$~А. Вольтметр подключён к одному резистору нижней ветви:
$$U = I_1R = 2 \cdot 25 = 50~\text{В}.$$

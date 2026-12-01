---
id: fipi_D35A43
exam: ЕГЭ
kim: 12
section: Электродинамика
theme: СОЕДИНЕНИЕ ПРОВОДНИКОВ. ЗАКОН ОМА ДЛЯ ПОЛНОЙ ЦЕПИ
topic: 3.1.5
level: Б
type: расчётная
answer: "2"
unit: "В"
has_image: true
author_task: false
tags: [ЭЛЕКТРОДИНАМИКА, ПОСТОЯННЫЙ_ТОК]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание D35A43)
---

## Условие

Восемь одинаковых резисторов с сопротивлением $r = 1$~Ом соединены в электрическую цепь, через которую течёт ток $I = 4$~А (см. рисунок). Какое напряжение показывает идеальный вольтметр?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[thick, dotted] (-0.7,0) -- (-0.2,0);
  \draw[thick] (-0.2,0) -- (1.6,0);
  \draw[-{Stealth[scale=0.9]}, thick] (-0.2,0) -- (0.35,0); \node[above] at (0.075,0) {$I$};
  \draw[thick] (1.6,-0.6) -- (1.6,0.8) -- (5.6,0.8) -- (5.6,0);
  \draw[thick] (1.6,-0.6) -- (3,-0.6);
  \draw[thick] (3,-0.2) -- (3,-1);
  \draw[thick] (3,-0.2) -- (5.1,-0.2) -- (5.1,-1) -- (3,-1);
  \draw[thick] (5.1,-0.6) -- (5.6,-0.6) -- (5.6,0);
  \draw[thick] (5.6,0) -- (6.4,0);
  \draw[thick, dotted] (6.4,0) -- (6.9,0);
  \draw[-{Stealth[scale=0.9]}, thick] (5.8,0) -- (6.35,0); \node[above] at (6.075,0) {$I$};
  \draw[thick, fill=white] (0.55,-0.14) rectangle (1.35,0.14); \node[above] at (0.95,0.14) {$r$};
  \draw[thick, fill=white] (2.6,0.66) rectangle (3.4,0.94); \node[above] at (3,0.94) {$r$};
  \draw[thick, fill=white] (3.8,0.66) rectangle (4.6,0.94); \node[above] at (4.2,0.94) {$r$};
  \draw[thick, fill=white] (1.9,-0.74) rectangle (2.7,-0.46); \node[above] at (2.3,-0.46) {$r$};
  \draw[thick, fill=white] (3.25,-0.34) rectangle (3.95,-0.06); \node[above] at (3.6,-0.06) {$r$};
  \draw[thick, fill=white] (4.15,-0.34) rectangle (4.85,-0.06); \node[above] at (4.5,-0.06) {$r$};
  \draw[thick, fill=white] (3.25,-1.14) rectangle (3.95,-0.86); \node[below] at (3.6,-1.14) {$r$};
  \draw[thick, fill=white] (4.15,-1.14) rectangle (4.85,-0.86); \node[below] at (4.5,-1.14) {$r$};
  \draw[thick] (1.6,-0.6) -- (1.6,-1.45) -- (3,-1.45) -- (3,-1);
  \draw[thick, fill=white] (2.3,-1.45) circle (0.22); \node at (2.3,-1.45) {\small V};
  \fill (1.6,0) circle (1.5pt); \fill (1.6,-0.6) circle (1.5pt); \fill (3,-0.6) circle (1.5pt); \fill (5.1,-0.6) circle (1.5pt); \fill (5.6,0) circle (1.5pt);
\end{tikzpicture}
```

## Подсказка

Найдите сопротивления параллельных ветвей; если они одинаковы, ток делится поровну. Идеальный вольтметр ток не потребляет, $U = IR$.

## Решение

Верхняя ветвь — два резистора последовательно: $2r$. Нижняя ветвь — резистор $r$ и последовательно с ним две параллельные пары по $2r$, у которых общее сопротивление $r$; всего $2r$.

Сопротивления ветвей равны, ток делится поровну: в нижней ветви $2$~А. Вольтметр подключён к резистору $r$ нижней ветви:
$$U = 2 \cdot 1 = 2~\text{В}.$$

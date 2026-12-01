---
id: fipi_9FBACA
exam: ЕГЭ
kim: 23
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: П
type: расчётная (часть 2)
answer: "2,5"
unit: "кДж"
has_image: true
author_task: false
tags: [МКТ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 9FBACA)
---

## Условие

$1$~моль идеального одноатомного газа участвует в процессе 1–2–3, график которого представлен на рисунке в координатах $V$–$p$, где $V$ — объём газа, $p$ — его давление. Температуры газа в состояниях 1 и 3 $T_1 = T_3 = 300$~К. В процессе 2–3 газ увеличил свой объём в $3$ раза. Какое количество теплоты отдал газ в процессе 1–2?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=1.0cm, y=1.0cm, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.8,0) node[below] {$p$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,3.8) node[left] {$V$};
  \node[below left] at (0,0) {$0$};
  \draw[dashed, brandSecondary!55] plot[domain=0.85:3.4, samples=40] (\x,{3/\x});
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (3,1) -- (1,1);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1,1) -- (1,3);
  \fill (3,1) circle (1.2pt); \node[below right] at (3,1) {1};
  \fill (1,1) circle (1.2pt); \node[below left] at (1,1) {2};
  \fill (1,3) circle (1.2pt); \node[above right] at (1,3) {3};
\end{tikzpicture}
```

## Подсказка

На графике $V$–$p$ вертикальный участок — изобара, горизонтальный — изохора. Найдите $T_2$ из закона Гей-Люссака, а на изохоре $Q = \Delta U = \dfrac32\nu R\Delta T$.

## Решение

Процесс 2–3 изобарный, объём вырос в $3$ раза, значит, и температура: $T_2 = \dfrac{T_3}{3} = 100$~К.

Процесс 1–2 изохорный, работа газа равна нулю:
$$Q_{12} = \Delta U_{12} = \frac32\nu R(T_2 - T_1) = \frac32 \cdot 8{,}31 \cdot (100 - 300) \approx -2490~\text{Дж}.$$

Газ отдал $\approx 2{,}5$~кДж.

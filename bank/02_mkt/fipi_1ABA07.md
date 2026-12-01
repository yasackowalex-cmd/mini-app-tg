---
id: fipi_1ABA07
exam: ЕГЭ
kim: 24
section: МКТ и термодинамика
theme: КПД ТЕПЛОВОЙ МАШИНЫ. КПД ЦИКЛА
topic: 2.6
level: В
type: расчётная (часть 2)
answer: "8,3"
unit: "%"
has_image: true
author_task: false
tags: [МКТ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 1ABA07)
---

## Условие

$1$~моль одноатомного идеального газа совершает цикл 1–2–3–1, состоящий из изохоры (1–2), адиабаты (2–3) и изобары (3–1) (см. рисунок). Абсолютные температуры газа в состояниях 1, 2 и 3 равны $400$~К, $600$~К и $510$~К соответственно. Определите коэффициент полезного действия цикла.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=1.0cm, y=1.0cm, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.4,0) node[below] {$V$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,3.7) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1,1) -- (1,3.2);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.5 with {\arrow{Stealth[scale=1.0]}}}] plot[domain=1:2.635, samples=40] (\x,{3.2*\x^(-1.2)});
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (2.635,1) -- (1,1);
  \fill (1,1) circle (1.2pt); \node[below left] at (1,1) {1};
  \fill (1,3.2) circle (1.2pt); \node[above right] at (1,3.2) {2};
  \fill (2.635,1) circle (1.2pt); \node[below right] at (2.635,1) {3};
\end{tikzpicture}
```

## Подсказка

Найдите, на каком участке газ получает теплоту, а на каком отдаёт. На изохоре $Q = \dfrac32\nu R\Delta T$, на изобаре $Q = \dfrac52\nu R\Delta T$, на адиабате $Q = 0$. Затем $\eta = 1 - \dfrac{|Q_\text{х}|}{Q_\text{н}}$.

## Решение

На изохоре 1–2 газ нагревается и получает теплоту:
$$Q_{12} = \frac32\nu R(T_2 - T_1) = \frac32 \cdot 8{,}31 \cdot 200 \approx 2493~\text{Дж}.$$

На адиабате 2–3 теплообмена нет. На изобаре 3–1 газ охлаждается и отдаёт теплоту:
$$|Q_{31}| = \frac52\nu R(T_3 - T_1) = \frac52 \cdot 8{,}31 \cdot 110 \approx 2285~\text{Дж}.$$

$$\eta = 1 - \frac{|Q_{31}|}{Q_{12}} = 1 - \frac{\frac52 \cdot 110}{\frac32 \cdot 200} = 1 - \frac{275}{300} \approx 0{,}083 = 8{,}3\%.$$

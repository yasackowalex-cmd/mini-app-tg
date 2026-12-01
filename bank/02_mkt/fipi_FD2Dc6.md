---
id: fipi_FD2Dc6
exam: ЕГЭ
kim: 24
section: МКТ и термодинамика
theme: КПД ТЕПЛОВОЙ МАШИНЫ. КПД ЦИКЛА
topic: 2.6
level: В
type: расчётная (часть 2)
answer: "6"
unit: "%"
has_image: true
author_task: false
tags: [МКТ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание FD2Dc6)
---

## Условие

На рисунке в координатах $p$–$V$ представлен циклический процесс, проводимый с идеальным одноатомным газом. Давление идеального одноатомного газа изохорно увеличивают в $4$ раза, затем объём газа увеличивают в $2{,}5$ раза так, что давление линейно зависит от объёма и возрастает в $2$ раза. После этого газ возвращают в исходное состояние в процессе, в котором давление линейно зависит от объёма. Масса газа постоянна. Определите коэффициент полезного действия теплового двигателя, работающего по этому циклу.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=1.4cm, y=0.42cm, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.3,0) node[below] {$V$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,9.3) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[dashed, gray!70] (0,1) -- (1,1);
  \draw[dashed, gray!70] (0,4) -- (1,4);
  \draw[dashed, gray!70] (0,8) -- (2.5,8);
  \draw[dashed, gray!70] (1,0) -- (1,1);
  \draw[dashed, gray!70] (2.5,0) -- (2.5,8);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1,1) -- (1,4);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1,4) -- (2.5,8);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (2.5,8) -- (1,1);
  \node[left] at (0,1) {$p_1$}; \node[left] at (0,4) {$p_2$}; \node[left] at (0,8) {$p_3$};
  \node[below] at (1,0) {$V_1$}; \node[below] at (2.5,0) {$V_3$};
  \fill (1,1) circle (1.2pt); \node[right] at (1,1) {1};
  \fill (1,4) circle (1.2pt); \node[left] at (1,4) {2};
  \fill (2.5,8) circle (1.2pt); \node[above right] at (2.5,8) {3};
\end{tikzpicture}
```

## Подсказка

Выразите давления и объёмы всех состояний через $p_1$ и $V_1$. Работа за цикл равна площади треугольника. Теплоту на участке 2–3 найдите как $\Delta U + A$, где $A$ — площадь трапеции под графиком.

## Решение

Пусть в состоянии 1 давление $p_1$, объём $V_1$. Тогда $p_2 = 4p_1$, $V_2 = V_1$; $p_3 = 8p_1$, $V_3 = 2{,}5V_1$.

Работа за цикл равна площади треугольника 1–2–3:
$$A = \frac12(p_2 - p_1)(V_3 - V_1) = \frac12 \cdot 3p_1 \cdot 1{,}5V_1 = 2{,}25p_1V_1.$$

Газ получает теплоту на участках 1–2 и 2–3 (растут температура, а на 2–3 и объём):
$$Q_{12} = \frac32(4p_1V_1 - p_1V_1) = 4{,}5p_1V_1,$$
$$Q_{23} = \frac32(20p_1V_1 - 4p_1V_1) + \frac{4p_1 + 8p_1}{2} \cdot 1{,}5V_1 = 24p_1V_1 + 9p_1V_1 = 33p_1V_1.$$

На участке 3–1 уменьшаются и объём, и произведение $pV$, газ отдаёт теплоту.
$$\eta = \frac{A}{Q_{12} + Q_{23}} = \frac{2{,}25}{37{,}5} = 0{,}06 = 6\%.$$

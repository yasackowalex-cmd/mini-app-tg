---
id: fipi_DA1E75
exam: ЕГЭ
kim: 24
section: МКТ и термодинамика
theme: КПД ТЕПЛОВОЙ МАШИНЫ. КПД ЦИКЛА
topic: 2.6
level: В
type: расчётная (часть 2)
answer: "15"
unit: "%"
has_image: true
author_task: false
tags: [МКТ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание DA1E75)
---

## Условие

В тепловом двигателе $1$~моль одноатомного разреженного газа совершает цикл 1–2–3–4–1, показанный на графике в координатах $p$–$T$, где $p$ — давление газа, $T$ — абсолютная температура. Температуры в точках 2 и 4 равны и превышают температуру в точке 1 в $2$ раза. Определите КПД цикла.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=1.1cm, y=0.9cm, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (4.818181818181818,0) node[below] {$T$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,3.1) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[dashed, brandSecondary!55] (0,0) -- (2,2);
  \draw[dashed, brandSecondary!55] (0,0) -- (4,2);
  \draw[dashed, gray!70] (1,0) -- (1,1);
  \draw[dashed, gray!70] (2,0) -- (2,1);
  \draw[dashed, gray!70] (4,0) -- (4,2);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1,1) -- (2,2);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (2,2) -- (4,2);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (4,2) -- (2,1);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (2,1) -- (1,1);
  \fill (1,1) circle (1.2pt); \node[above left] at (1,1) {1};
  \fill (2,2) circle (1.2pt); \node[above left] at (2,2) {2};
  \fill (4,2) circle (1.2pt); \node[above right] at (4,2) {3};
  \fill (2,1) circle (1.2pt); \node[below right] at (2,1) {4};
  \node[below] at (1,0) {$T_1$}; \node[below, yshift=-12pt] at (2,0) {$T_2=T_4=2T_1$}; \node[below] at (4,0) {$T_3$};
  \draw[dashed, gray!70] (2,0) -- (2,-0.45);
\end{tikzpicture}
```

## Подсказка

На графике $p$–$T$ прямая через начало координат — изохора, горизонтальный участок — изобара. Перерисуйте цикл в координатах $p$–$V$: получится прямоугольник. Газ получает теплоту там, где растёт температура.

## Решение

Участки 1–2 и 3–4 лежат на прямых через начало координат — это изохоры, участки 2–3 и 4–1 — изобары. На $pV$-диаграмме цикл — прямоугольник.

Пусть в состоянии 1 давление $p_1$, объём $V_1$, $p_1V_1 = RT_1$. На изохоре 1–2 температура выросла в $2$ раза, значит, $p_2 = 2p_1$. На изобаре 4–1 температура уменьшилась в $2$ раза, значит, $V_4 = 2V_1$. Итак, $V_3 = V_4 = 2V_1$, $p_3 = p_2 = 2p_1$.

Работа за цикл:
$$A = (2p_1 - p_1)(2V_1 - V_1) = p_1V_1 = RT_1.$$

Газ получает теплоту на участках 1–2 и 2–3:
$$Q_{12} = \frac32(p_2V_1 - p_1V_1) = \frac32RT_1, \quad Q_{23} = \frac52p_2(V_3 - V_1) = \frac52 \cdot 2p_1V_1 = 5RT_1.$$

$$\eta = \frac{A}{Q_{12} + Q_{23}} = \frac{1}{1{,}5 + 5} \approx 0{,}15 = 15\%.$$

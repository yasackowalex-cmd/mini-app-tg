---
id: fipi_F690E5
exam: ЕГЭ
kim: 24
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: В
type: расчётная (часть 2)
answer: "5"
unit: ""
has_image: true
author_task: false
tags: [МКТ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание F690E5)
---

## Условие

Одно и то же постоянное количество одноатомного идеального газа расширяется из одного и того же начального состояния $p_1$, $V_1$ до одного и того же конечного объёма $V_2$ первый раз по изобаре 1–2, а второй — по адиабате 1–3 (см. рисунок). Отношение работы газа в процессе 1–2 к работе газа в процессе 1–3 равно $\dfrac{A_{12}}{A_{13}} = k = 2$. Чему равно отношение $x$ количества теплоты $Q_{12}$, полученного газом от нагревателя в ходе процесса 1–2, к модулю изменения внутренней энергии газа $|U_3 - U_1|$ в ходе процесса 1–3?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=1.2cm, y=1.2cm, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (3.1,0) node[below] {$V$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,3.2) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[dashed, gray!70] (0,2.5) -- (1,2.5);
  \draw[dashed, gray!70] (1,0) -- (1,2.5);
  \draw[dashed, gray!70] (2.4,0) -- (2.4,2.5);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1,2.5) -- (2.4,2.5);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.5 with {\arrow{Stealth[scale=1.0]}}}] plot[domain=1:2.4, samples=40] (\x,{2.5*\x^(-5/3)});
  \node[left] at (0,2.5) {$p_1$}; \node[below] at (1,0) {$V_1$}; \node[below] at (2.4,0) {$V_2$};
  \fill (1,2.5) circle (1.2pt); \node[above left] at (1,2.5) {1};
  \fill (2.4,2.5) circle (1.2pt); \node[above right] at (2.4,2.5) {2};
  \fill (2.4,0.58) circle (1.2pt); \node[right] at (2.4,0.58) {3};
\end{tikzpicture}
```

## Подсказка

На изобаре одноатомного газа $Q = \dfrac52A$. На адиабате теплообмена нет, поэтому работа газа равна убыли его внутренней энергии.

## Решение

На изобаре для одноатомного газа $A_{12} = p_1(V_2 - V_1)$, $\Delta U_{12} = \dfrac32p_1(V_2 - V_1) = \dfrac32A_{12}$, поэтому
$$Q_{12} = \Delta U_{12} + A_{12} = \frac52A_{12}.$$

На адиабате $Q = 0$, газ совершает работу за счёт внутренней энергии: $|U_3 - U_1| = A_{13}$.

$$x = \frac{Q_{12}}{|U_3 - U_1|} = \frac{\frac52A_{12}}{A_{13}} = \frac52k = \frac52 \cdot 2 = 5.$$

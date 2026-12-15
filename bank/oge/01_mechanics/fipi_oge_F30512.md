---
id: fipi_oge_F30512
exam: ОГЭ
kim: 6
section: Механика
theme: СИЛА УПРУГОСТИ. СИЛА ТРЕНИЯ
topic: 1.2.4
level: Б
type: расчётная
answer: "200"
unit: "Н/м"
has_image: true
author_task: false
tags: [МЕХАНИКА, ЗАКОН_ГУКА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание F30512)
---

## Условие

На рисунке представлен график зависимости силы упругости $F_\text{упр}$, возникающей в пружине, от её растяжения $x$.

[[рис 1]]

Чему равна жёсткость пружины?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.45cm, y=0.2cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (1,0) -- (1,12);
  \draw[brandSecondary!30] (2,0) -- (2,12);
  \draw[brandSecondary!30] (3,0) -- (3,12);
  \draw[brandSecondary!30] (4,0) -- (4,12);
  \draw[brandSecondary!30] (5,0) -- (5,12);
  \draw[brandSecondary!30] (6,0) -- (6,12);
  \draw[brandSecondary!30] (7,0) -- (7,12);
  \draw[brandSecondary!30] (8,0) -- (8,12);
  \draw[brandSecondary!30] (0,2) -- (8,2);
  \draw[brandSecondary!30] (0,4) -- (8,4);
  \draw[brandSecondary!30] (0,6) -- (8,6);
  \draw[brandSecondary!30] (0,8) -- (8,8);
  \draw[brandSecondary!30] (0,10) -- (8,10);
  \draw[brandSecondary!30] (0,12) -- (8,12);
  \draw[-{Stealth}, thick] (0,0) -- (9.3,0) node[right] {$x$, см};
  \draw[-{Stealth}, thick] (0,0) -- (0,15.2) node[above] {$F_\text{упр}$, Н};
  \node[below] at (2,0) {$2$};
  \node[below] at (4,0) {$4$};
  \node[below] at (6,0) {$6$};
  \node[left] at (0,4) {$4$};
  \node[left] at (0,8) {$8$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary] (0,0) -- (6,12);
\end{tikzpicture}
```

## Подсказка

Закон Гука $F = kx$, растяжение переведите в метры.

## Решение

При $x = 4~\text{см} = 0{,}04$~м сила $F = 8$~Н.
$$k = \dfrac{F}{x} = \dfrac{8}{0{,}04} = 200~\dfrac{\text{Н}}{\text{м}}.$$

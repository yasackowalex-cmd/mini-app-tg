---
id: fipi_oge_70C835
exam: ОГЭ
kim: 20
section: Электромагнитные явления
theme: ЗАКОН ОМА
topic: 3.1.2
level: П
type: расчётная (часть 2)
answer: "4"
unit: "В"
has_image: true
author_task: false
tags: [ЭЛЕКТРОМАГНИТНЫЕ_ЯВЛЕНИЯ, СОЕДИНЕНИЯ, ЗАКОН_ОМА]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 70C835)
---

## Условие

На рисунке представлена схема электрической цепи. Сопротивления $R_1 = 1$~Ом, $R_2 = 0{,}5$~Ом. Напряжение на участке $AC$ равно $6$~В. Каково напряжение между точками $A$ и $B$?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \draw[thick] (1.25,-1.2) -- (0,-1.2) -- (0,0) -- (3,0) -- (3,-1.2) -- (1.75,-1.2);
  \draw[thick, fill=white] (0.3,-0.12) rectangle (1.2,0.12); \node[above] at (0.75,0.12) {$R_1$};
  \draw[thick, fill=white] (1.8,-0.12) rectangle (2.7,0.12); \node[above] at (2.25,0.12) {$R_2$};
  \fill (0,0) circle (1.5pt); \fill (1.5,0) circle (1.5pt); \fill (3,0) circle (1.5pt);
  \draw[thick, fill=white] (1.25,-1.2) circle (0.08); \draw[thick] (1.11,-1.34) -- (1.39,-1.06);
  \draw[thick, fill=white] (1.75,-1.2) circle (0.08); \draw[thick] (1.61,-1.34) -- (1.89,-1.06);
  \node[above left] at (0,0) {$A$}; \node[above] at (1.5,0.05) {$B$}; \node[above right] at (3,0) {$C$}; \node at (1.5,-0.8) {$U$};
\end{tikzpicture}
```

## Подсказка

При последовательном соединении сила тока в резисторах одна и та же, а сопротивления складываются.

## Решение

Дано: $R_1 = 1$~Ом, $R_2 = 0{,}5$~Ом, $U_{AC} = 6$~В. Найти $U_{AB}$.

1. Резисторы соединены последовательно: $R = R_1 + R_2 = 1{,}5$~Ом.

2. Сила тока: $I = \dfrac{U_{AC}}{R} = \dfrac{6}{1{,}5} = 4$~А.

3. Напряжение на $R_1$: $U_{AB} = IR_1 = 4\cdot 1 = 4$~В.

---
id: fipi_oge_B76461
exam: ОГЭ
kim: 7
section: Механика
theme: ИМПУЛЬС. ЗАКОН СОХРАНЕНИЯ ИМПУЛЬСА. УДАРЫ
topic: 1.3.1
level: Б
type: расчётная
answer: "4500"
unit: "кг·м/с"
has_image: true
author_task: false
tags: [МЕХАНИКА, ИМПУЛЬС, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание B76461)
---

## Условие

График зависимости скорости $v$ движения автомобиля от времени $t$ представлен на рисунке.

[[рис 1]]

Чему равен импульс автомобиля через $3$~с после начала движения, если его масса равна $1{,}5$~т?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.6cm, y=0.5cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (1,0) -- (1,5);
  \draw[brandSecondary!30] (2,0) -- (2,5);
  \draw[brandSecondary!30] (3,0) -- (3,5);
  \draw[brandSecondary!30] (4,0) -- (4,5);
  \draw[brandSecondary!30] (5,0) -- (5,5);
  \draw[brandSecondary!30] (0,1) -- (5,1);
  \draw[brandSecondary!30] (0,2) -- (5,2);
  \draw[brandSecondary!30] (0,3) -- (5,3);
  \draw[brandSecondary!30] (0,4) -- (5,4);
  \draw[brandSecondary!30] (0,5) -- (5,5);
  \draw[-{Stealth}, thick] (0,0) -- (6.3,0) node[right] {$t$, с};
  \draw[-{Stealth}, thick] (0,0) -- (0,6.6) node[above] {$v$, $\frac{\text{м}}{\text{с}}$};
  \node[below] at (1,0) {$1$};
  \node[below] at (2,0) {$2$};
  \node[below] at (3,0) {$3$};
  \node[below] at (4,0) {$4$};
  \node[below] at (5,0) {$5$};
  \node[left] at (0,1) {$1$};
  \node[left] at (0,2) {$2$};
  \node[left] at (0,3) {$3$};
  \node[left] at (0,4) {$4$};
  \node[left] at (0,5) {$5$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary] (0,0) -- (5,5);
\end{tikzpicture}
```

## Подсказка

Импульс $p = mv$, массу переведите в килограммы.

## Решение

По графику $v(3) = 3$~м/с.
$$p = mv = 1500\cdot 3 = 4500~\text{кг}\cdot~\dfrac{\text{м}}{\text{с}}.$$

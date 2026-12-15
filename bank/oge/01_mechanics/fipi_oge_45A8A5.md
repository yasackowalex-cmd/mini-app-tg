---
id: fipi_oge_45A8A5
exam: ОГЭ
kim: 6
section: Механика
theme: ДАВЛЕНИЕ И СИЛА АРХИМЕДА
topic: 1.4.2
level: Б
type: расчётная
answer: "3"
unit: ""
has_image: true
author_task: false
tags: [МЕХАНИКА, ПЛОТНОСТЬ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 45A8A5)
---

## Условие

На рисунке приведена столбчатая диаграмма. На ней представлены значения плотности веществ, из которых сделаны два сплошных тела с одинаковой массой. Определите отношение объёма тела 1 к объёму тела 2.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=1cm, y=0.3cm, every node/.style={font=\small}]
  \foreach \y in {1,...,10} \draw[brandSecondary!30] (0,\y) -- (3,\y);
  \draw[-{Stealth}, thick] (0,0) -- (0,11.5) node[above] {$\rho$, $\frac{\text{г}}{\text{см}^3}$};
  \draw[thick] (0,0) -- (3,0);
  \foreach \y in {1,...,10} \node[left] at (0,\y) {\y};
  \node[left] at (0,0) {0};
  \draw[thick, pattern=north east lines] (0.6,0) rectangle (1.2,3);
  \draw[thick, fill=brandSecondary!50] (1.6,0) rectangle (2.2,9);
  \node[below] at (0.9,0) {1};
  \node[below] at (1.9,0) {2};
\end{tikzpicture}
```

## Подсказка

$V = \dfrac{m}{\rho}$: при одинаковой массе объём обратно пропорционален плотности.

## Решение

По диаграмме $\rho_1 = 3~\text{г/см}^3$, $\rho_2 = 9~\text{г/см}^3$. При одинаковой массе $V = \dfrac{m}{\rho}$:
$$\dfrac{V_1}{V_2} = \dfrac{\rho_2}{\rho_1} = \dfrac{9}{3} = 3.$$

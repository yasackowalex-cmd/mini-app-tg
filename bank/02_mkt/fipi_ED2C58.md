---
id: fipi_ED2C58
exam: ЕГЭ
kim: 8
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: Б
type: расчётная
answer: "900"
unit: "Дж"
has_image: true
author_task: false
tags: [МКТ, ТЕРМОДИНАМИКА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание ED2C58)
---

## Условие

Газ в цилиндре под поршнем сжали, и он перешёл из состояния 1 в состояние 2 (см. рисунок). Какую работу совершила внешняя сила?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=12cm, y=0.9cm, every node/.style={font=\small}]
  \draw[xstep=0.1, ystep=1, gray!45, thin] (0,0) grid (0.4,3);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0.47,0) node[below] {$V$, м$^3$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,3.7) node[left] {$p$, $10^3$ Па};
  \node[below left] at (0,0) {$0$};
  \foreach \x/\t in {0.1/0{,}1, 0.2/0{,}2, 0.3/0{,}3, 0.4/0{,}4} \node[below] at (\x,0) {$\t$};
  \foreach \y in {1,2,3} \node[left] at (0,\y) {$\y$};
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.6 with {\arrow{Stealth[scale=1.0]}}}] (0.4,3) -- (0.1,3);
  \fill (0.4,3) circle (1.2pt); \node[above] at (0.4,3) {1};
  \fill (0.1,3) circle (1.2pt); \node[above] at (0.1,3) {2};
\end{tikzpicture}
```

## Подсказка

Работа газа равна площади под графиком процесса на $pV$-диаграмме.

## Решение

Процесс изобарный: $p = 3 \cdot 10^3$~Па, объём уменьшился от $0{,}4$ до $0{,}1~\text{м}^3$. Работа внешней силы при сжатии равна площади под графиком:

$$A_\text{внеш} = p(V_1 - V_2) = 3 \cdot 10^3 \cdot (0{,}4 - 0{,}1) = 900~\text{Дж}.$$

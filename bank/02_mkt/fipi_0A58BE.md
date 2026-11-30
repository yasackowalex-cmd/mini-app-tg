---
id: fipi_0A58BE
exam: ЕГЭ
kim: 9
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: П
type: соответствие/выбор
answer: "24"
unit: ""
has_image: true
author_task: false
tags: [МКТ, ТЕРМОДИНАМИКА, ГРАФИКИ_ПРОЦЕССОВ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 0A58BE)
---

## Условие

На $pV$-диаграмме показаны два процесса, проведённых с одним и тем же количеством разреженного газообразного гелия.

[[рис 1]]

Из приведённого ниже списка выберите два верных утверждения, характеризующих процессы на графике.

1) В процессе 1–2 гелий совершил работу $100$~Дж.\\
2) В процессе 3–4 абсолютная температура гелия изобарно увеличилась в $3$ раза.\\
3) Работа, совершённая гелием, в процессе 1–2 меньше, чем в процессе 3–4.\\
4) В процессе 1–2 внутренняя энергия гелия увеличилась в $5$ раз.\\
5) В состоянии 2 абсолютная температура гелия в $2$ раза выше, чем в состоянии 3.

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.7cm, y=0.7cm, every node/.style={font=\small}]
  \foreach \i in {1,...,5} \draw[gray!50, thin] (\i,0) -- (\i,4);
  \foreach \j in {1,...,4} \draw[gray!50, thin] (0,\j) -- (5,\j);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (5.8,0) node[below] {$V$, л};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,4.7) node[left] {$p$, $10^5$~Па};
  \node[below left] at (0,0) {$0$};
  \foreach \v in {1,...,5} \node[below] at (\v,0) {$\v$};
  \node[left] at (0,2) {$0{,}5$}; \node[left] at (0,4) {$1{,}0$};
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1,2) -- (5,2);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1,4) -- (3,4);
  \fill (1,2) circle (1.2pt); \node[below left] at (1,2) {1};
  \fill (5,2) circle (1.2pt); \node[below left] at (5,2) {2};
  \fill (1,4) circle (1.2pt); \node[above] at (1,4) {3};
  \fill (3,4) circle (1.2pt); \node[above] at (3,4) {4};
\end{tikzpicture}
```

## Подсказка

Температура пропорциональна $pV$: найдите $pV$ в каждом состоянии. Работа газа равна площади под графиком, газ получает теплоту, когда $\Delta U+A>0$.

## Решение

1) Неверно: $A_{12} = 0{,}5 \cdot 10^5 \cdot 4 \cdot 10^{-3} = 200$~Дж.

2) Верно: при $p = \text{const}$ $T \sim V$, объём вырос с $1$ до $3$~л.

3) Неверно: $A_{34} = 1 \cdot 10^5 \cdot 2 \cdot 10^{-3} = 200$~Дж — работы равны.

4) Верно: объём вырос в $5$ раз при постоянном давлении, $U \sim T \sim V$.

5) Неверно: $\dfrac{T_2}{T_3} = \dfrac{p_2V_2}{p_3V_3} = \dfrac{0{,}5 \cdot 5}{1 \cdot 1} = 2{,}5$.

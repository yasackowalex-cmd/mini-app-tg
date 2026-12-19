---
id: fipi_oge_BBE6F9
exam: ОГЭ
kim: 21
section: Тепловые явления
theme: ФАЗОВЫЕ ПЕРЕХОДЫ. ВЛАЖНОСТЬ ВОЗДУХА
topic: 2.2
level: В
type: расчётная (часть 2)
answer: "456"
unit: "кДж"
has_image: true
author_task: false
tags: [ТЕПЛОВЫЕ_ЯВЛЕНИЯ, КРИСТАЛЛИЗАЦИЯ, ГРАФИК]
source: Открытый банк заданий ФИПИ, ОГЭ (задание BBE6F9)
---

## Условие

Зависимость температуры $1$~кг воды от времени в процессе охлаждения представлена на графике. Какое количество теплоты выделилось за $55$~мин охлаждения?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \begin{scope}[x=0.09cm, y=0.06cm]
  \draw[thick, -{Stealth}] (0,0) -- (68,0) node[below] {$\tau$, мин};
  \draw[thick, -{Stealth}] (0,-28) -- (0,32) node[left] {$t$, $^\circ$C};
  \foreach \x in {5,10,...,55} \draw (\x,-1) -- (\x,1);
  \foreach \x in {10,20,...,50} \node[below] at (\x,-1) {\x};
  \foreach \y in {-20,-10,10,20} \draw (-1,\y) -- (1,\y);
  \foreach \y in {-20,20} \node[left] at (-1,\y) {\y};
  \node[below left] at (0,0) {0};
  \draw[dashed, brandSecondary] (0,-20) -- (55,-20) (55,-20) -- (55,0);
  \draw[line width=1.2pt, brandPrimary] (0,20) -- (10,0) -- (50,0) -- (55,-20);
  \end{scope}
\end{tikzpicture}
```

## Подсказка

Разбейте график на участки: остывание воды, кристаллизация (горизонтальный участок), остывание льда.

## Решение

Дано: $m = 1$~кг, $c_\text{в} = 4200~\dfrac{\text{Дж}}{\text{кг}\cdot{}^\circ\text{C}}$, $\lambda = 3{,}3\cdot 10^5~\dfrac{\text{Дж}}{\text{кг}}$, $c_\text{л} = 2100~\dfrac{\text{Дж}}{\text{кг}\cdot{}^\circ\text{C}}$. По графику: вода остывает от $20$ до $0~^\circ\text{C}$, затем кристаллизуется, лёд остывает от $0$ до $-20~^\circ\text{C}$. Найти $Q$.

1. Остывание воды: $Q_1 = c_\text{в}m\cdot 20 = 4200\cdot 1\cdot 20 = 84\,000$~Дж.

2. Кристаллизация: $Q_2 = \lambda m = 330\,000$~Дж.

3. Остывание льда: $Q_3 = c_\text{л}m\cdot 20 = 2100\cdot 1\cdot 20 = 42\,000$~Дж.

4. $Q = Q_1 + Q_2 + Q_3 = 456\,000$~Дж $= 456$~кДж.

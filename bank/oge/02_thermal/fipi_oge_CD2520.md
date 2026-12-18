---
id: fipi_oge_CD2520
exam: ОГЭ
kim: 8
section: Тепловые явления
theme: АГРЕГАТНЫЕ СОСТОЯНИЯ ВЕЩЕСТВА
topic: 2.1
level: Б
type: расчётная
answer: "42"
unit: "кДж"
has_image: true
author_task: false
tags: [ТЕПЛОВЫЕ_ЯВЛЕНИЯ, КОЛИЧЕСТВО_ТЕПЛОТЫ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание CD2520)
---

## Условие

Килограммовый кусок льда внесли с мороза в тёплое помещение. Зависимость температуры льда от времени представлена на рисунке. Какое количество теплоты получил лёд в течение первых $5$~мин?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.1cm, y=0.06cm, every node/.style={font=\small}]
  \draw[-{Stealth}, thick] (0,0) -- (73,0) node[right] {$\tau$, мин};
  \draw[-{Stealth}, thick] (0,-23.3) -- (0,31.7) node[left] {$t$, ${}^\circ$C};
  \draw (20,0) -- (20,-1.33) node[below] {$20$};
  \draw (40,0) -- (40,-1.33) node[below] {$40$};
  \draw (60,0) -- (60,-1.33) node[below] {$60$};
  \node[left] at (0,-20) {$-20$};
  \node[left] at (0,20) {$20$};
  \node[above left] at (0,0) {$0$};
  \foreach \x in {5,10,...,55} \draw (\x,0) -- (\x,-1.3);
  \draw[dashed, brandSecondary] (0,20) -- (60,20) (60,0) -- (60,20);
  \draw[line width=1.2pt, brandPrimary] (0,-20) -- (5,0) -- (50,0) -- (60,20);
\end{tikzpicture}
```

## Подсказка

Что происходит со льдом за первые 5 мин? $Q = cm\Delta t$.

## Решение

За первые $5$~мин лёд нагрелся от $-20~^\circ\text{C}$ до $0~^\circ\text{C}$, на $\Delta t = 20~^\circ\text{C}$. Удельная теплоёмкость льда $c = 2100~\dfrac{\text{Дж}}{\text{кг}\cdot{}^\circ\text{C}}$.

$Q = cm\Delta t = 2100\cdot 1\cdot 20 = 42\,000~\text{Дж} = 42$~кДж.

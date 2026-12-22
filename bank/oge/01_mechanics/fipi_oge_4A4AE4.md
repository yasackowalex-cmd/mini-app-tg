---
id: fipi_oge_4A4AE4
exam: ОГЭ
kim: 7
section: Механика
theme: МЕХАНИЧЕСКАЯ ЭНЕРГИЯ. ЗАКОН СОХРАНЕНИЯ ЭНЕРГИИ
topic: 1.3.3
level: Б
type: расчётная
answer: "300"
unit: "Дж"
has_image: true
author_task: false
tags: [МЕХАНИКА, ПОТ_ЭНЕРГИЯ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 4A4AE4)
---

## Условие

Два шара с разными массами подняты на разную высоту (см. рисунок) относительно поверхности стола. Потенциальная энергия тела 1 равна $300$~Дж. Определите потенциальную энергию тела 2. Считать, что потенциальная энергия отсчитывается от уровня крышки стола.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \fill[brandSecondary!50] (-0.6,-0.25) rectangle (3.4,0);
  \draw[thick] (-0.6,0) -- (3.4,0);
  \draw[{Stealth}-{Stealth}] (0.3,0) -- (0.3,2.6) node[midway, left] {$2h$};
  \draw[thick, fill=white] (0.3,2.78) circle (0.18) node[right=5pt] {$m$};
  \node[above] at (0.3,3.0) {(1)};
  \draw[{Stealth}-{Stealth}] (2.2,0) -- (2.2,1.3) node[midway, left] {$h$};
  \draw[thick, fill=white] (2.2,1.48) circle (0.18) node[right=5pt] {$2m$};
  \node[above] at (2.2,1.7) {(2)};
\end{tikzpicture}
```

## Подсказка

Потенциальная энергия $E_p = mgh$ пропорциональна массе и высоте.

## Решение

$E_1 = mg\cdot 2h$, $E_2 = 2m\cdot g\cdot h = E_1$. Значит, $E_2 = 300$~Дж.

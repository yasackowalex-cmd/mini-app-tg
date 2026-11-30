---
id: fipi_8DC80E
exam: ЕГЭ
kim: 8
section: МКТ и термодинамика
theme: КОЛИЧЕСТВО ТЕПЛОТЫ. УДЕЛЬНАЯ ТЕПЛОЕМКОСТЬ. ФАЗОВЫЕ ПЕРЕХОДЫ
topic: 2.4
level: Б
type: расчётная
answer: "500"
unit: "Дж/(кг·К)"
has_image: true
author_task: false
tags: [МКТ, ТЕПЛОТА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 8DC80E)
---

## Условие

Твёрдое тело массой $2$~кг остывает. На рисунке изображён график зависимости абсолютной температуры тела $T$ от отданного им количества теплоты $Q$. Определите удельную теплоёмкость вещества, из которого изготовлено тело.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.045cm, y=1cm, every node/.style={font=\small}]
  \draw[gray!45, thin] (20,0) -- (20,3.45);
  \draw[gray!45, thin] (40,0) -- (40,3.45);
  \draw[gray!45, thin] (60,0) -- (60,3.45);
  \draw[gray!45, thin] (80,0) -- (80,3.45);
  \draw[gray!45, thin] (0,0.75) -- (80,0.75); \node[left] at (0,0.75) {$300$};
  \draw[gray!45, thin] (0,1.65) -- (80,1.65); \node[left] at (0,1.65) {$330$};
  \draw[gray!45, thin] (0,2.55) -- (80,2.55); \node[left] at (0,2.55) {$360$};
  \draw[gray!45, thin] (0,3.45) -- (80,3.45); \node[left] at (0,3.45) {$390$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (95,0) node[below] {$Q$, кДж};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,4.05) node[left] {$T$, К};
  \draw[white, line width=3pt] (0,0.15) -- (0,0.3); \draw[thick] (-3,0.12) -- (3,0.2); \draw[thick] (-3,0.25) -- (3,0.33);
  \node[below left] at (0,0) {$0$};
  \node[below] at (20,0) {$20$};
  \node[below] at (40,0) {$40$};
  \node[below] at (60,0) {$60$};
  \draw[ultra thick, brandPrimary] (0,2.55) -- (68,0.51);
\end{tikzpicture}
```

## Подсказка

Количество теплоты при нагревании и охлаждении $Q = cm\Delta T$; изменение температуры и теплоту возьмите с графика.

## Решение

По графику, отдав $Q = 60$~кДж, тело остыло от $360$~К до $300$~К: $\Delta T = 60$~К.

$$c = \frac{Q}{m\Delta T} = \frac{60\,000}{2 \cdot 60} = 500~\text{Дж/(кг}\cdot\text{К)}.$$

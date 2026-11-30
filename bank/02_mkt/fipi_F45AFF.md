---
id: fipi_F45AFF
exam: ЕГЭ
kim: 8
section: МКТ и термодинамика
theme: КОЛИЧЕСТВО ТЕПЛОТЫ. УДЕЛЬНАЯ ТЕПЛОЕМКОСТЬ. ФАЗОВЫЕ ПЕРЕХОДЫ
topic: 2.4
level: Б
type: расчётная
answer: "900"
unit: "Дж/(кг·К)"
has_image: true
author_task: false
tags: [МКТ, ТЕПЛОТА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание F45AFF)
---

## Условие

На рисунке показана зависимость температуры металлической детали массой $2$~кг от переданного ей количества теплоты. Чему равна удельная теплоёмкость металла?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.06cm, y=0.12cm, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (115,0) node[below] {$Q$, кДж};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,30) node[left] {$T$, К};
  \draw[white, line width=3pt] (0,2) -- (0,4); \draw[thick] (-1.5,1.6) -- (1.5,2.6); \draw[thick] (-1.5,3.4) -- (1.5,4.4);
  \draw[white, line width=3pt] (5,0) -- (8,0); \draw[thick] (4.5,-0.8) -- (6.5,0.8); \draw[thick] (7,-0.8) -- (9,0.8);
  \node[below left] at (0,0) {$0$};
  \draw[dashed] (0,14) -- (40,14) -- (40,0); \draw[dashed] (0,24) -- (76,24) -- (76,0);
  \node[left] at (0,14) {$273$}; \node[left] at (0,24) {$293$}; \node[below] at (40,0) {$100$}; \node[below] at (76,0) {$136$};
  \draw[ultra thick, brandPrimary] (22,9) -- (76,24);
  \fill (40,14) circle (1.2pt); \fill (76,24) circle (1.2pt);
\end{tikzpicture}
```

## Подсказка

Количество теплоты при нагревании и охлаждении $Q = cm\Delta T$; изменение температуры и теплоту возьмите с графика.

## Решение

По графику, получив $Q = 136 - 100 = 36$~кДж, деталь нагрелась от $273$~К до $293$~К: $\Delta T = 20$~К.

$$c = \frac{Q}{m\Delta T} = \frac{36\,000}{2 \cdot 20} = 900~\text{Дж/(кг}\cdot\text{К)}.$$

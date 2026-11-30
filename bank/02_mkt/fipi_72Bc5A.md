---
id: fipi_72Bc5A
exam: ЕГЭ
kim: 8
section: МКТ и термодинамика
theme: КОЛИЧЕСТВО ТЕПЛОТЫ. УДЕЛЬНАЯ ТЕПЛОЕМКОСТЬ. ФАЗОВЫЕ ПЕРЕХОДЫ
topic: 2.4
level: Б
type: расчётная
answer: "10"
unit: "кг"
has_image: true
author_task: false
tags: [МКТ, ТЕПЛОТА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 72Bc5A)
---

## Условие

Твёрдое тело нагревают. На рисунке представлен график зависимости абсолютной температуры тела от полученного им количества теплоты. Удельная теплоёмкость вещества, из которого состоит тело, равна $360$~Дж/(кг$\cdot$К). Чему равна масса тела?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.012cm, y=0.03cm, every node/.style={font=\small}]
  \foreach \x in {120,240,360,480} \draw[dashed, gray!60] (\x,0) -- (\x,90);
  \foreach \y in {20,45,70,90} \draw[dashed, gray!60] (0,\y) -- (480,\y);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (540,0) node[below] {$Q$, кДж};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,105) node[left] {$T$, К};
  \draw[white, line width=3pt] (0,5) -- (0,10); \draw[thick] (-8,4) -- (8,7); \draw[thick] (-8,9) -- (8,12);
  \node[below left] at (0,0) {$0$};
  \foreach \x in {120,240,360} \node[below] at (\x,0) {$\x$};
  \node[left] at (0,20) {$100$}; \node[left] at (0,45) {$150$}; \node[left] at (0,70) {$200$};
  \draw[ultra thick, brandPrimary] (0,20) -- (450,82.5);
\end{tikzpicture}
```

## Подсказка

Количество теплоты при нагревании и охлаждении $Q = cm\Delta T$; изменение температуры и теплоту возьмите с графика.

## Решение

По графику, получив $Q = 360$~кДж, тело нагрелось от $100$~К до $200$~К: $\Delta T = 100$~К.

$$m = \frac{Q}{c\Delta T} = \frac{360\,000}{360 \cdot 100} = 10~\text{кг}.$$

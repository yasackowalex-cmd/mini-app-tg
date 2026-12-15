---
id: fipi_oge_325715
exam: ОГЭ
kim: 7
section: Механика
theme: МЕХАНИЧЕСКАЯ ЭНЕРГИЯ. ЗАКОН СОХРАНЕНИЯ ЭНЕРГИИ
topic: 1.3.3
level: Б
type: расчётная
answer: "9"
unit: "Дж"
has_image: true
author_task: false
tags: [МЕХАНИКА, ЗСЭ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание 325715)
---

## Условие

Тело брошено вертикально вверх. На рисунке показан график зависимости кинетической энергии тела от его высоты над точкой броска.

[[рис 1]]

Чему равна полная энергия тела на высоте $4$~м относительно точки броска? Сопротивлением воздуха пренебречь. Потенциальную энергию тела в точке броска считать равной нулю.

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.6cm, y=0.14cm, every node/.style={font=\small}]
  \draw[brandSecondary!30] (1,0) -- (1,15);
  \draw[brandSecondary!30] (2,0) -- (2,15);
  \draw[brandSecondary!30] (3,0) -- (3,15);
  \draw[brandSecondary!30] (4,0) -- (4,15);
  \draw[brandSecondary!30] (5,0) -- (5,15);
  \draw[brandSecondary!30] (0,3) -- (5,3);
  \draw[brandSecondary!30] (0,6) -- (5,6);
  \draw[brandSecondary!30] (0,9) -- (5,9);
  \draw[brandSecondary!30] (0,12) -- (5,12);
  \draw[brandSecondary!30] (0,15) -- (5,15);
  \draw[-{Stealth}, thick] (0,0) -- (6.3,0) node[right] {$h$, м};
  \draw[-{Stealth}, thick] (0,0) -- (0,19.8) node[above] {$E_k$, Дж};
  \node[below] at (1,0) {$1$};
  \node[below] at (2,0) {$2$};
  \node[below] at (3,0) {$3$};
  \node[below] at (4,0) {$4$};
  \node[below] at (5,0) {$5$};
  \node[left] at (0,3) {$3$};
  \node[left] at (0,6) {$6$};
  \node[left] at (0,9) {$9$};
  \node[left] at (0,12) {$12$};
  \node[left] at (0,15) {$15$};
  \node[below left] at (0,0) {$0$};
  \draw[very thick, brandPrimary] (0,9) -- (5.5,0.75);
\end{tikzpicture}
```

## Подсказка

Без сопротивления воздуха полная механическая энергия одинакова на любой высоте.

## Решение

В точке броска ($h = 0$) потенциальная энергия равна нулю, а кинетическая по графику $9$~Дж, полная энергия $9$~Дж. Без сопротивления воздуха она сохраняется, на высоте $4$~м она тоже $9$~Дж.

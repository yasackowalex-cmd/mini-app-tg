---
id: fipi_oge_CDE367
exam: ОГЭ
kim: 9
section: Электромагнитные явления
theme: ЗАКОН ОМА
topic: 3.1.2
level: Б
type: расчётная
answer: "4"
unit: "Ом"
has_image: true
author_task: false
tags: [ЭЛЕКТРОМАГНИТНЫЕ_ЯВЛЕНИЯ, ЗАКОН_ОМА, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание CDE367)
---

## Условие

На рисунке представлены графики зависимости силы тока $I$ в проводнике от напряжения $U$ на его концах для четырёх проводников.

[[рис 1]]

Чему равно электрическое сопротивление проводника Г?

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.6cm, y=0.45cm, every node/.style={font=\small}]
  \draw[-{Stealth}, thick] (0,0) -- (7.3,0) node[right] {$U$, В};
  \draw[-{Stealth}, thick] (0,0) -- (0,6.2) node[left] {$I$, А};
  \node[below left] at (0,0) {0};
  \foreach \x in {1,...,6} {\draw (\x,0.08) -- (\x,-0.08); \node[below] at (\x,0) {\x};}
  \foreach \y in {1,...,5} {\draw (0.08,\y) -- (-0.08,\y); \node[left] at (0,\y) {\y};}
  \draw[dashed] (0,4) -- (4,4) -- (4,0); \draw[dashed] (2,0) -- (2,4); \draw[dashed] (0,2) -- (4,2); \draw[dashed] (0,1) -- (4,1);
  \draw[very thick, brandPrimary] (0,0) -- (2.75,5.5) node[right] {А};
  \draw[very thick, brandPrimary] (0,0) -- (5,5) node[right] {Б};
  \draw[very thick, brandPrimary] (0,0) -- (6.4,3.2) node[right] {В};
  \draw[very thick, brandPrimary] (0,0) -- (6.4,1.6) node[right] {Г};
\end{tikzpicture}
```

## Подсказка

Закон Ома $R = \dfrac{U}{I}$. Возьмите на графике Г точку, где обе величины удобно прочитать.

## Решение

По графику Г при $U = 4$~В сила тока $I = 1$~А.

$R = \dfrac{U}{I} = \dfrac{4}{1} = 4$~Ом.

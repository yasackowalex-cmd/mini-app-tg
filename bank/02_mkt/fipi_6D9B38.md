---
id: fipi_6D9B38
exam: ЕГЭ
kim: 7
section: МКТ и термодинамика
theme: УРАВНЕНИЕ МЕНДЕЛЕЕВА-КЛАПЕЙРОНА. ОСНОВНЫЕ ГАЗОВЫЕ ЗАКОНЫ
topic: 2.2
level: Б
type: расчётная
answer: "1"
unit: ""
has_image: true
author_task: false
tags: [МКТ, ГАЗОВЫЕ_ЗАКОНЫ, ГРАФИКИ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 6D9B38)
---

## Условие

На рисунке приведён график зависимости давления $1$~моль разреженного газа от температуры. Изменения происходят в направлении, указанном стрелкой. Какой из участков соответствует изотермическому расширению газа?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (4.0,0) node[below] {$T$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,3.6) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[dashed, brandSecondary!55] (0,0) -- (2,1.5);
  \draw[thin] (0,1.5) -- (1,1.5); \draw[thin] (2.8,0.9) -- (2.8,2.1);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1,3) -- (1,1.5);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.6 with {\arrow{Stealth[scale=1.0]}}}] (1,1.5) -- (2,1.5);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.6 with {\arrow{Stealth[scale=1.0]}}}] (2,1.5) -- (2.8,2.1);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.6 with {\arrow{Stealth[scale=1.0]}}}] (2.8,2.1) -- (2.8,3);
  \fill (1,3) circle (1.2pt); \node[left] at (1,3) {};
  \fill (1,1.5) circle (1.2pt); \node[left] at (1,1.5) {};
  \fill (2,1.5) circle (1.2pt); \node[left] at (2,1.5) {};
  \fill (2.8,2.1) circle (1.2pt); \node[left] at (2.8,2.1) {};
  \fill (2.8,3) circle (1.2pt); \node[left] at (2.8,3) {};
  \node[left] at (1,2.3) {1}; \node[above] at (1.5,1.5) {2}; \node[below right] at (2.4,1.8) {3}; \node[right] at (2.8,2.6) {4};
\end{tikzpicture}
```

## Подсказка

Прямая, продолжение которой проходит через начало координат графика $p$–$T$ или $V$–$T$, — изохора или изобара. Вертикальный отрезок на таком графике — изотерма.

## Решение

Изотермический процесс идёт при постоянной температуре — на графике $p$–$T$ это вертикальные участки 1 и 4.

При постоянной температуре $pV = \text{const}$: газ расширяется, когда давление уменьшается. Давление уменьшается на участке 1, на участке 4 оно растёт (сжатие).

Изотермическому расширению соответствует участок 1.

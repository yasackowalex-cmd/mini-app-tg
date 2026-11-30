---
id: fipi_6A61CB
exam: ЕГЭ
kim: 9
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: П
type: соответствие/выбор
answer: "15"
unit: ""
has_image: true
author_task: false
tags: [МКТ, ТЕРМОДИНАМИКА, ГРАФИКИ_ПРОЦЕССОВ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 6A61CB)
---

## Условие

На рисунке приведены графики двух изотермических процессов, проводимых с одной и той же массой одноатомного идеального газа.

[[рис 1]]

Выберите два верных утверждения о процессах, происходящих с газом.

1) Процесс 1 идёт при более высокой температуре.\\
2) В процессе 1 внутренняя энергия газа увеличивается.\\
3) Оба процесса идут при одной и той же температуре.\\
4) Процесс 2 идёт при более высокой температуре.\\
5) В процессе 1 объём газа увеличивается.

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=0.7cm, y=0.0035cm, every node/.style={font=\small}]
  \foreach \i in {1,...,5} \draw[gray!50, thin] (\i,0) -- (\i,1000);
  \foreach \j in {200,400,...,1000} \draw[gray!50, thin] (0,\j) -- (5,\j);
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (5.8,0) node[below] {$V$, л};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,1180) node[left] {$p$, кПа};
  \node[below left] at (0,0) {$0$};
  \foreach \v in {1,...,5} \node[below] at (\v,0) {$\v$};
  \foreach \j in {200,400,...,1000} \node[left] at (0,\j) {$\j$};
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.35 with {\arrow{Stealth[scale=1.0]}}}] plot[domain=2:5, samples=40] (\x,{2000/\x});
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.3 with {\arrow{Stealth[scale=1.0]}}}] plot[domain=0.6:5, samples=60] (\x,{600/\x});
  \node[above right] at (4.6,435) {1}; \node[above right] at (4.6,130) {2};
\end{tikzpicture}
```

## Подсказка

Для данной массы газа $pV = \nu RT$: изотерма, расположенная дальше от осей, соответствует более высокой температуре.

## Решение

1) Верно: для изотермы 1 $pV = 400 \cdot 5 = 2000$~Дж, для изотермы 2 $pV \approx 120 \cdot 5 = 600$~Дж; $T \sim pV$.

2) Неверно: температура постоянна — внутренняя энергия не меняется.

3) Неверно: произведения $pV$ разные.

4) Неверно: у изотермы 2 $pV$ меньше.

5) Верно: стрелка показывает движение в сторону больших объёмов.

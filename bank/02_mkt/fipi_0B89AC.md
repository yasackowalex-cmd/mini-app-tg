---
id: fipi_0B89AC
exam: ЕГЭ
kim: 9
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: П
type: соответствие/выбор
answer: "45"
unit: ""
has_image: true
author_task: false
tags: [МКТ, ТЕРМОДИНАМИКА, ГРАФИКИ_ПРОЦЕССОВ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 0B89AC)
---

## Условие

На рисунке показан график циклического процесса, проведённого с одноатомным идеальным газом, в координатах $V$–$T$, где $V$ — объём газа, $T$ — абсолютная температура газа. Количество вещества газа постоянно.

[[рис 1]]

Из приведённого ниже списка выберите два правильных утверждения, характеризующих процессы на графике.

1) Газ за цикл совершает работу, равную нулю.\\
2) Давление газа в процессе $AB$ постоянно, при этом внешние силы совершают над газом положительную работу.\\
3) В процессе $BC$ газ отдаёт положительное количество теплоты.\\
4) В процессе $CD$ внутренняя энергия газа уменьшается.\\
5) В процессе $DA$ давление газа изотермически уменьшается.

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
\draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (4.3,0) node[below] {$T$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,3.8) node[left] {$V$};
  \node[below left] at (0,0) {$0$};
  \draw[dashed, gray] (0,0) -- (1,1.6);
  \draw[dashed, gray] (0,0) -- (1,0.889);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.5 with {\arrow{Stealth[scale=0.9]}}}] (1,1.6) -- (2,3.2);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.56 with {\arrow{Stealth[scale=0.9]}}}] (2,3.2) -- (3.6,3.2);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.5 with {\arrow{Stealth[scale=0.9]}}}] (3.6,3.2) -- (1,0.889);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.58 with {\arrow{Stealth[scale=0.9]}}}] (1,0.889) -- (1,1.6);
  \fill (1,1.6) circle (1.2pt) node[left] {$A$};
  \fill (2,3.2) circle (1.2pt) node[above] {$B$};
  \fill (3.6,3.2) circle (1.2pt) node[above right] {$C$};
  \fill (1,0.889) circle (1.2pt) node[below right] {$D$};
\end{tikzpicture}
```

## Подсказка

На графике $V$–$T$ прямая через начало координат — изобара, горизонтальный участок — изохора, вертикальный — изотерма. Для каждого участка определите знаки $A$, $\Delta U$ и $Q$.

## Решение

$AB$ и $CD$ лежат на прямых через начало координат — изобары ($CD$ — при большем давлении, у неё меньше наклон). $BC$ — изохорное нагревание, $DA$ — изотермическое расширение.

1) Неверно: на $pV$-диаграмме цикл охватывает ненулевую площадь: газ расширяется при меньшем давлении ($AB$), а сжимается при большем ($CD$), работа за цикл отрицательна.

2) Неверно: в процессе $AB$ газ расширяется и сам совершает положительную работу.

3) Неверно: $A = 0$, температура растёт: $Q = \Delta U > 0$.

4) Верно: температура уменьшается.

5) Верно: объём растёт при постоянной температуре.

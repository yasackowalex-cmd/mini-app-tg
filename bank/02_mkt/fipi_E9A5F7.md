---
id: fipi_E9A5F7
exam: ЕГЭ
kim: 9
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: П
type: соответствие/выбор
answer: "34"
unit: ""
has_image: true
author_task: false
tags: [МКТ, ТЕРМОДИНАМИКА, ГРАФИКИ_ПРОЦЕССОВ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание E9A5F7)
---

## Условие

На рисунке показан график циклического процесса, проведённого с одноатомным идеальным газом, в координатах $p$–$T$, где $p$ — давление газа, $T$ — абсолютная температура газа. Количество вещества газа постоянно.

[[рис 1]]

Из приведённого ниже списка выберите два правильных утверждения, характеризующих процессы на графике.

1) Газ за цикл совершает работу, равную нулю.\\
2) В процессе $AB$ газ отдаёт положительное количество теплоты.\\
3) В процессе $BC$ внутренняя энергия газа остаётся неизменной.\\
4) В процессе $CD$ работа газа равна нулю.\\
5) В процессе $DA$ газ изотермически расширяется.

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=1.0cm, y=1.0cm, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (2.6,0) node[below] {$T$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,4.2) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[dashed, thick] (0,0) -- (0.6,1.2); \draw[dashed, thick] (0,0) -- (0.6,0.4);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (0.6,1.2) -- (1.8,3.6);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1.8,3.6) -- (1.8,1.2);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1.8,1.2) -- (0.6,0.4);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (0.6,0.4) -- (0.6,1.2);
  \fill (0.6,1.2) circle (1.2pt); \node[left] at (0.6,1.2) {$A$};
  \fill (1.8,3.6) circle (1.2pt); \node[above] at (1.8,3.6) {$B$};
  \fill (1.8,1.2) circle (1.2pt); \node[right] at (1.8,1.2) {$C$};
  \fill (0.6,0.4) circle (1.2pt); \node[below right] at (0.6,0.4) {$D$};
\end{tikzpicture}
```

## Подсказка

На графике $p$–$T$ прямая через начало координат — изохора, горизонтальный участок — изобара, вертикальный — изотерма. Для каждого участка определите знаки $A$, $\Delta U$ и $Q$.

## Решение

$AB$ и $CD$ лежат на прямых через начало координат — изохоры ($AB$ — при меньшем объёме, у неё больше наклон). $AB$ — изохорное нагревание, $BC$ — изотермическое расширение, $CD$ — изохорное охлаждение, $DA$ — изотермическое сжатие. Газ расширяется при более высокой температуре, чем сжимается, поэтому работа за цикл положительна.

1) Неверно: работа за цикл положительна.

2) Неверно: $A = 0$, температура растёт: $Q = \Delta U > 0$.

3) Верно: процесс изотермический.

4) Верно: процесс изохорный.

5) Неверно: давление растёт при постоянной температуре — газ сжимается.

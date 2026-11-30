---
id: fipi_9F9E6D
exam: ЕГЭ
kim: 22
section: Механика
theme: СИЛА ТРЕНИЯ
topic: 1.2.4
level: П
type: расчётная (часть 2)
answer: "1,7"
unit: "Н"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 9F9E6D)
---

## Условие

На шероховатой наклонной плоскости, образующей с горизонтом угол $\alpha = 30^\circ$, лежит маленькая шайба массой $m = 500$~г. Коэффициент трения шайбы о плоскость $\mu = 0{,}7$. Какую минимальную силу $F_{\min}$ в горизонтальном направлении вдоль плоскости надо приложить к шайбе, чтобы она сдвинулась с места?

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \fill[brandSecondary!8] (0,0) -- (3,0) -- (4.6,1.2) -- (1.6,1.2) -- cycle;
  \draw[thick] (0,0) -- (3,0) -- (4.6,1.2) -- (1.6,1.2) -- cycle;
  \draw[thick] (3,0) -- (4.6,0.45) -- (4.6,1.2);
  \draw[thin, dashed] (3,0) -- (4.6,0.45);
  \draw (3.55,0.155) arc (16:37:0.57); \node at (3.75,0.32) {$\alpha$};
  \draw[thick, fill=brandSecondary!45] (2.15,0.62) ellipse (0.2 and 0.08);
  \draw[Fvec] (2.35,0.62) -- (3.05,0.62) node[above] {$\vec F$};
  \node[above left] at (2.05,0.66) {$m$};
\end{tikzpicture}
```

## Подсказка

В плоскости ската сила трения уравновешивает сумму двух перпендикулярных сил: $\vec F$ и составляющей силы тяжести $mg\sin\alpha$.

## Решение

Сила $\vec F$ горизонтальна и лежит в плоскости, т. е. перпендикулярна скату. Перпендикулярно плоскости действуют $mg\cos\alpha$ и сила реакции, поэтому $N = mg\cos\alpha$.

В плоскости на шайбу действуют сила $\vec F$, составляющая силы тяжести $mg\sin\alpha$ вдоль ската и сила трения покоя $\vec F_{\text{тр}}$ (рис. 1). Пока шайба покоится, сила трения уравновешивает сумму двух перпендикулярных сил:

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[thick, brandSecondary!60] (-2.2,-1.6) rectangle (2.2,1.4);
  \node[brandSecondary, above right] at (-2.2,1.4) {вид на наклонную плоскость};
  \draw[dashed, brandSecondary] (-2.2,-1.6) -- (2.2,-1.6) node[below left] {нижний край};
  \fill (0,0) circle (1.5pt);
  \draw[Fvec] (0,0) -- (1.6,0) node[right] {$\vec F$};
  \draw[Fvec] (0,0) -- (0,-1.2) node[left] {$mg\sin\alpha$};
  \draw[Fvec] (0,0) -- (-1.15,0.86) node[above] {$\vec F_{\text{тр}}$};
  \draw[dashed, thin] (1.6,0) -- (1.6,-1.2) -- (0,-1.2);
  \draw[dashed, thin] (0,0) -- (1.6,-1.2);
\end{tikzpicture}
```

$F_{\text{тр}} = \sqrt{F^2 + (mg\sin\alpha)^2}$.

Шайба сдвинется, когда сила трения покоя достигнет максимума $\mu N = \mu mg\cos\alpha$:

$F_{\min} = mg\sqrt{\mu^2\cos^2\alpha - \sin^2\alpha} = 5\cdot\sqrt{0{,}49\cdot 0{,}75 - 0{,}25} = 5\cdot\sqrt{0{,}1175} \approx 1{,}7$~Н.

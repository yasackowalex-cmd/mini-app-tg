---
id: fipi_EB0004
exam: ЕГЭ
kim: 26
section: Механика
theme: МЕХАНИКА (ВЫСОКИЙ УРОВЕНЬ СЛОЖНОСТИ)
topic: 1.4.1
level: В
type: расчётная (часть 2)
answer: "3"
unit: "кг"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание EB0004)
---

## Условие

К двум вертикально расположенным пружинам одинаковой длины подвесили однородный стержень длиной $L = 30$~см. Если к этому стержню подвесить груз массой $m = 3$~кг на расстоянии $d = 5$~см от правой пружины, то стержень будет расположен горизонтально, и растяжения обеих пружин будут одинаковы (см. рисунок). Жёсткость левой пружины в $2$ раза меньше, чем правой. Чему равна масса стержня $M$? Сделайте рисунок с указанием используемых в решении сил.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=0.9, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!50] (-0.3,2.6) rectangle (4.5,2.75);
  \draw[thick] (-0.3,2.6) -- (4.5,2.6);
  \draw[thick, decorate, decoration={coil, aspect=0.5, segment length=2.4mm, amplitude=2mm}] (0.1,2.6) -- (0.1,1.0);
  \draw[thick, decorate, decoration={coil, aspect=0.5, segment length=2.4mm, amplitude=2mm}] (4.1,2.6) -- (4.1,1.0);
  \draw[line width=2.4pt] (0,1.0) -- (4.2,1.0);
  \draw[thick] (3.4,1.0) -- (3.4,0.55); \draw[thick, fill=white] (3.22,0.2) rectangle (3.58,0.55);
  \draw[thin] (3.4,1.0) -- (3.4,2.0); \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (3.4,1.9) -- (4.1,1.9) node[midway, above] {$d$};
  \draw[thin] (0.1,0.95) -- (0.1,-0.1); \draw[thin] (4.1,0.95) -- (4.1,-0.1);
  \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (0.1,0) -- (4.1,0) node[midway, below] {$L$};
\end{tikzpicture}
```

## Подсказка

Растяжения одинаковы, значит, силы упругости относятся как жёсткости. Добавьте правило моментов.

## Решение

\textbf{Обоснование.} Систему отсчёта, связанную с Землёй, считаем инерциальной. Стержень считаем твёрдым телом; он покоится, поэтому равны нулю сумма сил, действующих на него, и сумма моментов этих сил относительно любой оси. Стержень однородный, сила тяжести $M\vec g$ приложена в его середине $O$. Груз покоится, нить лёгкая, поэтому нить действует на стержень с силой $mg$. Пружины лёгкие и деформированы упруго, их силы упругости подчиняются закону Гука.

\textbf{Решение.} На стержень действуют силы упругости пружин $\vec F_1$ (левая) и $\vec F_2$ (правая), сила тяжести $M\vec g$ и сила со стороны нити с грузом, равная $mg$ (рис. 1).

```latex
\begin{tikzpicture}[scale=0.9, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!50] (-0.3,2.6) rectangle (4.5,2.75);
  \draw[thick] (-0.3,2.6) -- (4.5,2.6);
  \draw[thick, decorate, decoration={coil, aspect=0.5, segment length=2.4mm, amplitude=2mm}] (0.1,2.6) -- (0.1,1.0);
  \draw[thick, decorate, decoration={coil, aspect=0.5, segment length=2.4mm, amplitude=2mm}] (4.1,2.6) -- (4.1,1.0);
  \draw[line width=2.4pt] (0,1.0) -- (4.2,1.0);
  \draw[thick] (3.4,1.0) -- (3.4,0.55); \draw[thick, fill=white] (3.22,0.2) rectangle (3.58,0.55);
  \draw[Fvec] (0.45,1.0) -- (0.45,1.6) node[right] {$\vec F_1$};
  \draw[Fvec] (3.75,1.0) -- (3.75,2.2) node[left] {$\vec F_2$};
  \fill (2.1,1.0) circle (1.4pt); \node[above] at (2.1,1.0) {$O$};
  \draw[Fvec] (2.1,1.0) -- (2.1,0.3) node[below] {$M\vec g$};
  \draw[Fvec] (3.4,0.2) -- (3.4,-0.5) node[below] {$m\vec g$};
\end{tikzpicture}
```

Растяжения пружин одинаковы, по закону Гука $\dfrac{F_2}{F_1} = \dfrac{k_2}{k_1} = 2$, т. е. $F_2 = 2F_1$.

Равновесие сил: $F_1 + F_2 = Mg + mg$, $3F_1 = (M + m)g$.

Правило моментов относительно левого конца стержня:

$F_2L = Mg\dfrac{L}{2} + mg(L - d)$, $2F_1L = Mg\dfrac{L}{2} + mg(L - d)$.

Подставим $F_1 = \dfrac{(M + m)g}{3}$: $\dfrac{2(M + m)L}{3} = \dfrac{ML}{2} + m(L - d)$.

$\dfrac{2(M + 3)\cdot 0{,}3}{3} = 0{,}15M + 3\cdot 0{,}25$, $0{,}2M + 0{,}6 = 0{,}15M + 0{,}75$, $M = 3$~кг.

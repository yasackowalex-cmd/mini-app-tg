---
id: fipi_0D668C
exam: ЕГЭ
kim: 9
section: МКТ и термодинамика
theme: ПЕРВОЕ НАЧАЛО ТЕРМОДИНАМИКИ. РАБОТА ГАЗА. ВНУТРЕННЯЯ ЭНЕРГИЯ
topic: 2.5
level: П
type: соответствие/выбор
answer: "13"
unit: ""
has_image: true
author_task: false
tags: [МКТ, ТЕРМОДИНАМИКА, ГРАФИКИ_ПРОЦЕССОВ]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 0D668C)
---

## Условие

1 моль одноатомного идеального газа совершает цикл 1–2–3–1, при котором давление $p$ газа изменяется с изменением плотности $\rho$ газа так, как показано на рисунке. Значения плотности и давления в вершинах цикла представлены на графике.

[[рис 1]]

Выберите из предложенного перечня все верные утверждения.

1) Работа газа в процессе 1–2 равна нулю.\\
2) В процессе 3–1 газ отдаёт положительное количество теплоты.\\
3) Температура газа в состоянии 3 минимальна.\\
4) Внутренняя энергия газа в процессе 2–3 увеличивается.\\
5) При переходе газа из состояния 3 в состояние 1 внутренняя энергия не меняется.

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[x=1.3cm, y=1.3cm, every node/.style={font=\small}]
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (2.7,0) node[below] {$\rho$};
  \draw[-{Stealth[scale=0.8]}, thick] (0,0) -- (0,2.7) node[left] {$p$};
  \node[below left] at (0,0) {$0$};
  \draw[dashed, gray!70] (0,2) -- (1,2);
  \draw[dashed, gray!70] (0,1) -- (1,1);
  \draw[dashed, gray!70] (1,0) -- (1,1);
  \draw[dashed, gray!70] (2,0) -- (2,1);
  \node[left] at (0,1) {$p_0$}; \node[left] at (0,2) {$2p_0$};
  \node[below] at (1,0) {$\rho_0$}; \node[below] at (2,0) {$2\rho_0$};
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1,2) -- (1,1);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (1,1) -- (2,1);
  \draw[very thick, brandPrimary, postaction={decorate}, decoration={markings, mark=at position 0.55 with {\arrow{Stealth[scale=1.0]}}}] (2,1) -- (1,2);
  \fill (1,2) circle (1.2pt); \node[above] at (1,2) {1};
  \fill (1,1) circle (1.2pt); \node[below left] at (1,1) {2};
  \fill (2,1) circle (1.2pt); \node[right] at (2,1) {3};
\end{tikzpicture}
```

## Подсказка

Из $pV = \dfrac mM RT$ следует $p = \dfrac{\rho RT}{M}$: температура пропорциональна $\dfrac p\rho$, а объём обратно пропорционален плотности.

## Решение

Из $p = \dfrac{\rho RT}{M}$ температура $T \sim \dfrac p\rho$. Обозначим $T_0 = \dfrac{p_0M}{\rho_0R}$: $T_1 = 2T_0$, $T_2 = T_0$, $T_3 = \dfrac{T_0}{2}$. Объём $V = \dfrac m\rho$ обратно пропорционален плотности.

1) Верно: плотность постоянна — объём постоянен.

2) Неверно: в 3–1 плотность уменьшается (газ расширяется, $A > 0$), температура растёт ($\Delta U > 0$): $Q > 0$ — газ получает теплоту.

3) Верно.

4) Неверно: температура уменьшается с $T_0$ до $\dfrac{T_0}{2}$.

5) Неверно: температура растёт с $\dfrac{T_0}{2}$ до $2T_0$.

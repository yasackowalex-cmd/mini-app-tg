---
id: fipi_8B64FD
exam: ЕГЭ
kim: 26
section: Механика
theme: МЕХАНИКА (ВЫСОКИЙ УРОВЕНЬ СЛОЖНОСТИ)
topic: 1.3.1
level: В
type: расчётная (часть 2)
answer: "$\omega = \sqrt{\dfrac{g(\mu\sin\alpha - \cos\alpha)}{L\sin\alpha(\sin\alpha + \mu\cos\alpha)}}$"
unit: ""
has_image: false
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 8B64FD)
---

## Условие

Полый конус с углом при вершине $2\alpha$ вращается вокруг вертикальной оси, совпадающей с его осью симметрии. Вершина конуса обращена вверх. На внешней поверхности конуса находится небольшая шайба, коэффициент трения которой о поверхность конуса равен $\mu$. При какой максимальной угловой скорости вращения конуса шайба будет неподвижна относительно конуса, находясь на расстоянии $L$ от вершины? Сделайте рисунок с указанием сил, действующих на шайбу.

## Рисунок (TikZ)



## Подсказка

Запишите второй закон Ньютона в проекциях на горизонталь и вертикаль. Ускорение $\omega^2L\sin\alpha$ направлено к оси.

## Решение

На шайбу действуют сила тяжести $m\vec g$, сила нормальной реакции $\vec N$, перпендикулярная образующей конуса, и сила трения покоя $\vec F_{\text{тр}}$, направленная вдоль образующей к вершине (рис. 1). Шайба движется по горизонтальной окружности радиусом $r = L\sin\alpha$, её ускорение $a = \omega^2r$ направлено к оси.

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \draw[dashed, brandSecondary!55] (0,3.2) -- (0,-0.3);
  \draw[thick, fill=brandSecondary!8] (0,3) -- (-1.6,0) -- (1.6,0) -- cycle;
  \draw (0,2.4) arc (-90:-118:0.6); \node at (-0.17,2.12) {$\alpha$};
  \draw[thick, fill=brandSecondary!45, rotate around={-28.07:(0.8,1.5)}] (0.72,1.5) rectangle (0.98,1.72);
  \draw[Fvec] (0.9,1.62) -- (0.9,0.55) node[below] {$m\vec g$};
  \draw[Fvec] (0.9,1.62) -- ++(0.882*1.1,0.471*1.1) node[right] {$\vec N$};
  \draw[Fvec] (0.9,1.62) -- ++(-0.471*0.9,0.882*0.9) node[above] {$\vec F_{\text{тр}}$};
  \draw[vvec] (0.75,1.0) -- (-0.05,1.0) node[left] {$\vec a$};
\end{tikzpicture}
```

Образующая составляет с осью угол $\alpha$. По второму закону Ньютона $m\vec g + \vec N + \vec F_{\text{тр}} = m\vec a$. В проекциях на горизонтальную ось (к оси конуса) и на вертикаль:

$F_{\text{тр}}\sin\alpha - N\cos\alpha = m\omega^2L\sin\alpha$,

$F_{\text{тр}}\cos\alpha + N\sin\alpha = mg$.

Отсюда $N = m(g\sin\alpha - \omega^2L\sin\alpha\cos\alpha)$, $F_{\text{тр}} = m(g\cos\alpha + \omega^2L\sin^2\alpha)$.

Шайба неподвижна относительно конуса, пока $F_{\text{тр}} \le \mu N$:

$g\cos\alpha + \omega^2L\sin^2\alpha \le \mu(g\sin\alpha - \omega^2L\sin\alpha\cos\alpha)$.

$\omega^2L\sin\alpha(\sin\alpha + \mu\cos\alpha) \le g(\mu\sin\alpha - \cos\alpha)$,

$\omega_{\max} = \sqrt{\dfrac{g(\mu\sin\alpha - \cos\alpha)}{L\sin\alpha(\sin\alpha + \mu\cos\alpha)}}$.

Ответ имеет смысл при $\mu > \operatorname{ctg}\alpha$: иначе шайба соскальзывает даже с неподвижного конуса.

---
id: fipi_3ECDA4
exam: ЕГЭ
kim: 22
section: Механика
theme: МЕХАНИКА (ВЫСОКИЙ УРОВЕНЬ СЛОЖНОСТИ)
topic: 1.5.1
level: П
type: расчётная (часть 2)
answer: "0,61"
unit: "с"
has_image: true
author_task: false
tags: [МЕХАНИКА]
source: Открытый банк заданий ФИПИ, ЕГЭ (задание 3ECDA4)
---

## Условие

Небольшой брусок массой $m = 100$~г, скользящий по гладкой горизонтальной поверхности, абсолютно неупруго сталкивается с неподвижным телом массой $M = 2m$. При дальнейшем поступательном движении тела налетают на недеформированную пружину, одним концом прикреплённую к стене (см. рисунок). Через какое время $t$ после абсолютно неупругого удара бруски вернутся в точку столкновения? Скорость движения бруска до столкновения $v = 2$~м/с, жёсткость пружины $k = 30$~Н/м, а расстояние от точки столкновения до пружины $L = 10$~см.

[[рис 1]]

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1.0, every node/.style={font=\small}]
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (-0.4,-0.15) rectangle (5.2,0); \draw[thick] (-0.4,0) -- (5.2,0);
  \fill[pattern=north east lines, pattern color=brandSecondary!60] (5.2,-0.15) rectangle (5.35,1.4); \draw[thick] (5.2,0) -- (5.2,1.4);
  \draw[thick, fill=white] (0,0) rectangle (0.4,0.4); \node at (0.2,0.2) {$m$};
  \draw[vvec] (0.45,0.2) -- (1.1,0.2) node[above] {$\vec v$};
  \draw[thick, fill=white] (1.6,0) rectangle (2.4,0.8); \node at (2.0,0.4) {$M$};
  \draw[thick, decorate, decoration={coil, aspect=0.6, segment length=2.4mm, amplitude=2.5mm}] (3.9,0.4) -- (5.2,0.4);
  \node[above] at (4.55,0.7) {$k$};
  \draw[thin] (2.4,0) -- (2.4,-0.6); \draw[thin] (3.9,0.4) -- (3.9,-0.6);
  \draw[{Stealth[scale=0.6]}-{Stealth[scale=0.6]}] (2.4,-0.45) -- (3.9,-0.45) node[midway, below] {$L$};
\end{tikzpicture}
```

## Подсказка

Время контакта с пружиной — половина периода пружинного маятника.

## Решение

Сохранение импульса при ударе: $mv = (m + M)u$, $u = \dfrac{mv}{3m} = \dfrac{2}{3}$~м/с.

До пружины и обратно тела движутся равномерно: $t_1 = \dfrac{2L}{u} = \dfrac{2\cdot 0{,}1}{2/3} = 0{,}3$~с.

Пока тела касаются пружины, они совершают половину колебания пружинного маятника массой $m + M = 0{,}3$~кг:

$t_2 = \dfrac{T}{2} = \pi\sqrt{\dfrac{m + M}{k}} = 3{,}14\cdot\sqrt{\dfrac{0{,}3}{30}} \approx 0{,}31$~с.

$t = t_1 + t_2 \approx 0{,}61$~с.

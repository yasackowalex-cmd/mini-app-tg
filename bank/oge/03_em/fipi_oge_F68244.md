---
id: fipi_oge_F68244
exam: ОГЭ
kim: 14
section: Электромагнитные явления
theme: ЭЛЕКТРОМАГНИТНАЯ ИНДУКЦИЯ. ЭЛЕКТРОМАГНИТНЫЕ ВОЛНЫ
topic: 3.2.2
level: П
type: соответствие/выбор
answer: "15"
unit: ""
has_image: true
author_task: false
tags: [ЭЛЕКТРОМАГНИТНЫЕ_ЯВЛЕНИЯ, ЭМ_ВОЛНЫ]
source: Открытый банк заданий ФИПИ, ОГЭ (задание F68244)
---

## Условие

На рисунке представлена шкала электромагнитных волн.

[[рис 1]]

Используя данные шкалы, выберите из предложенного перечня \textbf{два} верных утверждения. Запишите в ответе их номера.

1) Электромагнитные волны частотой $3000$~кГц принадлежат только радиоизлучению\\
2) Наибольшую скорость распространения в вакууме имеют гамма-лучи\\
3) Электромагнитные волны частотой $10^5$~ГГц могут принадлежать как инфракрасному излучению, так и видимому свету\\
4) Рентгеновские лучи имеют бо́льшую длину волны по сравнению с ультрафиолетовыми лучами\\
5) Длины волн видимого света составляют десятые доли микрометра

## Рисунок (TikZ)

```latex
\begin{tikzpicture}[scale=1, every node/.style={font=\small}]
  \fill[brandSecondary!55] (0,0) rectangle (6.6,0.3);
  \fill[brandPrimary!20] (4.85,0) rectangle (5.0,0.3);
  \draw[thick] (0,0) rectangle (6.6,0.3);
  \node[right, font=\small] at (6.6,0.15) {Частота};
  \node[rotate=90, anchor=east, font=\scriptsize, inner sep=1pt] at (0.25,-0.05) {30 кГц};
  \node[rotate=90, anchor=east, font=\scriptsize, inner sep=1pt] at (0.67,-0.05) {300 кГц};
  \node[rotate=90, anchor=east, font=\scriptsize, inner sep=1pt] at (1.09,-0.05) {3 МГц};
  \node[rotate=90, anchor=east, font=\scriptsize, inner sep=1pt] at (1.51,-0.05) {30 МГц};
  \node[rotate=90, anchor=east, font=\scriptsize, inner sep=1pt] at (1.93,-0.05) {300 МГц};
  \node[rotate=90, anchor=east, font=\scriptsize, inner sep=1pt] at (2.35,-0.05) {3 ГГц};
  \node[rotate=90, anchor=east, font=\scriptsize, inner sep=1pt] at (2.77,-0.05) {30 ГГц};
  \node[rotate=90, anchor=east, font=\scriptsize, inner sep=1pt] at (3.19,-0.05) {300 ГГц};
  \node[rotate=90, anchor=east, font=\scriptsize, inner sep=1pt] at (3.61,-0.05) {$3\cdot10^3$ ГГц};
  \node[rotate=90, anchor=east, font=\scriptsize, inner sep=1pt] at (4.03,-0.05) {$3\cdot10^4$ ГГц};
  \node[rotate=90, anchor=east, font=\scriptsize, inner sep=1pt] at (4.45,-0.05) {$3\cdot10^5$ ГГц};
  \node[rotate=90, anchor=east, font=\scriptsize, inner sep=1pt] at (5.29,-0.05) {$3\cdot10^6$ ГГц};
  \node[rotate=90, anchor=east, font=\scriptsize, inner sep=1pt] at (6.13,-0.05) {$3\cdot10^9$ ГГц};
  \draw (0.05,-1.48) -- (0.05,-1.60) -- (4.15,-1.60) -- (4.15,-1.48); \draw (2.10,-1.60) -- (2.10,-1.75);
  \node[below, font=\scriptsize, inner sep=1pt] at (2.10,-1.75) {Радиоизлучение};
  \draw (3.41,-0.10) -- (3.41,-2.05) -- (4.85,-2.05); \draw (3.6,-2.05) -- (3.6,-2.2);
  \node[below, font=\scriptsize, inner sep=1pt, align=center] at (3.4,-2.2) {Инфракрасное\\излучение};
  \draw (5.00,-2.05) -- (5.49,-2.05) -- (5.49,-0.10); \draw (5.45,-2.05) -- (5.45,-3.2);
  \node[below, font=\scriptsize, inner sep=1pt, align=center] at (5.45,-3.2) {Ультрафиолетовое\\излучение};
  \draw (4.85,0) -- (4.85,-2.45); \draw (5.0,0) -- (5.0,-2.45);
  \node[below, font=\scriptsize, inner sep=1pt, align=center] at (4.92,-2.45) {Видимый\\свет};
  \draw (5.54,-1.48) -- (5.54,-1.60) -- (6.25,-1.60) -- (6.25,-1.48); \draw (5.89,-1.60) -- (5.89,-1.75);
  \node[below right, font=\scriptsize, inner sep=1pt, align=left] at (5.65,-1.75) {Рентгеновское\\излучение};
  \draw (6.35,0.00) -- (6.35,-0.35) -- (6.55,-0.35) -- (6.55,0.00); \draw (6.45,-0.35) -- (6.75,-0.35);
  \node[right, font=\scriptsize, inner sep=1pt, align=left] at (6.75,-0.55) {Гамма-\\излучение};
\end{tikzpicture}
```

## Подсказка

Чем больше частота волны, тем меньше длина волны: $\lambda = \dfrac{c}{\nu}$. Скорость всех электромагнитных волн в вакууме одинакова.

## Решение

1) Верно: $3000~\text{кГц} = 3~\text{МГц}$ — эта частота лежит только в области радиоизлучения.

2) Неверно: в вакууме все электромагнитные волны распространяются с одной скоростью $c = 3 \cdot 10^8~\frac{\text{м}}{\text{с}}$.

3) Неверно: видимый свет на шкале начинается примерно с $3 \cdot 10^5$~ГГц, а $10^5$~ГГц — только инфракрасное излучение.

4) Неверно: частота рентгеновских лучей больше, значит, длина волны меньше.

5) Верно: для частоты $3 \cdot 10^5~\text{ГГц} = 3 \cdot 10^{14}$~Гц длина волны $\lambda = \dfrac{c}{\nu} = \dfrac{3 \cdot 10^8}{3 \cdot 10^{14}} = 10^{-6}$~м, а у видимого света частота чуть больше — длины волн $0{,}4$–$0{,}8$~мкм.

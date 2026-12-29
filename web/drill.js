// Разминка: карточки «формула или единица» по шпаргалкам уроков.
// Задание: выбрать верную формулу или единицу из 4 вариантов либо собрать формулу из предложенных величин
// (числитель и знаменатель, среди величин есть лишние). Порядок карточек — по коробкам (как у карточек Лейтнера):
// ошибка — коробка 0, карточка вернётся в конце круга и завтра; верно — коробка выше, придёт через 1, 3, 7, 14 дней.
// Пройденная разминка засчитывается в серию дней (ach.js: window.drill.days()).
// Состояние хранится в браузере и, в Телеграме, в облаке бота (Telegram CloudStorage), поэтому сервер не нужен.
(function () {
  'use strict';

  // ---- карточки ----
  // строка: «раздел экзамены вид вопрос → ответ»; раздел m t e o q, экзамены E (ЕГЭ) / O (ОГЭ) / EO,
  // вид f — формула, u — единица. Вопрос и ответ — LaTeX ($…$), как в уроках.
  // ⟦левая ; числитель ; знаменатель ; лишние⟧ — сборка формулы (пустое поле — «-»): величины через пробел (внутри величины пробелов нет,
  //   \Delta{x}); лишние не должны давать другую верную запись (например, для λ=v/ν не давать T — иначе vT верно).
  //   Без ⟪…⟫ неверные варианты выбора строятся из сборки сами.
  // ⟪неверный ; неверный ; неверный⟫ — неверные варианты для выбора. У единиц без них берутся другие единицы.
  const SRC = String.raw`
m EO f Средняя скорость → $v_{\text{ср}}=\dfrac{S_{\text{общ}}}{t_{\text{общ}}}$ ⟦v_{\text{ср}} ; S_{\text{общ}} ; t_{\text{общ}} ; v 2⟧
m EO f Координата при равномерном движении → $x=x_0+v_xt$ ⟪$x=x_0+\dfrac{v_x}{t}$ ; $x=v_xt-x_0$ ; $x=x_0+\dfrac{v_xt^2}{2}$⟫
m EO f Ускорение → $a_x=\dfrac{v_x-v_{0x}}{t}$ ⟦a_x ; (v_x-v_{0x}) ; t ; (v_x+v_{0x}) 2⟧
m EO f Скорость при равноускоренном движении → $v_x=v_{0x}+a_xt$ ⟪$v_x=v_{0x}+\dfrac{a_xt^2}{2}$ ; $v_x=v_{0x}-\dfrac{a_x}{t}$ ; $v_x=a_xt-v_{0x}$⟫
m EO f Координата при равноускоренном движении → $x=x_0+v_{0x}t+\dfrac{a_xt^2}{2}$ ⟪$x=x_0+v_{0x}t+a_xt^2$ ; $x=x_0+v_{0x}t+\dfrac{a_xt}{2}$ ; $x=x_0+\dfrac{v_{0x}t^2}{2}+a_xt$⟫
m E f Перемещение при равноускоренном движении без времени → $s_x=\dfrac{v_x^2-v_{0x}^2}{2a_x}$ ⟪$s_x=\dfrac{v_x^2+v_{0x}^2}{2a_x}$ ; $s_x=\dfrac{v_x-v_{0x}}{2a_x}$ ; $s_x=\dfrac{v_x^2-v_{0x}^2}{a_x}$⟫
m EO f Скорость при движении по окружности через период → $v=\dfrac{2\pi R}{T}$ ⟦v ; 2\pi R ; T ; R^2 t⟧
m EO f Центростремительное ускорение → $a_{\text{ц}}=\dfrac{v^2}{R}$ ⟦a_{\text{ц}} ; v^2 ; R ; v R^2 2⟧
m E f Связь линейной и угловой скорости → $v=\omega R$ ⟦v ; \omega R ; - ; T R^2⟧
m EO f Связь частоты и периода → $\nu=\dfrac{1}{T}$ ⟦\nu ; 1 ; T ; t 2\pi⟧
m O f Плотность вещества → $\rho=\dfrac{m}{V}$ ⟦\rho ; m ; V ; g S⟧
m EO f Второй закон Ньютона → $m\vec a=\vec F_1+\vec F_2+\dots$ ⟪$\vec a=m(\vec F_1+\vec F_2+\dots)$ ; $m\vec v=\vec F_1+\vec F_2+\dots$ ; $\vec F_1+\vec F_2+\dots=0$⟫
m EO f Третий закон Ньютона → $\vec F_{12}=-\vec F_{21}$ ⟪$\vec F_{12}=\vec F_{21}$ ; $\vec F_{12}=m\vec a$ ; $\vec F_{12}+\vec F_{21}=m\vec a$⟫
m EO f Закон всемирного тяготения → $F=G\dfrac{m_1m_2}{r^2}$ ⟦F ; G m_1 m_2 ; r^2 ; r 2⟧
m O f Сила тяжести → $F_{\text{тяж}}=mg$ ⟦F_{\text{тяж}} ; m g ; - ; G 2⟧
m E f Ускорение свободного падения на высоте $h$ над планетой → $g_h=\dfrac{GM}{(R+h)^2}$ ⟦g_h ; G M ; (R+h)^2 ; (R+h) R^2⟧
m E f Скорость спутника на круговой орбите радиуса $r$ → $v=\sqrt{\dfrac{GM}{r}}$ ⟪$v=\sqrt{\dfrac{Gr}{M}}$ ; $v=\dfrac{GM}{r}$ ; $v=\sqrt{\dfrac{GM}{r^2}}$⟫
m EO f Закон Гука → $F_{\text{упр}}=k|\Delta x|$ ⟦F_{\text{упр}} ; k |\Delta{x}| ; - ; m 2⟧
m EO f Сила трения скольжения → $F_{\text{тр}}=\mu N$ ⟦F_{\text{тр}} ; \mu N ; - ; v S⟧
m E f Жёсткость двух пружин, соединённых последовательно → $\dfrac{1}{k}=\dfrac{1}{k_1}+\dfrac{1}{k_2}$ ⟪$k=k_1+k_2$ ; $\dfrac{1}{k}=k_1+k_2$ ; $k=\dfrac{1}{k_1}+\dfrac{1}{k_2}$⟫
m E f Жёсткость двух пружин, соединённых параллельно → $k=k_1+k_2$ ⟪$\dfrac{1}{k}=\dfrac{1}{k_1}+\dfrac{1}{k_2}$ ; $k=k_1k_2$ ; $k=\dfrac{k_1+k_2}{2}$⟫
m EO f Импульс тела → $\vec p=m\vec v$ ⟦p ; m v ; - ; a 2⟧
m E f Изменение импульса тела → $\Delta\vec p=\vec F\Delta t$ ⟦\Delta{p} ; F \Delta{t} ; - ; m \Delta{x}⟧
m EO f Закон сохранения импульса для двух тел → $m_1\vec v_1+m_2\vec v_2=m_1\vec v_1^{\,\prime}+m_2\vec v_2^{\,\prime}$ ⟪$m_1\vec v_1-m_2\vec v_2=m_1\vec v_1^{\,\prime}-m_2\vec v_2^{\,\prime}$ ; $\dfrac{m_1v_1^2}{2}+\dfrac{m_2v_2^2}{2}=m_1\vec v_1^{\,\prime}+m_2\vec v_2^{\,\prime}$ ; $m_1\vec v_1+m_2\vec v_2=0$⟫
m EO f Механическая работа силы → $A=Fs\cos\alpha$ ⟦A ; F s \cos\alpha ; - ; \sin\alpha t⟧
m EO f Мощность → $P=\dfrac{A}{t}$ ⟦P ; A ; t ; t^2 m⟧
m EO f Мощность через силу и скорость → $P=Fv$ ⟦P ; F v ; - ; t a⟧
m EO f Коэффициент полезного действия → $\eta=\dfrac{A_{\text{пол}}}{A_{\text{затр}}}\cdot100\%$ ⟦\eta ; A_{\text{пол}} 100\% ; A_{\text{затр}} ; Q t⟧
m EO f Кинетическая энергия → $E_{\text{к}}=\dfrac{mv^2}{2}$ ⟦E_{\text{к}} ; m v^2 ; 2 ; v m^2⟧
m E f Кинетическая энергия через импульс → $E_{\text{к}}=\dfrac{p^2}{2m}$ ⟦E_{\text{к}} ; p^2 ; 2 m ; m^2 4⟧
m EO f Потенциальная энергия тела, поднятого на высоту $h$ → $E_{\text{п}}=mgh$ ⟦E_{\text{п}} ; m g h ; - ; 2 h^2⟧
m EO f Потенциальная энергия деформированной пружины → $E_{\text{п}}=\dfrac{kx^2}{2}$ ⟦E_{\text{п}} ; k x^2 ; 2 ; x k^2⟧
m E f Изменение механической энергии → $E_2-E_1=A_{\text{непот}}$ ⟪$E_2+E_1=A_{\text{непот}}$ ; $E_2-E_1=A_{\text{тяж}}$ ; $E_2-E_1=-A_{\text{непот}}$⟫
m EO f Момент силы → $M=Fd$ ⟦M ; F d ; - ; d^2 m⟧
m E f Правило моментов → $M_{\text{по час.}}=M_{\text{против час.}}$ ⟪$M_{\text{по час.}}=-M_{\text{против час.}}$ ; $M_{\text{по час.}}\cdot M_{\text{против час.}}=1$ ; $M_{\text{по час.}}+M_{\text{против час.}}=mg$⟫
m O f Условие равновесия рычага → $F_1l_1=F_2l_2$ ⟪$F_1l_2=F_2l_1$ ; $\dfrac{F_1}{l_1}=\dfrac{F_2}{l_2}$ ; $F_1+l_1=F_2+l_2$⟫
m EO f Давление → $p=\dfrac{F}{S}$ ⟦p ; F ; S ; m V⟧
m EO f Давление столба жидкости → $p=\rho gh$ ⟦p ; \rho g h ; - ; m V⟧
m EO f Сила Архимеда → $F_A=\rho_{\text{ж}}gV_{\text{погр}}$ ⟦F_A ; \rho_{\text{ж}} g V_{\text{погр}} ; - ; \rho_{\text{т}} m h⟧
m O f Гидравлический пресс → $\dfrac{F_2}{F_1}=\dfrac{S_2}{S_1}$ ⟪$\dfrac{F_2}{F_1}=\dfrac{S_1}{S_2}$ ; $F_1S_1=F_2S_2$ ; $\dfrac{F_2}{F_1}=\dfrac{h_2}{h_1}$⟫
m EO f Период колебаний через время и число колебаний → $T=\dfrac{t}{N}$ ⟦T ; t ; N ; \nu 2\pi⟧
m EO f Период математического маятника → $T=2\pi\sqrt{\dfrac{l}{g}}$ ⟪$T=2\pi\sqrt{\dfrac{g}{l}}$ ; $T=2\pi\sqrt{\dfrac{m}{k}}$ ; $T=\dfrac{1}{2\pi}\sqrt{\dfrac{l}{g}}$⟫
m EO f Период пружинного маятника → $T=2\pi\sqrt{\dfrac{m}{k}}$ ⟪$T=2\pi\sqrt{\dfrac{k}{m}}$ ; $T=2\pi\sqrt{\dfrac{l}{g}}$ ; $T=2\pi\dfrac{m}{k}$⟫
m EO f Длина волны → $\lambda=vT=\dfrac{v}{\nu}$ ⟦\lambda ; v ; \nu ; 2\pi t⟧
m E f Энергия пружинного маятника через амплитуду → $E=\dfrac{kA^2}{2}=\dfrac{mv_{\max}^2}{2}$ ⟦E ; k A^2 ; 2 ; A m⟧
m EO u Сила → Н (ньютон) $=\text{кг}\cdot\text{м/с}^2$
m EO u Ускорение → $\text{м/с}^2$
m E u Угловая скорость $\omega$ → рад/с
m EO u Частота → Гц (герц) $=\text{с}^{-1}$
m EO u Плотность → $\text{кг/м}^3$
m EO u Импульс → $\text{кг}\cdot\text{м/с}$
m EO u Работа и энергия → Дж (джоуль) $=\text{Н}\cdot\text{м}$
m EO u Мощность → Вт (ватт) $=\text{Дж/с}$
m EO u Давление → Па (паскаль) $=\text{Н/м}^2$
m EO u Жёсткость пружины $k$ → Н/м
m EO u Момент силы → $\text{Н}\cdot\text{м}$
m EO u Коэффициент трения $\mu$ → безразмерный
m E u Гравитационная постоянная $G$ → $\text{Н}\cdot\text{м}^2\text{/кг}^2$
m EO u Скорость: 72 км/ч в м/с → 20 м/с ⟪72 м/с ; 7,2 м/с ; 260 м/с⟫
t E f Количество вещества → $\nu=\dfrac{m}{M}=\dfrac{N}{N_A}$ ⟦\nu ; m ; M ; N_A V⟧
t E f Основное уравнение МКТ → $p=\dfrac{1}{3}m_0n\overline{v^2}$ ⟦p ; m_0 n \overline{v^2} ; 3 ; 2 \overline{v}⟧
t E f Средняя кинетическая энергия поступательного движения молекулы → $\overline{E}=\dfrac{3}{2}kT$ ⟦\overline{E} ; 3 k T ; 2 ; R \nu⟧
t E f Давление газа через концентрацию и температуру → $p=nkT$ ⟦p ; n k T ; - ; V R⟧
t E f Уравнение Менделеева — Клапейрона → $pV=\nu RT$ ⟦p ; \nu R T ; V ; m k⟧
t EO f Связь температуры в кельвинах и градусах Цельсия → $T=t+273$ ⟪$T=t-273$ ; $t=T+273$ ; $T=273t$⟫
t E f Изотермический процесс (закон Бойля — Мариотта) → $pV=\text{const}$ ⟪$\dfrac{V}{T}=\text{const}$ ; $\dfrac{p}{T}=\text{const}$ ; $\dfrac{p}{V}=\text{const}$⟫
t E f Изобарный процесс (закон Гей-Люссака) → $\dfrac{V}{T}=\text{const}$ ⟪$pV=\text{const}$ ; $\dfrac{p}{T}=\text{const}$ ; $VT=\text{const}$⟫
t E f Изохорный процесс (закон Шарля) → $\dfrac{p}{T}=\text{const}$ ⟪$pV=\text{const}$ ; $\dfrac{V}{T}=\text{const}$ ; $pT=\text{const}$⟫
t E f Относительная влажность через давление пара → $\varphi=\dfrac{p}{p_{\text{н}}}\cdot100\%$ ⟦\varphi ; p 100\% ; p_{\text{н}} ; \rho T⟧
t O f Относительная влажность через плотность пара → $\varphi=\dfrac{\rho}{\rho_{\text{н}}}\cdot100\%$ ⟦\varphi ; \rho 100\% ; \rho_{\text{н}} ; p V⟧
t E f Внутренняя энергия одноатомного идеального газа → $U=\dfrac{3}{2}\nu RT$ ⟦U ; 3 \nu R T ; 2 ; V m⟧
t E f Работа газа в изобарном процессе → $A=p\Delta V$ ⟦A ; p \Delta{V} ; - ; T \nu⟧
t E f Первый закон термодинамики → $Q=\Delta U+A$ ⟪$Q=\Delta U-A$ ; $A=\Delta U+Q$ ; $\Delta U=Q+A$⟫
t EO f Количество теплоты при нагревании → $Q=cm(t_2-t_1)$ ⟦Q ; c m (t_2-t_1) ; - ; \lambda (t_2+t_1)⟧
t EO f Количество теплоты при плавлении → $Q=\lambda m$ ⟦Q ; \lambda m ; - ; c L t⟧
t EO f Количество теплоты при парообразовании → $Q=Lm$ ⟦Q ; L m ; - ; \lambda q⟧
t EO f Количество теплоты при сгорании топлива → $Q=qm$ ⟦Q ; q m ; - ; c L⟧
t EO f Уравнение теплового баланса → $Q_1+Q_2+\ldots+Q_N=0$ ⟪$Q_1+Q_2+\ldots+Q_N=\text{const}$ ; $Q_1=Q_2=\ldots=Q_N$ ; $Q_1-Q_2-\ldots-Q_N=0$⟫
t EO f Работа тепловой машины за цикл → $A=Q_{\text{н}}-|Q_{\text{х}}|$ ⟪$A=Q_{\text{н}}+|Q_{\text{х}}|$ ; $A=\dfrac{Q_{\text{н}}}{|Q_{\text{х}}|}$ ; $A=|Q_{\text{х}}|-Q_{\text{н}}$⟫
t EO f КПД тепловой машины → $\eta=\dfrac{A}{Q_{\text{н}}}\cdot100\%$ ⟦\eta ; A 100\% ; Q_{\text{н}} ; Q_{\text{х}} T⟧
t E f Максимальный КПД (цикл Карно) → $\eta_{\max}=\dfrac{T_{\text{н}}-T_{\text{х}}}{T_{\text{н}}}$ ⟦\eta_{\max} ; (T_{\text{н}}-T_{\text{х}}) ; T_{\text{н}} ; T_{\text{х}} (T_{\text{н}}+T_{\text{х}})⟧
t E u Количество вещества → моль
t E u Молярная масса → кг/моль
t E u Концентрация молекул → $\text{м}^{-3}$
t E u Универсальная газовая постоянная $R$ → $\text{Дж/(моль}\cdot\text{К)}$
t E u Постоянная Больцмана $k$ → Дж/К
t E u Постоянная Авогадро $N_A$ → $\text{моль}^{-1}$
t EO u Количество теплоты → Дж
t E u Удельная теплоёмкость → $\text{Дж/(кг}\cdot\text{К)}$
t O u Удельная теплоёмкость → $\text{Дж/(кг}\cdot{}^\circ\text{С)}$
t EO u Удельная теплота плавления → Дж/кг
t EO u Удельная теплота сгорания топлива → Дж/кг
t E u Абсолютная температура → К (кельвин)
e EO f Закон Кулона → $F=k\dfrac{|q_1|\cdot|q_2|}{r^2}$ ⟦F ; k |q_1| |q_2| ; r^2 ; r 2⟧
e O f Заряд после соприкосновения двух одинаковых шариков → $q=\dfrac{q_1+q_2}{2}$ ⟦q ; (q_1+q_2) ; 2 ; (q_1-q_2) 4⟧
e E f Напряжённость электрического поля → $\vec E=\dfrac{\vec F}{q}$ ⟦E ; F ; q ; r^2 k⟧
e E f Напряжённость поля точечного заряда → $E=k\dfrac{|q|}{r^2}$ ⟦E ; k |q| ; r^2 ; r 2⟧
e E f Потенциал поля точечного заряда → $\varphi=k\dfrac{q}{r}$ ⟦\varphi ; k q ; r ; r^2 2⟧
e E f Напряжение в однородном поле → $U=Ed$ ⟦U ; E d ; - ; q d^2⟧
e E f Работа поля при перемещении заряда → $A=qU=q(\varphi_1-\varphi_2)$ ⟦A ; q U ; - ; E t⟧
e E f Электроёмкость конденсатора → $C=\dfrac{q}{U}$ ⟦C ; q ; U ; U^2 2⟧
e E f Ёмкость плоского конденсатора → $C=\dfrac{\varepsilon\varepsilon_0S}{d}$ ⟦C ; \varepsilon \varepsilon_0 S ; d ; d^2 4\pi⟧
e E f Энергия конденсатора → $W=\dfrac{CU^2}{2}=\dfrac{qU}{2}=\dfrac{q^2}{2C}$ ⟦W ; C U^2 ; 2 ; U C^2⟧
e EO f Сила тока → $I=\dfrac{q}{t}$ ⟦I ; q ; t ; q^2 2⟧
e O f Напряжение через работу тока → $U=\dfrac{A}{q}$ ⟦U ; A ; q ; A^2 2⟧
e EO f Закон Ома для участка цепи → $I=\dfrac{U}{R}$ ⟦I ; U ; R ; \rho S⟧
e EO f Сопротивление проводника → $R=\dfrac{\rho l}{S}$ ⟦R ; \rho l ; S ; l^2 d⟧
e EO f Общее сопротивление при последовательном соединении → $R=R_1+R_2$ ⟪$\dfrac{1}{R}=\dfrac{1}{R_1}+\dfrac{1}{R_2}$ ; $R=\dfrac{R_1R_2}{R_1+R_2}$ ; $R=R_1R_2$⟫
e EO f Общее сопротивление при параллельном соединении → $\dfrac{1}{R}=\dfrac{1}{R_1}+\dfrac{1}{R_2}$ ⟪$R=R_1+R_2$ ; $\dfrac{1}{R}=R_1+R_2$ ; $R=\dfrac{R_1+R_2}{R_1R_2}$⟫
e EO f Ток и напряжение при последовательном соединении → $I=I_1=I_2,\quad U=U_1+U_2$ ⟪$U=U_1=U_2,\quad I=I_1+I_2$ ; $I=I_1+I_2,\quad U=U_1+U_2$ ; $I=I_1=I_2,\quad U=U_1=U_2$⟫
e EO f Ток и напряжение при параллельном соединении → $U=U_1=U_2,\quad I=I_1+I_2$ ⟪$I=I_1=I_2,\quad U=U_1+U_2$ ; $I=I_1+I_2,\quad U=U_1+U_2$ ; $I=I_1=I_2,\quad U=U_1=U_2$⟫
e E f ЭДС источника → $\mathcal{E}=\dfrac{A_{\text{ст}}}{q}$ ⟦\mathcal{E} ; A_{\text{ст}} ; q ; I t⟧
e E f Закон Ома для полной цепи → $I=\dfrac{\mathcal{E}}{R+r}$ ⟦I ; \mathcal{E} ; (R+r) ; (R-r) r⟧
e EO f Работа электрического тока → $A=UIt$ ⟦A ; U I t ; - ; 2 \nu⟧
e EO f Мощность тока (три формулы) → $P=UI=I^2R=\dfrac{U^2}{R}$ ⟪$P=UI=IR^2=\dfrac{U^2}{R}$ ; $P=\dfrac{U}{I}=I^2R=\dfrac{U^2}{R}$ ; $P=UI=I^2R=\dfrac{R^2}{U}$⟫
e EO f Закон Джоуля — Ленца → $Q=I^2Rt$ ⟦Q ; I^2 R t ; - ; R^2 2⟧
e E f Сила Ампера → $F_A=IBl\sin\alpha$ ⟦F_A ; I B l \sin\alpha ; - ; \cos\alpha q⟧
e E f Сила Лоренца → $F_{\text{Л}}=|q|vB\sin\alpha$ ⟦F_{\text{Л}} ; |q| v B \sin\alpha ; - ; \cos\alpha I⟧
e E f Радиус окружности заряженной частицы в магнитном поле → $R=\dfrac{mv}{|q|B}$ ⟦R ; m v ; |q| B ; I 2⟧
e E f Магнитный поток → $\Phi=BS\cos\alpha$ ⟦\Phi ; B S \cos\alpha ; - ; \sin\alpha I⟧
e E f Закон электромагнитной индукции → $\mathcal{E}_i=-\dfrac{\Delta\Phi}{\Delta t}$ ⟪$\mathcal{E}_i=-\Phi\Delta t$ ; $\mathcal{E}_i=-\dfrac{\Delta t}{\Delta\Phi}$ ; $\mathcal{E}_i=-L\dfrac{\Delta\Phi}{\Delta t}$⟫
e E f ЭДС индукции в движущемся проводнике → $\mathcal{E}_i=Blv\sin\alpha$ ⟦\mathcal{E}_i ; B l v \sin\alpha ; - ; \cos\alpha I⟧
e E f Индуктивность → $L=\dfrac{\Phi}{I}$ ⟦L ; \Phi ; I ; B U⟧
e E f ЭДС самоиндукции → $\mathcal{E}_{si}=-L\dfrac{\Delta I}{\Delta t}$ ⟪$\mathcal{E}_{si}=-\dfrac{\Delta\Phi}{\Delta t}\cdot I$ ; $\mathcal{E}_{si}=-\dfrac{L}{I}$ ; $\mathcal{E}_{si}=-LI\Delta t$⟫
e E f Энергия магнитного поля катушки → $W=\dfrac{LI^2}{2}$ ⟦W ; L I^2 ; 2 ; I L^2⟧
e E f Период колебаний в контуре (формула Томсона) → $T=2\pi\sqrt{LC}$ ⟪$T=2\pi\sqrt{\dfrac{L}{C}}$ ; $T=\dfrac{2\pi}{\sqrt{LC}}$ ; $T=2\pi LC$⟫
e E f Закон сохранения энергии в колебательном контуре → $\dfrac{q_{\max}^2}{2C}=\dfrac{LI_{\max}^2}{2}$ ⟪$\dfrac{Cq_{\max}^2}{2}=\dfrac{LI_{\max}^2}{2}$ ; $\dfrac{q_{\max}^2}{2C}=\dfrac{L^2I_{\max}}{2}$ ; $q_{\max}C=LI_{\max}$⟫
e EO f Длина электромагнитной волны → $\lambda=\dfrac{c}{\nu}=cT$ ⟦\lambda ; c ; \nu ; 2\pi n⟧
e EO u Электрический заряд → Кл (кулон) $=\text{А}\cdot\text{с}$
e E u Напряжённость электрического поля → Н/Кл $=$ В/м
e EO u Напряжение и потенциал → В (вольт) $=\text{Дж/Кл}$
e E u Электроёмкость → Ф (фарад) $=\text{Кл/В}$
e EO u Сила тока → А (ампер)
e EO u Сопротивление → Ом $=\text{В/А}$
e E u Удельное сопротивление → $\text{Ом}\cdot\text{м}$
e O u Удельное сопротивление (как в справочных данных ОГЭ) → $\text{Ом}\cdot\text{мм}^2\text{/м}$
e E u ЭДС → В (вольт)
e E u Индукция магнитного поля → Тл (тесла)
e E u Магнитный поток → Вб (вебер) $=\text{Тл}\cdot\text{м}^2$
e E u Индуктивность → Гн (генри) $=\text{Вб/А}$
e EO u Работа тока: 1 кВт·ч в джоулях → $3{,}6\cdot10^{6}$ Дж ⟪1000 Дж ; $3{,}6\cdot10^{3}$ Дж ; $3{,}6\cdot10^{5}$ Дж⟫
o EO f Закон отражения → угол падения равен углу отражения: $\alpha=\beta$ ⟪угол падения равен углу преломления ; угол отражения вдвое больше угла падения ; угол падения и угол отражения в сумме 90°⟫
o E f Закон преломления → $n_1\sin\alpha_1=n_2\sin\alpha_2$ ⟪$n_1\sin\alpha_2=n_2\sin\alpha_1$ ; $n_1\cos\alpha_1=n_2\cos\alpha_2$ ; $\dfrac{\sin\alpha_1}{n_1}=\dfrac{\sin\alpha_2}{n_2}$⟫
o E f Абсолютный показатель преломления → $n=\dfrac{c}{v}$ ⟦n ; c ; v ; \sin\alpha \lambda⟧
o E f Предельный угол полного отражения на границе с воздухом → $\sin\alpha_{\text{пр}}=\dfrac{1}{n}$ ⟦\sin\alpha_{\text{пр}} ; 1 ; n ; c 2⟧
o EO f Оптическая сила линзы → $D=\dfrac{1}{F}$ ⟦D ; 1 ; F ; 2 d⟧
o E f Формула тонкой собирающей линзы → $\dfrac{1}{F}=\dfrac{1}{d}+\dfrac{1}{f}$ ⟪$F=d+f$ ; $\dfrac{1}{F}=\dfrac{1}{d}-\dfrac{1}{f}$ ; $\dfrac{1}{F}=\dfrac{1}{d\,f}$⟫
o E f Увеличение линзы → $\Gamma=\dfrac{H}{h}=\dfrac{|f|}{d}$ ⟦\Gamma ; H ; h ; F d⟧
o E f Дифракционная решётка → $d\sin\varphi=k\lambda$ ⟪$d\cos\varphi=k\lambda$ ; $\dfrac{d}{\sin\varphi}=k\lambda$ ; $d\sin\varphi=\dfrac{\lambda}{k}$⟫
o EO f Оптическая сила двух линз, сложенных вплотную → $D=D_1+D_2$ ⟪$\dfrac{1}{D}=\dfrac{1}{D_1}+\dfrac{1}{D_2}$ ; $D=D_1D_2$ ; $D=D_1-D_2$⟫
o EO u Оптическая сила → дптр (диоптрия) $=\text{м}^{-1}$
o E u Показатель преломления → безразмерный
q E f Энергия фотона → $E=h\nu=\dfrac{hc}{\lambda}$ ⟦E ; h \nu ; - ; \lambda 2⟧
q E f Импульс фотона → $p=\dfrac{h}{\lambda}$ ⟦p ; h ; \lambda ; m 2⟧
q E f Уравнение Эйнштейна для фотоэффекта → $h\nu=A_{\text{вых}}+\dfrac{mv_{\max}^2}{2}$ ⟪$h\nu=A_{\text{вых}}-\dfrac{mv_{\max}^2}{2}$ ; $A_{\text{вых}}=h\nu+\dfrac{mv_{\max}^2}{2}$ ; $h\nu=A_{\text{вых}}\cdot\dfrac{mv_{\max}^2}{2}$⟫
q E f Красная граница фотоэффекта → $h\nu_{\text{кр}}=A_{\text{вых}}$ ⟪$h\nu_{\text{кр}}=\dfrac{mv^2}{2}$ ; $\nu_{\text{кр}}=hA_{\text{вых}}$ ; $h\nu_{\text{кр}}=2A_{\text{вых}}$⟫
q E f Запирающее напряжение → $eU_{\text{з}}=\dfrac{mv_{\max}^2}{2}$ ⟪$U_{\text{з}}=\dfrac{mv_{\max}^2}{2}$ ; $eU_{\text{з}}=mv_{\max}^2$ ; $eU_{\text{з}}=h\nu$⟫
q E f Излучение фотона атомом при переходе с уровня $E_m$ на $E_n$ → $h\nu=E_m-E_n$ ⟪$h\nu=E_m+E_n$ ; $\nu=E_m-E_n$ ; $h\nu=\dfrac{E_m}{E_n}$⟫
q EO f Закон радиоактивного распада → $N=N_0\cdot2^{-t/T}$ ⟪$N=N_0\cdot2^{-T/t}$ ; $N=N_0\cdot2^{t/T}$ ; $N=\dfrac{N_0t}{2T}$⟫
q EO f Массовое число ядра → $A=Z+N$ ⟪$A=Z-N$ ; $Z=A+N$ ; $A=2Z$⟫
q EO f Альфа-распад ядра $^A_ZX$ → $^A_ZX\to{}^{A-4}_{Z-2}Y+{}^4_2\text{He}$ ⟪$^A_ZX\to{}^{A-4}_{Z+2}Y+{}^4_2\text{He}$ ; $^A_ZX\to{}^{A-2}_{Z-4}Y+{}^4_2\text{He}$ ; $^A_ZX\to{}^{A}_{Z-2}Y+{}^4_2\text{He}$⟫
q EO f Бета-распад ядра $^A_ZX$ → $^A_ZX\to{}^{A}_{Z+1}Y+{}^{\;\,0}_{-1}e$ ⟪$^A_ZX\to{}^{A}_{Z-1}Y+{}^{\;\,0}_{-1}e$ ; $^A_ZX\to{}^{A-1}_{Z+1}Y+{}^{\;\,0}_{-1}e$ ; $^A_ZX\to{}^{A+1}_{Z}Y+{}^{\;\,0}_{-1}e$⟫
q E u Постоянная Планка $h$ → $\text{Дж}\cdot\text{с}$
q E u Электронвольт в джоулях → $1~\text{эВ}=1{,}6\cdot10^{-19}$ Дж ⟪$1~\text{эВ}=1{,}6\cdot10^{19}$ Дж ; $1~\text{эВ}=9{,}1\cdot10^{-31}$ Дж ; $1~\text{эВ}=1{,}6\cdot10^{-27}$ Дж⟫
q EO u Период полураспада → с (секунда), на практике и сутки, годы
`;

  const SECT = {
    'ЕГЭ': { m: 'Механика', t: 'МКТ и термодинамика', e: 'Электродинамика', o: 'Оптика', q: 'Квантовая физика' },
    'ОГЭ': { m: 'Механика', t: 'Тепловые явления', e: 'Электромагнитные явления', o: 'Оптика', q: 'Ядерная физика' },
  };
  // id карточки — короткий хеш вопроса (вопрос не меняем, иначе карточка начнётся заново)
  const hash = s => { let h = 5381; for (const c of s) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
  const CARDS = SRC.trim().split('\n').map(line => {
    const m = line.match(/^([mteoq]) (E|O|EO) ([fu]) (.+?) → (.+?)(?: ⟦(.+?)⟧)?(?: ⟪(.+?)⟫)?$/);
    if (!m) { console.warn('drill: строка не разобрана', line); return null; }
    const c = { sec: m[1], ex: m[2], kind: m[3], q: m[4], a: m[5], id: hash(m[3] + m[4]) };
    if (m[6]) {
      const [lhs, num, den, extra] = m[6].split(' ; ').map(x => (x || '').trim());
      const t = x => (x || '').split(' ').filter(y => y && y !== '-');
      c.build = { lhs, num: t(num), den: t(den), extra: t(extra) };
    }
    if (m[7]) c.wrong = m[7].split(' ; ').map(x => x.trim());
    return c;
  }).filter(Boolean);
  const cardsFor = exam => CARDS.filter(c => c.ex.includes(exam === 'ОГЭ' ? 'O' : 'E'));

  // ---- хранение ----
  // день по местному времени — как в ach.js (дни с 1 января 1970)
  const dayNow = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
  const STEP = [0, 1, 3, 7, 14];          // через сколько дней карточка из коробки b снова придёт
  const ROUND = 10;                       // карточек в одной разминке
  const uid = () => (window.tgUser && window.tgUser.id) || '';
  const exKey = exam => exam === 'ОГЭ' ? 'drillO' : 'drillE';
  // состояние: days — дни с пройденной разминкой; boxes[экзамен][id] = [коробка, день последнего ответа]
  let st = { days: [], boxes: { drillE: {}, drillO: {} } }, stUid = null;
  const enc = b => Object.entries(b).map(([id, [x, d]]) => `${id}:${x}:${d}`).join(',');
  const dec = s => { const o = {}; String(s || '').split(',').forEach(p => { const [id, x, d] = p.split(':'); if (id && d) o[id] = [+x, +d]; }); return o; };
  const cloud = () => { const W = window.Telegram && window.Telegram.WebApp; return W && W.CloudStorage && W.isVersionAtLeast && W.isVersionAtLeast('6.9') ? W.CloudStorage : null; };
  function merge(o) {
    if (!o) return;
    st.days = [...new Set(st.days.concat(String(o.drillDays || '').split(',').filter(Boolean).map(Number)))].sort((a, b) => a - b).slice(-200);
    ['drillE', 'drillO'].forEach(k => {
      const b = dec(o[k]), cur = st.boxes[k];
      for (const id in b) if (!cur[id] || b[id][1] > cur[id][1]) cur[id] = b[id];
    });
  }
  const pack = () => ({ drillDays: st.days.join(','), drillE: enc(st.boxes.drillE), drillO: enc(st.boxes.drillO) });
  function load() {
    if (stUid === uid()) return;
    stUid = uid();
    st = { days: [], boxes: { drillE: {}, drillO: {} } };
    try { merge(JSON.parse(localStorage.getItem('drill:' + stUid))); } catch (e) { /* без хранилища начнём заново */ }
    const C = cloud();
    if (C) C.getItems(['drillDays', 'drillE', 'drillO'], (err, v) => {
      if (err || !v) return;
      const had = st.days.length;
      merge(v);
      if (st.days.length !== had) changed();
    });
  }
  function save() {
    const o = pack();
    try { localStorage.setItem('drill:' + stUid, JSON.stringify(o)); } catch (e) { /* не сохранится — не страшно */ }
    const C = cloud();
    if (C) for (const k in o) if (o[k].length <= 4096) C.setItem(k, o[k], () => {});
  }
  // серия и «План на сегодня» перерисовываются по этому событию
  const changed = () => document.dispatchEvent(new CustomEvent('drill-done'));

  // ---- круг карточек ----
  // Формула со сборкой (⟦…⟧) в круге идёт через раз то выбором, то сборкой; остальное — выбором из 4 вариантов.
  function pickRound(exam, sec, kind) {
    const b = st.boxes[exKey(exam)], today = dayNow();
    const pool = cardsFor(exam).filter(c => (!sec || c.sec === sec) && (!kind || c.kind === kind));
    const rnd = new Map(pool.map(c => [c.id, Math.random()]));
    const box = c => (b[c.id] ? b[c.id][0] : -1);   // новая карточка — перед коробкой 0
    const due = c => !b[c.id] || today - b[c.id][1] >= STEP[b[c.id][0]];
    const ord = (x, y) => box(x) - box(y) || rnd.get(x.id) - rnd.get(y.id);
    const a = pool.filter(due).sort(ord), rest = pool.filter(c => !due(c)).sort(ord);
    let nb = Math.random() < 0.5 ? 0 : 1;
    return shuffle(a.concat(rest).slice(0, ROUND)).map(c => task(c, exam, c.build && nb++ % 2 === 0 ? 'build' : 'choice'));
  }
  const shuffle = arr => { const r = arr.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

  // формула из сборки: «левая = числитель / знаменатель»; между числом и следующим множителем — точка
  const prod = toks => toks.reduce((s, t, i) => s + (i && (/^[\d|(]/.test(t) || /\d$/.test(toks[i - 1]) && /^\d/.test(t)) ? '\\cdot ' : i ? ' ' : '') + t, '');
  const fTex = (lhs, num0, den, num = num0.length > 1 ? num0.filter(t => t !== '1') : num0) => `$${lhs}=${den.length ? `\\dfrac{${num.length ? prod(num) : '1'}}{${prod(den)}}` : num.length ? prod(num) : '1'}$`;
  const keyOf = (num, den) => num.slice().sort().join(' ') + '/' + den.slice().sort().join(' ');
  // неверные варианты из сборки: переставить множитель через черту, заменить лишним, убрать или добавить квадрат
  function mutants(B) {
    const out = new Map(), ok = keyOf(B.num, B.den);
    const add = (n, d) => { const k = keyOf(n, d); if (k !== ok && n.length && !out.has(k)) out.set(k, fTex(B.lhs, n, d)); };
    B.num.forEach((t, i) => add(B.num.filter((_, j) => j !== i), B.den.concat(t)));
    B.den.forEach((t, i) => add(B.num.concat(t), B.den.filter((_, j) => j !== i)));
    B.extra.forEach(x => {
      B.num.forEach((t, i) => add(B.num.map((y, j) => j === i ? x : y), B.den));
      B.den.forEach((t, i) => add(B.num, B.den.map((y, j) => j === i ? x : y)));
    });
    const sq = t => /\^2$/.test(t) ? t.slice(0, -2) : /^[A-Za-z]$|^\\[a-z]+$/.test(t) ? t + '^2' : null;
    B.num.forEach((t, i) => { const s = sq(t); if (s) add(B.num.map((y, j) => j === i ? s : y), B.den); });
    B.den.forEach((t, i) => { const s = sq(t); if (s) add(B.num, B.den.map((y, j) => j === i ? s : y)); });
    return [...out.values()];
  }
  function task(c, exam, mode) {
    if (mode === 'build') {
      const B = c.build;
      return { c, mode, chips: shuffle(B.num.concat(B.den, B.extra).map((t, i) => ({ t, i }))), num: [], den: [], zone: 'num' };
    }
    let right, wrong;
    if (c.build && !c.wrong) { right = fTex(c.build.lhs, c.build.num, c.build.den); wrong = shuffle(mutants(c.build)); }
    else if (c.wrong) { right = c.a; wrong = shuffle(c.wrong); }
    else {
      // единица: неверные — другие единицы того же экзамена, сначала из того же раздела
      right = c.a;
      const others = cardsFor(exam).filter(x => x.kind === 'u' && x.id !== c.id && !x.wrong && x.a !== c.a);
      wrong = shuffle(others.filter(x => x.sec === c.sec)).concat(shuffle(others.filter(x => x.sec !== c.sec))).map(x => x.a);
    }
    const opts = [right];
    wrong.forEach(w => { if (opts.length < 4 && !opts.includes(w)) opts.push(w); });
    return { c, mode: 'choice', opts: shuffle(opts), right };
  }

  // ---- окно ----
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tex = s => (window.texToHtml ? window.texToHtml(s) : esc(s)).replace(/^<p>|<\/p>$/g, '');
  let modal = null, exam = 'ЕГЭ', sec = '', kind = '', run = null;

  function startHtml() {
    const all = cardsFor(exam), b = st.boxes[exKey(exam)], today = dayNow();
    const secs = Object.entries(SECT[exam]).filter(([k]) => all.some(c => c.sec === k));
    const chip = (attr, v, label, on) => `<button type="button" class="dr-chip" ${attr}="${v}" aria-pressed="${on}">${label}</button>`;
    const learned = all.filter(c => b[c.id] && b[c.id][0] >= 3).length;
    const done = st.days.includes(today);
    return `<div class="dr-start">
      <div class="dr-chips">${chip('data-dr-sec', '', 'Все разделы', !sec)}${secs.map(([k, n]) => chip('data-dr-sec', k, n, sec === k)).join('')}</div>
      <div class="dr-chips">${chip('data-dr-kind', '', 'Формулы и единицы', !kind)}${chip('data-dr-kind', 'f', 'Формулы', kind === 'f')}${chip('data-dr-kind', 'u', 'Единицы', kind === 'u')}</div>
      <button type="button" class="btn solid dr-go" data-dr-go>Начать: ${ROUND} заданий</button>
      <p class="dr-meta muted">Выучено ${learned} из ${all.length}${done ? ' · сегодня ✓' : ''}</p>
    </div>`;
  }
  function cardHtml() {
    const T = run.queue[run.i], c = T.c, done = T.ok !== undefined;
    const head = `<div class="dr-prog"><span>${run.i + 1} / ${run.queue.length}</span><div class="bar"><span style="width:${100 * run.i / run.queue.length}%"></span></div></div>
      <span class="dr-k">${c.kind === 'u' ? 'Единица' : T.mode === 'build' ? 'Соберите формулу' : 'Выберите формулу'} · ${esc(SECT[exam][c.sec])}</span>
      <div class="dr-q">${tex(c.q)}</div>`;
    const next = done ? `<div class="dr-res ${T.ok ? 'ok' : 'no'}">${T.ok ? '✓ Верно' : '✗ Неверно'}${T.mode === 'build' || !T.ok ? `<div class="dr-a">${tex(c.a)}</div>` : ''}</div>
      <div class="dr-btns"><button type="button" class="btn solid" data-dr-next>Дальше</button></div>` : '';
    if (T.mode === 'choice') {
      return head + `<div class="dr-opts">${T.opts.map((o, k) => {
        const cls = !done ? '' : o === T.right ? ' ok' : k === T.pick ? ' no' : ' off';
        return `<button type="button" class="dr-opt${cls}" data-dr-opt="${k}"${done ? ' disabled' : ''}>${tex(o)}</button>`;
      }).join('')}</div>` + next;
    }
    const B = c.build, chipB = (x, where) => `<button type="button" class="dr-tok" data-dr-tok="${x.i}" data-dr-from="${where}"${done ? ' disabled' : ''}>${tex('$' + x.t + '$')}</button>`;
    const zone = z => `<div class="dr-zone${T.zone === z && !done ? ' on' : ''}" data-dr-zone="${z}">${T[z].length ? T[z].map(x => chipB(x, z)).join('') : `<span class="dr-ph">${z === 'num' ? 'числитель' : 'знаменатель'}</span>`}</div>`;
    const left = T.chips.filter(x => !T.num.includes(x) && !T.den.includes(x));
    return head + `<div class="dr-build"><span class="dr-lhs">${tex('$' + B.lhs + '=$')}</span><div class="dr-frac">${zone('num')}<i class="dr-line"></i>${zone('den')}</div></div>
      ${done ? '' : `<div class="dr-pool">${left.map(x => chipB(x, 'pool')).join('')}</div>
      <p class="dr-hint muted">Нажмите на числитель или знаменатель, потом на величину.</p>
      <div class="dr-btns"><button type="button" class="btn solid" data-dr-check${T.num.length ? '' : ' disabled'}>Проверить</button></div>`}` + next;
  }
  function endHtml() {
    const n = run.first.size, ok = [...run.first.values()].filter(Boolean).length;
    return `<div class="dr-end">
      <p class="dr-score">${ok === n ? '🎉' : '💪'} С первого раза верно <b>${ok} из ${n}</b></p>
      ${window.tgLog ? '<p class="okc">🔥 День засчитан в серию</p>' : ''}
      <div class="dr-btns"><button type="button" class="btn" data-dr-close>Готово</button><button type="button" class="btn solid" data-dr-go>Ещё ${ROUND}</button></div>
    </div>`;
  }
  function render() {
    modal.querySelector('.dr-body').innerHTML = !run ? startHtml() : run.i >= run.queue.length ? endHtml() : cardHtml();
    modal.querySelectorAll('[data-dr-ex]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.drEx === exam)));
  }
  // ответ на задание: коробку двигает первый ответ за круг; ошибка — задание вернётся в конце круга (другим видом)
  function answer(ok) {
    const T = run.queue[run.i], c = T.c, b = st.boxes[exKey(exam)];
    T.ok = ok;
    if (!run.first.has(c.id)) {
      run.first.set(c.id, ok);
      const x = b[c.id] ? b[c.id][0] : 0;
      b[c.id] = [ok ? Math.min(x + 1, STEP.length - 1) : 0, dayNow()];
    }
    if (!ok && run.queue.filter(q => q.c.id === c.id).length < 3) run.queue.push(task(c, exam, c.build && T.mode === 'choice' ? 'build' : 'choice'));
    save();
    render();
  }
  function next() {
    run.i++;
    if (run.i >= run.queue.length) {
      const today = dayNow();
      if (!st.days.includes(today)) { st.days.push(today); save(); setTimeout(changed); }
    }
    render();
    modal.querySelector('.rf-sheet').scrollTop = 0;
  }
  function onClick(e) {
    const t = e.target;
    if (t === modal || t.closest('[data-dr-close]')) return close();
    const x = t.closest('[data-dr-ex]'); if (x) { exam = x.dataset.drEx; sec = ''; run = null; return render(); }
    const s = t.closest('[data-dr-sec]'); if (s) { sec = s.dataset.drSec; return render(); }
    const k = t.closest('[data-dr-kind]'); if (k) { kind = k.dataset.drKind; return render(); }
    if (t.closest('[data-dr-go]')) { run = { queue: pickRound(exam, sec, kind), i: 0, first: new Map() }; return render(); }
    if (!run || run.i >= run.queue.length) return;
    const T = run.queue[run.i];
    if (t.closest('[data-dr-next]')) return next();
    if (T.ok !== undefined) return;
    const o = t.closest('[data-dr-opt]');
    if (o) { T.pick = +o.dataset.drOpt; return answer(T.opts[T.pick] === T.right); }
    const tok = t.closest('[data-dr-tok]');
    if (tok) {
      const ch = T.chips.find(y => y.i === +tok.dataset.drTok), from = tok.dataset.drFrom;
      if (from === 'pool') T[T.zone].push(ch); else T[from] = T[from].filter(y => y !== ch);
      return render();
    }
    const z = t.closest('[data-dr-zone]'); if (z) { T.zone = z.dataset.drZone; return render(); }
    if (t.closest('[data-dr-check]')) {
      const B = T.c.build;
      return answer(keyOf(T.num.map(y => y.t), T.den.map(y => y.t)) === keyOf(B.num, B.den));
    }
  }
  function open(ex) {
    load();
    exam = ex === 'ОГЭ' ? 'ОГЭ' : 'ЕГЭ';
    run = null;
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'rf-modal dr-modal';
      modal.innerHTML = `<div class="rf-sheet dr-sheet" role="dialog" aria-modal="true" aria-label="Разминка">
        <div class="rf-top"><b>⚡ Разминка</b>
          <span class="rf-seg" role="group" aria-label="Экзамен"><button type="button" data-dr-ex="ЕГЭ">ЕГЭ</button><button type="button" data-dr-ex="ОГЭ">ОГЭ</button></span>
          <button type="button" class="rf-x" data-dr-close aria-label="Закрыть">✕</button></div>
        <div class="dr-body"></div></div>`;
      modal.addEventListener('click', onClick);
      // клавиши: 1–4 — вариант, Enter — «Проверить» или «Дальше», Esc — закрыть
      document.addEventListener('keydown', e => {
        if (!isOpen()) return;
        if (e.key === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); return close(); }
        if (!run || run.i >= run.queue.length) return;
        const T = run.queue[run.i];
        if (e.key === 'Enter') { e.preventDefault(); if (T.ok !== undefined) next(); else if (T.mode === 'build' && T.num.length) modal.querySelector('[data-dr-check]').click(); }
        else if (T.mode === 'choice' && T.ok === undefined && /^[1-4]$/.test(e.key) && T.opts[+e.key - 1]) modal.querySelector(`[data-dr-opt="${+e.key - 1}"]`).click();
      }, true);
    }
    document.body.appendChild(modal);
    render();
    modal.hidden = false;
    document.body.classList.add('sk-lock');
  }
  function close() { if (modal) modal.hidden = true; document.body.classList.remove('sk-lock'); }
  const isOpen = () => !!(modal && !modal.hidden);

  // дни с пройденной разминкой (для серии в ach.js) и пройдена ли она сегодня (для «Плана на сегодня»)
  function days() { load(); return st.days; }
  const doneToday = () => days().includes(dayNow());

  document.addEventListener('click', e => { if (e.target.closest('[data-drill-open]')) open(window.EXAM); });
  // вход в Телеграме: подтянуть состояние этого ученика (в том числе из облака бота)
  document.addEventListener('tg-progress', () => { if (stUid !== uid()) { load(); changed(); } });

  window.drill = { open, close, isOpen, days, doneToday, cards: CARDS, task };
})();

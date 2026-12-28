// Разминка: карточки «формула или единица» по шпаргалкам уроков.
// Карточка показывает величину или закон, ученик вспоминает ответ, открывает его и отмечает «Помню» / «Не помню».
// Порядок карточек — по коробкам (как у карточек Лейтнера): «Не помню» — коробка 0, карточка вернётся в конце
// круга и завтра; «Помню» — коробка выше, карточка придёт через 1, 3, 7, 14 дней.
// Пройденная разминка засчитывается в серию дней (ach.js: window.drill.days()).
// Состояние хранится в браузере и, в Телеграме, в облаке бота (Telegram CloudStorage), поэтому сервер не нужен.
(function () {
  'use strict';

  // ---- карточки ----
  // строка: «раздел экзамены вид вопрос → ответ»; раздел m t e o q, экзамены E (ЕГЭ) / O (ОГЭ) / EO,
  // вид f — формула, u — единица. Вопрос и ответ — LaTeX ($…$), как в уроках.
  const SRC = String.raw`
m EO f Средняя скорость → $v_{\text{ср}}=\dfrac{S_{\text{общ}}}{t_{\text{общ}}}$
m EO f Координата при равномерном движении → $x=x_0+v_xt$
m EO f Ускорение → $a_x=\dfrac{v_x-v_{0x}}{t}$
m EO f Скорость при равноускоренном движении → $v_x=v_{0x}+a_xt$
m EO f Координата при равноускоренном движении → $x=x_0+v_{0x}t+\dfrac{a_xt^2}{2}$
m E f Перемещение при равноускоренном движении без времени → $s_x=\dfrac{v_x^2-v_{0x}^2}{2a_x}$
m EO f Скорость при движении по окружности через период → $v=\dfrac{2\pi R}{T}$
m EO f Центростремительное ускорение → $a_{\text{ц}}=\dfrac{v^2}{R}$
m E f Связь линейной и угловой скорости → $v=\omega R$
m EO f Связь частоты и периода → $\nu=\dfrac{1}{T}$
m O f Плотность вещества → $\rho=\dfrac{m}{V}$
m EO f Второй закон Ньютона → $m\vec a=\vec F_1+\vec F_2+\dots$
m EO f Третий закон Ньютона → $\vec F_{12}=-\vec F_{21}$
m EO f Закон всемирного тяготения → $F=G\dfrac{m_1m_2}{r^2}$
m O f Сила тяжести → $F_{\text{тяж}}=mg$
m E f Ускорение свободного падения на высоте $h$ над планетой → $g_h=\dfrac{GM}{(R+h)^2}$
m E f Скорость спутника на круговой орбите радиуса $r$ → $v=\sqrt{\dfrac{GM}{r}}$
m EO f Закон Гука → $F_{\text{упр}}=k|\Delta x|$
m EO f Сила трения скольжения → $F_{\text{тр}}=\mu N$
m E f Жёсткость двух пружин, соединённых последовательно → $\dfrac{1}{k}=\dfrac{1}{k_1}+\dfrac{1}{k_2}$
m E f Жёсткость двух пружин, соединённых параллельно → $k=k_1+k_2$
m EO f Импульс тела → $\vec p=m\vec v$
m E f Изменение импульса тела → $\Delta\vec p=\vec F\Delta t$
m EO f Закон сохранения импульса для двух тел → $m_1\vec v_1+m_2\vec v_2=m_1\vec v_1^{\,\prime}+m_2\vec v_2^{\,\prime}$
m EO f Механическая работа силы → $A=Fs\cos\alpha$
m EO f Мощность → $P=\dfrac{A}{t}$
m EO f Мощность через силу и скорость → $P=Fv$
m EO f Коэффициент полезного действия → $\eta=\dfrac{A_{\text{пол}}}{A_{\text{затр}}}\cdot100\%$
m EO f Кинетическая энергия → $E_{\text{к}}=\dfrac{mv^2}{2}$
m E f Кинетическая энергия через импульс → $E_{\text{к}}=\dfrac{p^2}{2m}$
m EO f Потенциальная энергия тела, поднятого на высоту $h$ → $E_{\text{п}}=mgh$
m EO f Потенциальная энергия деформированной пружины → $E_{\text{п}}=\dfrac{kx^2}{2}$
m E f Изменение механической энергии → $E_2-E_1=A_{\text{непот}}$
m EO f Момент силы → $M=Fd$
m E f Правило моментов → $M_{\text{по час.}}=M_{\text{против час.}}$
m O f Условие равновесия рычага → $F_1l_1=F_2l_2$
m EO f Давление → $p=\dfrac{F}{S}$
m EO f Давление столба жидкости → $p=\rho gh$
m EO f Сила Архимеда → $F_A=\rho_{\text{ж}}gV_{\text{погр}}$
m O f Гидравлический пресс → $\dfrac{F_2}{F_1}=\dfrac{S_2}{S_1}$
m EO f Период колебаний через время и число колебаний → $T=\dfrac{t}{N}$
m EO f Период математического маятника → $T=2\pi\sqrt{\dfrac{l}{g}}$
m EO f Период пружинного маятника → $T=2\pi\sqrt{\dfrac{m}{k}}$
m EO f Длина волны → $\lambda=vT=\dfrac{v}{\nu}$
m E f Энергия пружинного маятника через амплитуду → $E=\dfrac{kA^2}{2}=\dfrac{mv_{\max}^2}{2}$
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
m EO u Скорость: 72 км/ч в м/с → 20 м/с
t E f Количество вещества → $\nu=\dfrac{m}{M}=\dfrac{N}{N_A}$
t E f Основное уравнение МКТ → $p=\dfrac{1}{3}m_0n\overline{v^2}$
t E f Средняя кинетическая энергия поступательного движения молекулы → $\overline{E}=\dfrac{3}{2}kT$
t E f Давление газа через концентрацию и температуру → $p=nkT$
t E f Уравнение Менделеева — Клапейрона → $pV=\nu RT$
t EO f Связь температуры в кельвинах и градусах Цельсия → $T=t+273$
t E f Изотермический процесс (закон Бойля — Мариотта) → $pV=\text{const}$
t E f Изобарный процесс (закон Гей-Люссака) → $\dfrac{V}{T}=\text{const}$
t E f Изохорный процесс (закон Шарля) → $\dfrac{p}{T}=\text{const}$
t E f Относительная влажность через давление пара → $\varphi=\dfrac{p}{p_{\text{н}}}\cdot100\%$
t O f Относительная влажность через плотность пара → $\varphi=\dfrac{\rho}{\rho_{\text{н}}}\cdot100\%$
t E f Внутренняя энергия одноатомного идеального газа → $U=\dfrac{3}{2}\nu RT$
t E f Работа газа в изобарном процессе → $A=p\Delta V$
t E f Первый закон термодинамики → $Q=\Delta U+A$
t EO f Количество теплоты при нагревании → $Q=cm(t_2-t_1)$
t EO f Количество теплоты при плавлении → $Q=\lambda m$
t EO f Количество теплоты при парообразовании → $Q=Lm$
t EO f Количество теплоты при сгорании топлива → $Q=qm$
t EO f Уравнение теплового баланса → $Q_1+Q_2+\ldots+Q_N=0$
t EO f Работа тепловой машины за цикл → $A=Q_{\text{н}}-|Q_{\text{х}}|$
t EO f КПД тепловой машины → $\eta=\dfrac{A}{Q_{\text{н}}}\cdot100\%$
t E f Максимальный КПД (цикл Карно) → $\eta_{\max}=\dfrac{T_{\text{н}}-T_{\text{х}}}{T_{\text{н}}}$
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
e EO f Закон Кулона → $F=k\dfrac{|q_1|\cdot|q_2|}{r^2}$
e O f Заряд после соприкосновения двух одинаковых шариков → $q=\dfrac{q_1+q_2}{2}$
e E f Напряжённость электрического поля → $\vec E=\dfrac{\vec F}{q}$
e E f Напряжённость поля точечного заряда → $E=k\dfrac{|q|}{r^2}$
e E f Потенциал поля точечного заряда → $\varphi=k\dfrac{q}{r}$
e E f Напряжение в однородном поле → $U=Ed$
e E f Работа поля при перемещении заряда → $A=qU=q(\varphi_1-\varphi_2)$
e E f Электроёмкость конденсатора → $C=\dfrac{q}{U}$
e E f Ёмкость плоского конденсатора → $C=\dfrac{\varepsilon\varepsilon_0S}{d}$
e E f Энергия конденсатора → $W=\dfrac{CU^2}{2}=\dfrac{qU}{2}=\dfrac{q^2}{2C}$
e EO f Сила тока → $I=\dfrac{q}{t}$
e O f Напряжение через работу тока → $U=\dfrac{A}{q}$
e EO f Закон Ома для участка цепи → $I=\dfrac{U}{R}$
e EO f Сопротивление проводника → $R=\dfrac{\rho l}{S}$
e EO f Общее сопротивление при последовательном соединении → $R=R_1+R_2$
e EO f Общее сопротивление при параллельном соединении → $\dfrac{1}{R}=\dfrac{1}{R_1}+\dfrac{1}{R_2}$
e EO f Ток и напряжение при последовательном соединении → $I=I_1=I_2,\quad U=U_1+U_2$
e EO f Ток и напряжение при параллельном соединении → $U=U_1=U_2,\quad I=I_1+I_2$
e E f ЭДС источника → $\mathcal{E}=\dfrac{A_{\text{ст}}}{q}$
e E f Закон Ома для полной цепи → $I=\dfrac{\mathcal{E}}{R+r}$
e EO f Работа электрического тока → $A=UIt$
e EO f Мощность тока (три формулы) → $P=UI=I^2R=\dfrac{U^2}{R}$
e EO f Закон Джоуля — Ленца → $Q=I^2Rt$
e E f Сила Ампера → $F_A=IBl\sin\alpha$
e E f Сила Лоренца → $F_{\text{Л}}=|q|vB\sin\alpha$
e E f Радиус окружности заряженной частицы в магнитном поле → $R=\dfrac{mv}{|q|B}$
e E f Магнитный поток → $\Phi=BS\cos\alpha$
e E f Закон электромагнитной индукции → $\mathcal{E}_i=-\dfrac{\Delta\Phi}{\Delta t}$
e E f ЭДС индукции в движущемся проводнике → $\mathcal{E}_i=Blv\sin\alpha$
e E f Индуктивность → $L=\dfrac{\Phi}{I}$
e E f ЭДС самоиндукции → $\mathcal{E}_{si}=-L\dfrac{\Delta I}{\Delta t}$
e E f Энергия магнитного поля катушки → $W=\dfrac{LI^2}{2}$
e E f Период колебаний в контуре (формула Томсона) → $T=2\pi\sqrt{LC}$
e E f Закон сохранения энергии в колебательном контуре → $\dfrac{q_{\max}^2}{2C}=\dfrac{LI_{\max}^2}{2}$
e EO f Длина электромагнитной волны → $\lambda=\dfrac{c}{\nu}=cT$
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
e EO u Работа тока: 1 кВт·ч в джоулях → $3{,}6\cdot10^{6}$ Дж
o EO f Закон отражения → угол падения равен углу отражения: $\alpha=\beta$
o E f Закон преломления → $n_1\sin\alpha_1=n_2\sin\alpha_2$
o E f Абсолютный показатель преломления → $n=\dfrac{c}{v}$
o E f Предельный угол полного отражения на границе с воздухом → $\sin\alpha_{\text{пр}}=\dfrac{1}{n}$
o EO f Оптическая сила линзы → $D=\dfrac{1}{F}$
o E f Формула тонкой собирающей линзы → $\dfrac{1}{F}=\dfrac{1}{d}+\dfrac{1}{f}$
o E f Увеличение линзы → $\Gamma=\dfrac{H}{h}=\dfrac{|f|}{d}$
o E f Дифракционная решётка → $d\sin\varphi=k\lambda$
o EO f Оптическая сила двух линз, сложенных вплотную → $D=D_1+D_2$
o EO u Оптическая сила → дптр (диоптрия) $=\text{м}^{-1}$
o E u Показатель преломления → безразмерный
q E f Энергия фотона → $E=h\nu=\dfrac{hc}{\lambda}$
q E f Импульс фотона → $p=\dfrac{h}{\lambda}$
q E f Уравнение Эйнштейна для фотоэффекта → $h\nu=A_{\text{вых}}+\dfrac{mv_{\max}^2}{2}$
q E f Красная граница фотоэффекта → $h\nu_{\text{кр}}=A_{\text{вых}}$
q E f Запирающее напряжение → $eU_{\text{з}}=\dfrac{mv_{\max}^2}{2}$
q E f Излучение фотона атомом при переходе с уровня $E_m$ на $E_n$ → $h\nu=E_m-E_n$
q EO f Закон радиоактивного распада → $N=N_0\cdot2^{-t/T}$
q EO f Массовое число ядра → $A=Z+N$
q EO f Альфа-распад ядра $^A_ZX$ → $^A_ZX\to{}^{A-4}_{Z-2}Y+{}^4_2\text{He}$
q EO f Бета-распад ядра $^A_ZX$ → $^A_ZX\to{}^{A}_{Z+1}Y+{}^{\;\,0}_{-1}e$
q E u Постоянная Планка $h$ → $\text{Дж}\cdot\text{с}$
q E u Электронвольт в джоулях → $1~\text{эВ}=1{,}6\cdot10^{-19}$ Дж
q EO u Период полураспада → с (секунда), на практике и сутки, годы
`;

  const SECT = {
    'ЕГЭ': { m: 'Механика', t: 'МКТ и термодинамика', e: 'Электродинамика', o: 'Оптика', q: 'Квантовая физика' },
    'ОГЭ': { m: 'Механика', t: 'Тепловые явления', e: 'Электромагнитные явления', o: 'Оптика', q: 'Ядерная физика' },
  };
  // id карточки — короткий хеш вопроса (вопрос не меняем, иначе карточка начнётся заново)
  const hash = s => { let h = 5381; for (const c of s) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };
  const CARDS = SRC.trim().split('\n').map(line => {
    const m = line.match(/^([mteoq]) (E|O|EO) ([fu]) (.+?) → (.+)$/);
    if (!m) { console.warn('drill: строка не разобрана', line); return null; }
    return { sec: m[1], ex: m[2], kind: m[3], q: m[4], a: m[5], id: hash(m[3] + m[4]) };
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
  function pickRound(exam, sec, kind) {
    const b = st.boxes[exKey(exam)], today = dayNow();
    const pool = cardsFor(exam).filter(c => (!sec || c.sec === sec) && (!kind || c.kind === kind));
    const rnd = new Map(pool.map(c => [c.id, Math.random()]));
    const box = c => (b[c.id] ? b[c.id][0] : -1);   // новая карточка — перед коробкой 0
    const due = c => !b[c.id] || today - b[c.id][1] >= STEP[b[c.id][0]];
    const ord = (x, y) => box(x) - box(y) || rnd.get(x.id) - rnd.get(y.id);
    const a = pool.filter(due).sort(ord), rest = pool.filter(c => !due(c)).sort(ord);
    return a.concat(rest).slice(0, ROUND);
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
      <button type="button" class="btn solid dr-go" data-dr-go>Начать: ${ROUND} карточек</button>
      <p class="dr-meta muted">Выучено ${learned} из ${all.length}${done ? ' · сегодня ✓' : ''}</p>
    </div>`;
  }
  function cardHtml() {
    const c = run.queue[run.i];
    return `<div class="dr-prog"><span>${Math.min(run.i + 1, run.queue.length)} / ${run.queue.length}</span><div class="bar"><span style="width:${100 * run.i / run.queue.length}%"></span></div></div>
      <div class="dr-card${run.open ? ' open' : ''}">
        <span class="dr-k">${c.kind === 'u' ? 'Единица' : 'Формула'} · ${esc(SECT[exam][c.sec])}</span>
        <div class="dr-q">${tex(c.q)}</div>
        ${run.open ? `<div class="dr-a">${tex(c.a)}</div>` : ''}
      </div>
      ${run.open ? `<div class="dr-btns"><button type="button" class="btn dr-no" data-dr-ans="0">✗ Не помню</button><button type="button" class="btn solid dr-yes" data-dr-ans="1">✓ Помню</button></div>`
        : '<div class="dr-btns"><button type="button" class="btn solid dr-show" data-dr-show>Показать ответ</button></div>'}`;
  }
  function endHtml() {
    const n = run.first.size, ok = [...run.first.values()].filter(Boolean).length;
    return `<div class="dr-end">
      <p class="dr-score">${ok === n ? '🎉' : '💪'} Сразу вспомнили <b>${ok} из ${n}</b></p>
      ${window.tgLog ? '<p class="okc">🔥 День засчитан в серию</p>' : ''}
      <div class="dr-btns"><button type="button" class="btn" data-dr-close>Готово</button><button type="button" class="btn solid" data-dr-go>Ещё ${ROUND}</button></div>
    </div>`;
  }
  function render() {
    modal.querySelector('.dr-body').innerHTML = !run ? startHtml() : run.i >= run.queue.length ? endHtml() : cardHtml();
    modal.querySelectorAll('[data-dr-ex]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.drEx === exam)));
  }
  function answer(ok) {
    const c = run.queue[run.i], b = st.boxes[exKey(exam)], today = dayNow();
    // в коробке учитывается первый ответ за круг; повтор в конце круга только закрепляет
    if (!run.first.has(c.id)) {
      run.first.set(c.id, ok);
      const x = b[c.id] ? b[c.id][0] : 0;
      b[c.id] = [ok ? Math.min(x + 1, STEP.length - 1) : 0, today];
      if (!ok) run.queue.push(c);
    } else if (!ok && run.queue.filter(q => q.id === c.id).length < 3) run.queue.push(c);
    run.i++; run.open = false;
    if (run.i >= run.queue.length) {
      if (!st.days.includes(today)) { st.days.push(today); setTimeout(changed); }
    }
    save();
    render();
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
      modal.addEventListener('click', e => {
        const t = e.target;
        if (t === modal || t.closest('[data-dr-close]')) return close();
        const x = t.closest('[data-dr-ex]'); if (x) { exam = x.dataset.drEx; sec = ''; run = null; return render(); }
        const s = t.closest('[data-dr-sec]'); if (s) { sec = s.dataset.drSec; return render(); }
        const k = t.closest('[data-dr-kind]'); if (k) { kind = k.dataset.drKind; return render(); }
        if (t.closest('[data-dr-go]')) { run = { queue: pickRound(exam, sec, kind), i: 0, open: false, first: new Map() }; return render(); }
        if (t.closest('[data-dr-show]') || (run && !run.open && t.closest('.dr-card'))) { run.open = true; return render(); }
        const a = t.closest('[data-dr-ans]'); if (a) answer(a.dataset.drAns === '1');
      });
      document.addEventListener('keydown', e => {
        if (!isOpen()) return;
        if (e.key === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); close(); }
        else if (run && run.i < run.queue.length && (e.key === ' ' || e.key === 'Enter') && !run.open) { e.preventDefault(); run.open = true; render(); }
        else if (run && run.open && (e.key === '1' || e.key === 'ArrowRight')) answer(true);
        else if (run && run.open && (e.key === '0' || e.key === 'ArrowLeft')) answer(false);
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

  window.drill = { open, close, isOpen, days, doneToday, cards: CARDS };
})();

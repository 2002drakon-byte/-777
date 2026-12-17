/* Standalone, dependency-free teaching widgets. Also works when opened as a local file. */
(() => {
  'use strict';
  const number = new Intl.NumberFormat('ru-RU');
  const percent = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });
  let sequence = 0;
  const stages = [
    { name: 'Внимание', english: 'Attention', question: '«Это вообще для меня?»', explanation: 'Свяжи обещание рекламы с первым экраном. Человек должен быстро понять, что ты предлагаешь и какую задачу решаешь.', metric: 'Посещения после клика по рекламе. Для CTR нужны показы и клики самого объявления.' },
    { name: 'Интерес', english: 'Interest', question: '«Как это решит мою задачу?»', explanation: 'Покажи продукт в действии: содержание, пользу и конкретный результат. Помоги изучить предложение без лишних усилий.', metric: 'Доля посетителей, открывших программу, кейс или карточку товара.' },
    { name: 'Желание', english: 'Desire', question: '«Почему я должен доверять?»', explanation: 'Ответь на сомнения. Кейсы, прозрачные условия и понятная цена помогают сравнить предложение с альтернативами.', metric: 'Переходы к форме или корзине — наблюдаемый сигнал, а не прямое измерение желания.' },
    { name: 'Действие', english: 'Action', question: '«Как сделать следующий шаг?»', explanation: 'Сделай целевое действие простым: понятная кнопка, короткая форма и подтверждение успешной отправки.', metric: 'Успешные заявки или покупки. Сам по себе клик по кнопке ещё не подтверждает результат.' }
  ];
  const examples = {
    course: { label: 'Онлайн-курс', screens: [
      ['Собери свой первый лендинг', 'Курс для дизайнеров: от идеи до работающего сайта.', 'Посмотреть программу'],
      ['Один проект. От идеи до запуска.', 'UX, визуальная концепция, HTML и CSS — на одном примере.', 'Изучить модули'],
      ['Посмотри, что получится', 'Примеры учебных проектов, формат обратной связи и условия.', 'Посмотреть проекты'],
      ['Запишись на открытый урок', 'Оставь email, чтобы получить ссылку. Один понятный шаг.', 'Получить приглашение']
    ] },
    studio: { label: 'Дизайн-студия', screens: [
      ['Сайт, который объясняет ваш продукт', 'Проектируем и собираем сайты для небольших команд.', 'Обсудить задачу'],
      ['Как мы работаем', 'Исследование, прототип, дизайн и разработка с понятными этапами.', 'Посмотреть процесс'],
      ['Решения на реальных задачах', 'Кейсы с контекстом, ограничениями и результатами проекта.', 'Разобрать кейс'],
      ['Расскажите о вашем проекте', 'Контакт и описание задачи. Уточнения обсудим на встрече.', 'Отправить заявку']
    ] },
    shop: { label: 'Магазин', screens: [
      ['Рюкзак для твоего ритма', 'Для учёбы, ноутбука и коротких путешествий.', 'Посмотреть коллекцию'],
      ['Всё помещается', 'Размеры, отделения и фотографии рюкзака в использовании.', 'Рассмотреть детали'],
      ['Без сюрпризов при заказе', 'Отзывы, стоимость доставки и понятные условия возврата.', 'Выбрать цвет'],
      ['Твой заказ почти готов', 'Проверь итоговую сумму и выбери удобный способ получения.', 'Оформить заказ']
    ] }
  };

  function animate(element) {
    element.classList.remove('fl-pop');
    void element.offsetWidth;
    element.classList.add('fl-pop');
  }

  function aida(root) {
    let active = 0;
    let scenario = 'course';
    const id = `fl-aida-${++sequence}`;
    root.innerHTML = `<div class="fl-board">
      <div class="fl-board__top"><p>Один путь. Четыре задачи дизайна.</p>
        <div class="fl-switch" role="group" aria-label="Пример бизнеса">${Object.entries(examples).map(([key, value]) => `<button type="button" data-scenario="${key}" aria-pressed="${key === scenario}">${value.label}</button>`).join('')}</div>
      </div>
      <div class="fl-aida"><div>
        <div class="fl-funnel" role="group" aria-label="Выбери этап воронки AIDA">${stages.map((stage, i) => `<button class="fl-stage" type="button" data-stage="${i}" style="--stage-width:${[100, 86, 72, 58][i]}%" aria-pressed="${i === active}" aria-controls="${id}"><span>${String(i + 1).padStart(2, '0')} / ${stage.english}</span><strong>${stage.name}</strong></button>`).join('')}</div>
        <p class="fl-funnel-note">Нажми на этап и исследуй его.<br>Форма схемы условная, без числового масштаба.</p>
      </div>
      <div class="fl-detail" id="${id}" aria-live="polite" aria-atomic="true"></div></div>
      <div class="fl-pager"><span data-position></span><button type="button" class="fl-next" data-next>Следующий этап</button></div>
    </div>`;
    const detail = root.querySelector('.fl-detail');
    function render() {
      const stage = stages[active];
      const screen = examples[scenario].screens[active];
      root.querySelectorAll('[data-stage]').forEach(button => button.setAttribute('aria-pressed', Number(button.dataset.stage) === active));
      root.querySelectorAll('[data-scenario]').forEach(button => button.setAttribute('aria-pressed', button.dataset.scenario === scenario));
      detail.innerHTML = `<span class="fl-detail__eyebrow">${stage.english} / ${stage.name}</span><h3>${stage.question}</h3><p>${stage.explanation}</p>
        <div class="fl-browser"><div class="fl-browser__bar" aria-hidden="true"><i></i><i></i><i></i><span>Пример блока на сайте</span></div><div class="fl-browser__body"><strong>${screen[0]}</strong><p>${screen[1]}</p><span class="fl-mock-cta">${screen[2]}</span></div></div>
        <div class="fl-metric"><b>Измеряем</b><span>${stage.metric}</span></div>`;
      root.querySelector('[data-position]').textContent = `Этап ${active + 1} из 4`;
      root.querySelector('[data-next]').textContent = active === 3 ? 'Сначала' : 'Следующий этап';
      animate(detail);
    }
    root.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-stage')) active = Number(button.dataset.stage);
      else if (button.hasAttribute('data-scenario')) scenario = button.dataset.scenario;
      else if (button.hasAttribute('data-next')) active = (active + 1) % stages.length;
      else return;
      render();
    });
    render();
  }

  const presets = {
    course: { label: 'Запись на открытый урок', visitors: 10000, rates: [50, 20, 10], labels: ['Посетили сайт', 'Изучили программу', 'Открыли форму', 'Отправили заявку'], controls: ['Интерес к программе', 'Переход к форме', 'Отправка заявки'], ideas: ['Проверь ясность первого экрана и заметность программы.', 'Проверь, понятны ли формат занятия и условия записи.', 'Проверь длину формы, ошибки и удобство ввода с телефона.'] },
    studio: { label: 'Заявка в дизайн-студию', visitors: 5000, rates: [40, 25, 20], labels: ['Посетили сайт', 'Посмотрели кейс', 'Открыли бриф', 'Отправили бриф'], controls: ['Просмотр кейса', 'Переход к брифу', 'Отправка брифа'], ideas: ['Проверь, заметны ли кейсы и понятен ли их контекст.', 'Покажи условия работы и следующий шаг после кейса.', 'Убери необязательные вопросы и объясни, что будет после отправки.'] },
    shop: { label: 'Покупка в магазине', visitors: 8000, rates: [60, 15, 30], labels: ['Посетили сайт', 'Открыли товар', 'Добавили в корзину', 'Оплатили заказ'], controls: ['Просмотр товара', 'Добавление в корзину', 'Оплата заказа'], ideas: ['Проверь навигацию каталога и соответствие рекламы ассортименту.', 'Проверь фотографии, характеристики, цену и условия доставки.', 'Проверь итоговую стоимость и доступные способы оплаты.'] }
  };

  function simulator(root) {
    const id = `fl-sim-${++sequence}`;
    let preset = presets.course;
    let baseline;
    const calculate = (visitors, rates) => rates.reduce((counts, rate) => [...counts, Math.round(counts[counts.length - 1] * rate / 100)], [visitors]);
    root.innerHTML = `<div class="fl-panel">
      <div class="fl-sim-top"><label for="${id}-scenario">Учебный сценарий<select id="${id}-scenario" data-preset>${Object.entries(presets).map(([key, value]) => `<option value="${key}">${value.label}</option>`).join('')}</select></label><button class="fl-reset" type="button" data-reset>Сбросить изменения</button></div>
      <div class="fl-sim-grid"><div>
        <label class="fl-control" for="${id}-visitors"><span class="fl-control__label">Посетители сайта</span><input id="${id}-visitors" type="number" min="0" max="100000" step="1" inputmode="numeric" value="10000" data-visitors aria-describedby="${id}-limits"><small id="${id}-limits">От 0 до 100 000 человек за один период.</small></label>
        ${[0, 1, 2].map(i => `<label class="fl-control" for="${id}-rate-${i}"><span class="fl-control__label"><span data-control-label="${i}"></span><output for="${id}-rate-${i}" data-rate-value="${i}"></output></span><input id="${id}-rate-${i}" type="range" min="0" max="100" step="1" data-rate="${i}" aria-describedby="${id}-hint-${i}"><small id="${id}-hint-${i}">Доля людей с предыдущего этапа.</small></label>`).join('')}
      </div><div class="fl-bars" role="img" aria-label="Количество людей на этапах воронки">
        ${[0, 1, 2, 3].map(i => `<div class="fl-bar"><div class="fl-bar__label"><span data-bar-label="${i}"></span><b data-count="${i}"></b></div><div class="fl-bar__track" aria-hidden="true"><span class="fl-bar__fill" data-bar="${i}"></span></div><small data-loss="${i}"></small></div>`).join('')}
      </div></div>
      <div class="fl-results"><div class="fl-result"><span>Целевые действия</span><strong data-total></strong></div><div class="fl-result"><span>Общая конверсия</span><strong data-conversion></strong></div><div class="fl-result"><span>К исходному сценарию</span><strong data-delta></strong></div></div>
      <div class="fl-insight"><strong data-insight-title></strong><p data-insight></p></div>
      <div class="fl-challenge" data-challenge><strong>Мини-задача</strong><p data-task></p><p data-task-status></p></div>
      <p class="fl-note">Все значения вымышлены для практики и не являются рыночными ориентирами. Одна группа пользователей, один период; этапы вложены друг в друга. На каждом шаге число людей округляется до целого. Длина полос показывает долю от всех посетителей.</p>
      <details class="fl-note"><summary>Как считаем результат</summary><p>Люди на следующем этапе = люди на предыдущем × конверсия перехода / 100, с округлением. Общая конверсия = целевые действия / все посетители × 100%. При нуле посетителей процент не определён. Изменение сравнивается с исходным результатом выбранного сценария.</p></details>
      <p class="fl-sr" data-announcement role="status" aria-live="polite" aria-atomic="true"></p>
    </div>`;
    const visitorInput = root.querySelector('[data-visitors]');
    const rateInputs = [...root.querySelectorAll('[data-rate]')];
    function render(announce = false) {
      const visitors = Math.max(0, Math.min(100000, Math.round(Number(visitorInput.value) || 0)));
      const rates = rateInputs.map(input => Number(input.value));
      const counts = calculate(visitors, rates);
      const total = counts[3];
      rates.forEach((rate, i) => { root.querySelector(`[data-rate-value="${i}"]`).textContent = `${rate}%`; });
      counts.forEach((count, i) => {
        root.querySelector(`[data-count="${i}"]`).textContent = number.format(count);
        root.querySelector(`[data-bar="${i}"]`).style.setProperty('--bar-width', `${visitors ? count / visitors * 100 : 0}%`);
        root.querySelector(`[data-loss="${i}"]`).textContent = i === 0 ? (visitors ? 'Вход в воронку · 100%' : 'Пока нет посетителей') : `Не перешли дальше: ${number.format(counts[i - 1] - count)}`;
      });
      root.querySelector('.fl-bars').setAttribute('aria-label', counts.map((count, i) => `${preset.labels[i]}: ${number.format(count)}`).join('. '));
      const conversion = visitors ? `${percent.format(total / visitors * 100)}%` : '—';
      root.querySelector('[data-total]').textContent = number.format(total);
      root.querySelector('[data-conversion]').textContent = conversion;
      const delta = total - baseline;
      root.querySelector('[data-delta]').textContent = `${delta > 0 ? '+' : ''}${number.format(delta)}`;
      const weakest = rates.indexOf(Math.min(...rates));
      const title = root.querySelector('[data-insight-title]');
      const insight = root.querySelector('[data-insight]');
      if (!visitors) {
        title.textContent = 'Добавь посетителей, чтобы исследовать воронку.';
        insight.textContent = 'Без посетителей нет целевых действий, а общая конверсия не определена.';
      } else if (rates.every(rate => rate === 100)) {
        title.textContent = 'Все переходы — 100%. Никто не потерян.';
        insight.textContent = 'Это предельный случай модели. В реальном проекте значения нужно проверять по данным.';
      } else {
        const ties = rates.filter(rate => rate === rates[weakest]).length;
        title.textContent = `${ties > 1 ? 'Один из слабых переходов' : 'Самый слабый переход'}: ${preset.controls[weakest].toLowerCase()} — ${rates[weakest]}%.`;
        insight.textContent = `${preset.ideas[weakest]} Это гипотеза для проверки, а не доказанная причина потерь.`;
      }
      const goal = Math.ceil(baseline * 1.5);
      const done = total >= goal && visitors === preset.visitors;
      root.querySelector('[data-challenge]').dataset.complete = String(done);
      root.querySelector('[data-task]').textContent = `Получи не меньше ${number.format(goal)} целевых действий при ${number.format(preset.visitors)} посетителях. Меняй конверсию переходов.`;
      root.querySelector('[data-task-status]').textContent = done ? 'Получилось! Сравни, какой переход ты улучшил и что можно изменить в интерфейсе.' : visitors !== preset.visitors ? `Верни ${number.format(preset.visitors)} посетителей: задача — улучшить переходы при том же трафике.` : `Сейчас ${number.format(total)} из ${number.format(goal)}. Попробуй улучшить один из переходов.`;
      if (announce) root.querySelector('[data-announcement]').textContent = `Целевые действия: ${number.format(total)}. Общая конверсия: ${conversion}. ${done ? 'Мини-задача выполнена.' : ''}`;
    }
    function reset(announce = false) {
      preset = presets[root.querySelector('[data-preset]').value];
      baseline = calculate(preset.visitors, preset.rates)[3];
      visitorInput.value = preset.visitors;
      rateInputs.forEach((input, i) => {
        input.value = preset.rates[i];
        root.querySelector(`[data-control-label="${i}"]`).textContent = preset.controls[i];
      });
      preset.labels.forEach((label, i) => { root.querySelector(`[data-bar-label="${i}"]`).textContent = label; });
      render(announce);
    }
    root.addEventListener('input', event => {
      if (event.target.matches('[data-rate], [data-visitors]')) render();
    });
    root.addEventListener('change', event => {
      if (event.target.matches('[data-preset]')) reset(true);
      else if (event.target.matches('[data-visitors]')) {
        visitorInput.value = Math.max(0, Math.min(100000, Math.round(Number(visitorInput.value) || 0)));
        render(true);
      } else if (event.target.matches('[data-rate]')) render(true);
    });
    root.querySelector('[data-reset]').addEventListener('click', () => reset(true));
    reset();
  }

  const journeySteps = [
    { name: 'Реклама', emotion: 'Любопытство', thought: '«Хочу научиться делать сайты»', action: 'Марина видит объявление о курсе в своей ленте.', barrier: 'Слишком общее обещание', problem: 'Неясно, подходит ли курс дизайнеру без опыта в коде.', solution: 'Назвать аудиторию и результат', idea: 'Показать пример итогового проекта и прямо указать стартовый уровень.' },
    { name: 'Сайт', emotion: 'Интерес', thought: '«А что я смогу сделать?»', action: 'Открывает сайт с телефона и изучает программу.', barrier: 'Трудно найти содержание', problem: 'Первый экран занят декором, программа спрятана внизу.', solution: 'Дать быстрый путь к программе', idea: 'Добавить заметную ссылку и короткий обзор учебного проекта.' },
    { name: 'Сравнение', emotion: 'Сомнение', thought: '«Смогу ли совмещать с учёбой?»', action: 'Сравнивает расписание, формат и объём практики.', barrier: 'Не хватает условий', problem: 'На сайте нет нагрузки в неделю и информации о записях.', solution: 'Ответить на конкретный вопрос', idea: 'Показать расписание, ожидаемую нагрузку и возможность смотреть записи.' },
    { name: 'Заявка', emotion: 'Раздражение', thought: '«Зачем вам столько данных?»', action: 'Открывает форму записи на бесплатный урок.', barrier: 'Форма требует лишнее', problem: 'До записи нужно заполнить адрес и место работы.', solution: 'Сократить обязательные поля', idea: 'Для приглашения оставить email. Дополнительные вопросы задать позже.' }
  ];

  function journey(root) {
    const id = `fl-journey-${++sequence}`;
    root.innerHTML = `<div class="fl-panel">
      <div class="fl-journey__intro"><span class="fl-avatar" aria-hidden="true">М</span><div><strong>Марина, студентка-дизайнер</strong><p>Хочет собрать сайт для портфолио. Заходит с телефона между парами.</p></div></div>
      <div class="fl-journey-steps" role="group" aria-label="Этапы пути клиента">${journeySteps.map((step, i) => `<button type="button" data-journey="${i}" aria-pressed="${i === 0}" aria-controls="${id}"><span>0${i + 1}</span><b>${step.name}</b></button>`).join('')}</div>
      <div class="fl-emotion" aria-hidden="true"><span>Эмоции<br>на пути</span><svg viewBox="0 0 640 100" preserveAspectRatio="none"><path d="M20 45 C100 45 150 16 220 16 S350 55 420 55 S550 86 620 86" fill="none" stroke="#b6a4df" stroke-width="3" vector-effect="non-scaling-stroke"/>${[45,16,55,86].map((y,i) => `<circle cx="${20+i*200}" cy="${y}" r="6" data-point="${i}"/>`).join('')}</svg></div>
      <div class="fl-journey-detail" id="${id}" aria-live="polite" aria-atomic="true"></div>
      <p class="fl-note">Вымышленная персона и условная кривая эмоций. В реальной CJM мысли и барьеры уточняют через интервью, наблюдения и аналитику.</p>
      <div class="fl-quiz"><h3>Твоя очередь: найди точку трения</h3><p>Марина хочет записаться на бесплатный урок, но бросает форму с десятью обязательными полями. Какую гипотезу проверишь первой?</p>
        <div class="fl-answers" role="group" aria-label="Выбери гипотезу"><button type="button" data-answer="decoration" aria-pressed="false">Добавить анимацию фона</button><button type="button" data-answer="fields" aria-pressed="false">Сократить обязательные поля</button><button type="button" data-answer="traffic" aria-pressed="false">Увеличить рекламный бюджет</button></div>
        <p class="fl-feedback" role="status">Выбери вариант — увидишь объяснение.</p>
      </div>
    </div>`;
    function render(active) {
      const step = journeySteps[active];
      root.querySelectorAll('[data-journey]').forEach(button => button.setAttribute('aria-pressed', Number(button.dataset.journey) === active));
      root.querySelectorAll('[data-point]').forEach(point => point.classList.toggle('is-active', Number(point.dataset.point) === active));
      const detail = root.querySelector('.fl-journey-detail');
      detail.innerHTML = `<div><span>Мысль · ${step.emotion}</span><h3>${step.thought}</h3><p>${step.action}</p></div><div><span>Барьер</span><h3>${step.barrier}</h3><p>${step.problem}</p></div><div><span>Гипотеза дизайнера</span><h3>${step.solution}</h3><p>${step.idea}</p></div>`;
      animate(detail);
    }
    root.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-journey')) render(Number(button.dataset.journey));
      if (button.hasAttribute('data-answer')) {
        root.querySelectorAll('[data-answer]').forEach(answer => answer.setAttribute('aria-pressed', answer === button));
        const feedback = root.querySelector('.fl-feedback');
        const correct = button.dataset.answer === 'fields';
        feedback.dataset.correct = String(correct);
        feedback.textContent = correct ? 'Верно. Гипотеза связана с наблюдаемым барьером. Сократи поля и проверь долю успешных отправок среди открывших форму; также следи за качеством заявок.' : button.dataset.answer === 'traffic' ? 'Больше трафика не устранит барьер в форме. Сначала проверь, почему посетители не завершают запись. Попробуй ещё раз.' : 'Анимация не объясняет и не упрощает заполнение десяти полей. Начни с барьера, который встретила Марина. Попробуй ещё раз.';
      }
    });
    render(0);
  }

  const widgets = { aida, simulator, journey };
  document.querySelectorAll('[data-funnel-widget]').forEach(root => {
    const init = widgets[root.dataset.funnelWidget];
    if (init) init(root);
  });
})();

(() => {
  'use strict';
  const lessons = window.LESSON_LABS;
  if (!lessons) return;
  const storageKey = 'web-lectures-practice-v1';
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  let saved = {};
  let persistent = true;
  function readProgress() {
    try { return JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; }
    catch { return {}; }
  }
  const raw = readProgress();
  for (const [id, lesson] of Object.entries(lessons)) {
    saved[id] = lesson.quiz.map((question, i) => raw?.[id]?.[i] === true);
  }
  try { localStorage.setItem(storageKey, JSON.stringify(saved)); }
  catch { persistent = false; }
  const done = id => (saved[id] || []).filter(Boolean).length;
  const completed = () => Object.keys(lessons).filter(id => done(id) === lessons[id].quiz.length);
  const points = () => Object.keys(lessons).reduce((sum, id) => sum + done(id) * 10, 0);
  function persist() {
    try {
      const latest = readProgress();
      for (const id of Object.keys(lessons)) saved[id] = lessons[id].quiz.map((_, i) => saved[id]?.[i] === true || latest?.[id]?.[i] === true);
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch { persistent = false; }
    updateDashboard();
  }
  function updateDashboard() {
    const root = document.querySelector('[data-course-progress]');
    if (!root) return;
    const total = completed().length;
    const next = Object.keys(lessons).find(id => done(id) !== 2);
    root.innerHTML = `<div class="ll-dashboard"><div><span class="ll-eyebrow">Твой маршрут / 16 лекций</span><h2>Понимать. Пробовать. Применять.</h2><p>В каждой лекции — своя инфографика и два задания. Исследуй пример, проверь решение и собери 16 значков.</p><a class="ll-primary" href="lectures/lecture-${String(next || 1).padStart(2, '0')}.html#lesson-lab">${total === 16 ? 'Повторить курс' : total || points() ? 'Продолжить практику' : 'Начать с первой лекции'}</a></div><div class="ll-scoreboard"><div><strong>${total}<small> / 16</small></strong><span>практик пройдено</span></div><div><strong>${points()}</strong><span>баллов из 320</span></div><progress max="16" value="${total}" aria-label="Пройденные практики">${total} из 16</progress><p>${persistent ? 'Прогресс сохраняется в этом браузере. Без регистрации.' : 'Хранилище недоступно: прогресс сохранится только до закрытия страницы.'}</p></div></div><div class="ll-module-badges">${[[1,4,'UX-исследователь'],[5,8,'UI-дизайнер'],[9,13,'Frontend-практик'],[14,16,'Готов к запуску']].map(([start,end,label]) => {
      const count = completed().filter(id => Number(id) >= start && Number(id) <= end).length;
      return `<div class="${count === end-start+1 ? 'is-earned' : ''}"><span>${count === end-start+1 ? 'Получен' : `${count} из ${end-start+1}`}</span><strong>${label}</strong></div>`;
    }).join('')}</div>`;
    document.querySelectorAll('.card[href]').forEach(card => {
      const match = card.getAttribute('href').match(/lecture-(\d+)\.html/);
      if (!match) return;
      let label = card.querySelector('.ll-card-status');
      if (!label) { label = document.createElement('span'); label.className = 'll-card-status'; card.append(label); }
      const count = done(Number(match[1]));
      label.textContent = count === 2 ? 'Практика пройдена · 20 баллов' : `${count}/2 задания · интерактивная схема`;
      label.classList.toggle('is-earned', count === 2);
    });
  }

  const tiles = n => Array.from({length:n}, (_,i) => `<span>${String(i+1).padStart(2,'0')}</span>`).join('');
  const code = text => `<pre class="ll-code"><code>${escape(text)}</code></pre>`;
  const label = text => `<div class="ll-canvas-label">${text}</div>`;
  function graphic(scene, active) {
    if (scene === 'prototype') return `${label('Wireframe / схема взгляда')}<div class="ll-wire"><div class="ll-wire-nav"><b>ЛОГО</b><span>Меню</span></div><strong>Главный заголовок</strong><i></i><i></i><i></i><div class="ll-wire-cards">${tiles(3)}</div><span class="ll-wire-cta ${active===3?'ll-focus-example':''}">Записаться</span>${active===1||active===2?`<svg class="ll-gaze" viewBox="0 0 400 270" preserveAspectRatio="none" aria-hidden="true"><path d="${active===1?'M35 55H350 M35 55V215 M35 115H260':'M35 35H365L35 225H365'}"/></svg>`:''}</div>${label(['Каркас без декора','F: верхние строки и левый край','Z: короткий путь по промо-экрану','Видимый фокус и понятная подпись'][active])}`;
    if (scene === 'motion') return `${label('Состояния одной кнопки')}<div class="ll-demo-center"><div class="ll-state-orbit"><span>${['01','02','03','04'][active]}</span></div><span class="ll-demo-button state-${active}">${['Отправить заявку','Обрабатываем…','Заявка отправлена','Начать знакомство'][active]}</span>${active===3?'<div class="ll-tooltip">Первый шаг: выбери интересующую тему.</div>':''}<p>${['Доступное действие','Ожидание результата','Результат подтверждён','Подсказка по контексту'][active]}</p></div>${code(['button:hover { transform: translateY(-2px); }','Статус: операция выполняется','Статус: успешная отправка','Подсказка: следующее полезное действие'][active])}`;
    if (scene === 'layout') return `${label('Композиция / один и тот же контент')}<div class="ll-layout-sample layout-${active}"><div class="ll-grid-guide">${tiles(12)}</div><div class="ll-layout-copy"><strong>Дизайн начинается<br>с ясности.</strong><p>Порядок помогает увидеть главное.</p><span class="ll-demo-button">Посмотреть проект</span></div><div class="ll-mini-cards">${tiles(3)}</div></div>${label(['12 колонок · общий каркас','Заголовок / пояснение / акцент','Отступы отделяют смысловые группы','Узкий экран · последовательность сверху вниз'][active])}`;
    if (scene === 'type') return `${label('Типографика / сравни состояния')}<div class="ll-type-sample type-${active}"><span>ВЕБ-ДИЗАЙН</span><strong>У текста<br>есть голос.</strong><b>Дай ему понятный ритм.</b><p>Размер, насыщенность и расстояние между строками помогают читать и находить главное.</p><span class="ll-swatch-row"><i></i><i></i><i></i></span></div>${label(['Все строки конкурируют','Заголовок становится точкой входа','Роли: фон / текст / акцент','Отдельные цвета и границы'][active])}`;
    if (scene === 'assets') return `${label('Графика / компоненты / правила')}<div class="ll-demo-center">${active===0?'<svg class="ll-vector" viewBox="0 0 200 160" role="img" aria-label="Векторный знак из геометрических линий"><path d="M100 15L180 140H20Z M100 15V140 M20 140L140 77 M180 140L60 77" fill="none" stroke="currentColor" stroke-width="5"/></svg><strong>SVG · геометрия</strong>':active===1?`<div class="ll-pixels">${tiles(48)}</div><strong>Растр · пиксели</strong>`:active===2?'<div class="ll-kit"><span class="ll-demo-button">Кнопка</span><span class="ll-field">Поле ввода</span><span class="ll-tag">Тег</span></div>':`<div class="ll-system-map"><span>Токены</span><span>Компоненты</span><span>Правила</span><span>Документация</span></div>`}</div>${code(['<svg viewBox="0 0 200 160">…</svg>','Размер отображения + сжатие + alt','default · hover · focus · disabled','--accent: #5b4bdb;\n--space: 16px;'][active])}`;
    if (scene === 'components') return `${label('Макет / правила вместо копирования')}<div class="ll-demo-center">${active===0?'<div class="ll-main-component">Main component</div><div class="ll-instance-row"><span>Instance 1</span><span>Instance 2</span></div>':active===1?'<div class="ll-kit"><span class="ll-demo-button">Default</span><span class="ll-demo-button ll-hover">Hover</span><span class="ll-demo-button ll-disabled">Disabled</span></div>':active===2?'<div class="ll-auto"><span>Купить</span><span>Обсудить большой проект</span><span>Fill: доступная ширина</span></div>':'<div class="ll-system-map"><span>Состояния</span><span>Отступы</span><span>Адаптивность</span><span>Переходы</span></div>'}</div>${label(['Связанные элементы','Варианты одного компонента','Hug по содержимому · Fill по ширине','Hand-off: спецификация поведения'][active])}`;
    if (scene === 'semantic') return `${label('HTML / смысловые области')}<div class="ll-semantic">${['header','nav','main','footer'].map((tag,i)=>`<div class="${i===active?'is-highlighted':''}"><code>&lt;${tag}&gt;</code>${i===2?'<div class="ll-semantic-inner"><span>&lt;section&gt;</span><span>&lt;article&gt;</span></div>':''}</div>`).join('')}</div>${code(['<header>Заголовок и вводный текст</header>','<nav><a href="index.html">Главная</a></nav>','<main>\n  <section>Раздел страницы</section>\n</main>','<footer>Контакты и ссылки</footer>'][active])}`;
    if (scene === 'box') return `${label('CSS / блочная модель')}<div class="ll-box layer-${active}"><div class="ll-margin"><span>margin</span><div class="ll-border"><span>border</span><div class="ll-padding"><span>padding</span><div class="ll-content">content</div></div></div></div></div><label class="ll-slider">Измени padding: <output data-padding-value>20px</output><input type="range" min="4" max="36" value="20" data-padding aria-label="Внутренний отступ в пикселях"></label>${code('box-sizing: border-box;\nwidth: 200px; padding: 20px;')}`;
    if (scene === 'flex') return `${label('CSS / реальная раскладка элементов')}<div class="ll-layout-play flex-${active}">${tiles(active<2?3:6)}</div>${code(['display: flex;\ngap: 12px;','display: flex;\njustify-content: center;\nalign-items: center;','display: grid;\ngrid-template-columns: repeat(3, 1fr);','display: grid;\ngrid-template-columns: 1fr 2fr 1fr;'][active])}`;
    if (scene === 'responsive') return `${label('Адаптив / условные размеры экранов')}<div class="ll-devices"><div class="ll-device device-${active}"><div class="ll-device-top"></div><div class="ll-device-title">Один сайт</div><div class="ll-device-grid">${tiles(6)}</div></div></div>${code(['.cards { display: grid;\n  grid-template-columns: 1fr; }','@media (min-width: 768px) {\n  .cards { grid-template-columns: repeat(2, 1fr); }\n}','@media (min-width: 1024px) {\n  .cards { grid-template-columns: repeat(3, 1fr); }\n}','.container {\n  max-width: 1100px;\n  margin-inline: auto;\n}'][active])}`;
    if (scene === 'events') return `${label('JavaScript / от события к результату')}<div class="ll-event-path">${['DOM','click','handler','textContent'].map((v,i)=>`<span class="${i===active?'is-highlighted':''}">${v}</span>`).join('')}</div><div class="ll-demo-center ll-event-demo"><button type="button" class="ll-primary" data-event-demo>Нажми меня</button><p data-event-status role="status">Демонстрация: клик изменит подпись.</p></div>${code(["const button = document.querySelector('button');","button.addEventListener('click', handler);","// Нажми кнопку в примере выше", "button.textContent = 'Готово!';"][active])}`;
    if (scene === 'stack') return `${label('Способ сборки / логика выбора')}<div class="ll-decision"><span class="ll-decision-task">${['Быстрый лендинг','Новости каждый день','Уникальный сценарий','Развитие проекта'][active]}</span><div class="ll-decision-line"></div><strong>${['No-Code','CMS','Своя разработка','Сравнение ограничений'][active]}</strong><p>${['Визуальная сборка из блоков','Редактирование содержимого','Контроль логики и интеграций','Старт · развитие · перенос'][active]}</p></div>${label('Схема по лекции, без рейтинга платформ')}`;
    if (scene === 'pitch') return `${label('Защита проекта / структура рассказа')}<div class="ll-pitch"><span>0${active+1} / 04</span><strong>${['Зачем?','Как?','Что узнали?','Что дальше?'][active]}</strong><div class="ll-pitch-rule"></div><p>${['Проблема + аудитория','Решение + обоснование','Тестирование + метрики','Итерации + развитие'][active]}</p></div><div class="ll-pitch-timeline">${['Проблема','Решение','Проверка','Дальше'].map((s,i)=>`<span class="${i<=active?'is-highlighted':''}">${s}</span>`).join('')}</div>`;
    return '';
  }

  function init(root) {
    const id = Number(root.dataset.lessonLab);
    const lesson = lessons[id];
    if (!lesson) return;
    const prefix = root.dataset.pathPrefix || '';
    let active = 0;
    let questionIndex = 0;
    const visited = new Set([0]);
    const answered = new Set();
    let attempt = null;
    root.innerHTML = `<div class="ll-heading"><div><span class="ll-eyebrow">Лекция ${String(id).padStart(2,'0')} / интерактив</span><h2>${lesson.title}</h2></div><span class="ll-reward">2 задания · 20 баллов</span></div>
      ${lesson.scene ? `<div class="ll-explorer"><div class="ll-explorer-nav"><p>Выбери элемент — посмотри, как он работает.</p><div class="ll-steps" role="group" aria-label="Разделы инфографики">${lesson.steps.map((step,i)=>`<button type="button" data-step="${i}" aria-pressed="${i===0}" aria-controls="lesson-diagram"><span>0${i+1}</span>${step[0]}<i aria-hidden="true"></i></button>`).join('')}</div><p class="ll-explored"></p><a href="#lecture-theory">Разобрать в теории</a></div><div class="ll-explorer-body"><div class="ll-canvas" id="lesson-diagram"></div><div class="ll-explanation" aria-live="polite" aria-atomic="true"></div></div></div>` : '<p class="ll-bridge">Исследуй интерактивную схему выше, затем проверь ключевые идеи этой лекции.</p>'}
      <div class="ll-quest" aria-labelledby="quest-title"><div class="ll-quest-top"><span class="ll-eyebrow">Проверь решение</span><span data-quest-count></span></div><div data-question></div><p class="ll-feedback" role="status" aria-live="polite" aria-atomic="true"></p><div class="ll-quest-bottom"><a href="#lecture-theory">Подсмотреть в лекции</a><button type="button" class="ll-primary" data-continue hidden>Следующее задание</button></div></div><p class="ll-save-note"></p>`;
    function renderExplorer() {
      if (!lesson.scene) return;
      root.querySelectorAll('[data-step]').forEach(button => {
        const n = Number(button.dataset.step);
        button.setAttribute('aria-pressed', n === active);
        button.classList.toggle('is-visited', visited.has(n));
      });
      root.querySelector('.ll-explored').textContent = `Исследовано ${visited.size} из ${lesson.steps.length} элементов`;
      root.querySelector('.ll-canvas').innerHTML = graphic(lesson.scene, active);
      root.querySelector('.ll-explanation').innerHTML = `<h3>${lesson.steps[active][1]}</h3><p>${lesson.steps[active][2]}</p>`;
    }
    function saveNote() {
      root.querySelector('.ll-save-note').textContent = persistent ? `В этой лекции сохранено ${done(id)*10} из 20 баллов. Повторение не увеличивает счёт.` : 'Хранилище браузера недоступно. Можно проходить задания, но после закрытия страницы результат не сохранится.';
    }
    function renderQuestion(focus = false) {
      attempt = null;
      const [question, choices] = lesson.quiz[questionIndex];
      root.querySelector('[data-quest-count]').textContent = `Задание ${questionIndex+1} из 2`;
      root.querySelector('[data-question]').innerHTML = `<h3 id="quest-title" tabindex="-1">${escape(question)}</h3><div class="ll-choices" role="group" aria-label="Варианты ответа">${choices.map((choice,i)=>`<button type="button" data-choice="${i}" aria-pressed="false"><span>${String.fromCharCode(65+i)}</span>${escape(choice)}</button>`).join('')}</div>`;
      root.querySelector('.ll-feedback').textContent = 'Выбери ответ. Ошибка — повод разобраться, баллы не теряются.';
      root.querySelector('.ll-feedback').removeAttribute('data-correct');
      root.querySelector('[data-continue]').hidden = true;
      if (focus) root.querySelector('#quest-title').focus();
      saveNote();
    }
    function results() {
      root.querySelector('[data-quest-count]').textContent = '2 из 2 · практика пройдена';
      root.querySelector('[data-question]').innerHTML = `<div class="ll-achievement"><svg viewBox="0 0 80 80" aria-hidden="true"><path d="M40 4L70 20V54L40 76L10 54V20Z"/><path class="ll-check" d="M25 39L35 49L56 28"/></svg><div><span>Твой значок</span><h3 id="quest-title" tabindex="-1">${lesson.badge}</h3><p>Два решения разобраны. Сохранено 20 баллов.</p></div></div><div class="ll-result-actions"><button class="ll-secondary" type="button" data-replay>Повторить задания</button><a class="ll-primary" href="${id<16?`lecture-${String(id+1).padStart(2,'0')}.html`:`${prefix}index.html`}">${id<16?'К следующей лекции':'К карте курса'}</a></div>`;
      root.querySelector('.ll-feedback').textContent = 'Теперь примени идеи в практическом задании ниже: значок отражает прохождение этих двух вопросов, а не оценку всего проекта.';
      root.querySelector('[data-continue]').hidden = true;
      root.querySelector('#quest-title').focus();
      saveNote();
    }
    root.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-step')) { active=Number(button.dataset.step); visited.add(active); renderExplorer(); }
      if (button.hasAttribute('data-event-demo')) { button.textContent='Готово!'; root.querySelector('[data-event-status]').textContent='Клик обработан: изменилось textContent кнопки.'; }
      if (button.hasAttribute('data-choice') && !answered.has(questionIndex)) {
        attempt = Number(button.dataset.choice);
        const question = lesson.quiz[questionIndex];
        const correct = attempt === question[2];
        root.querySelectorAll('[data-choice]').forEach(option => { option.setAttribute('aria-pressed', Number(option.dataset.choice)===attempt); });
        const feedback = root.querySelector('.ll-feedback');
        feedback.dataset.correct=String(correct);
        if (correct) {
          const wasEarned = saved[id]?.[questionIndex] === true;
          saved[id] ||= [false,false]; saved[id][questionIndex]=true;
          answered.add(questionIndex); persist();
          feedback.textContent = `${wasEarned?'Верно. Ответ закреплён.':'Верно! +10 баллов.'} ${question[3]}`;
          root.querySelectorAll('[data-choice]').forEach(option => { option.disabled=true; });
          const next = root.querySelector('[data-continue]');
          next.textContent = questionIndex===1?'Получить значок':'Следующее задание'; next.hidden=false;
        } else feedback.textContent = `Пока не совсем. ${question[3]} Попробуй ещё раз.`;
        saveNote();
      }
      if (button.hasAttribute('data-continue') && answered.has(questionIndex)) {
        if (questionIndex===1) results(); else {questionIndex++; renderQuestion(true);}
      }
      if (button.hasAttribute('data-replay')) {questionIndex=0; answered.clear(); renderQuestion(true);}
    });
    root.addEventListener('input', event => {
      if (event.target.matches('[data-padding]')) {
        const value=Number(event.target.value);
        root.querySelector('.ll-padding').style.padding=`${value}px`;
        root.querySelector('[data-padding-value]').textContent=`${value}px`;
        root.querySelector('.ll-code code').textContent=`box-sizing: border-box;\nwidth: 200px; padding: ${value}px;`;
      }
    });
    renderExplorer(); renderQuestion();
  }
  document.querySelectorAll('[data-lesson-lab]').forEach(init);
  updateDashboard();
  window.addEventListener('storage', event => {
    if (event.key !== storageKey) return;
    const latest = readProgress();
    for (const id of Object.keys(lessons)) saved[id] = lessons[id].quiz.map((_, i) => latest?.[id]?.[i] === true);
    updateDashboard();
  });
})();

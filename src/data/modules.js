// Вся программа обучения. Это просто данные: массив модулей,
// в каждом модуле массив уроков. Компоненты только отображают их.
//
// Поля урока:
//   id        — уникальная строка, по ней хранится прогресс (не меняй после старта!)
//   title     — название
//   why       — «зачем знать, если можно спросить Claude»
//   learn     — ссылки на материалы: { title, url }
//   task      — практическое задание
//   (упражнения урока лежат отдельно, в practice.js, по тому же id)
//   inApp     — где это видно в коде самого приложения (необязательно)

const LJ = 'https://learn.javascript.ru'
const MDN = 'https://developer.mozilla.org/ru/docs'
const REACT = 'https://react.dev/learn'

export const modules = [
  {
    id: 'm0',
    num: 0,
    title: 'Старт: как работает веб',
    hours: 4,
    why: 'Без картины «браузер → запрос → сервер → HTML → рендер» ты не поймёшь, где искать ошибку и что спрашивать.',
    appStep: 'Идея и список экранов на бумаге',
    lessons: [
      {
        id: 'm0-web',
        title: 'Что происходит, когда открываешь сайт',
        why: 'Когда «ничего не работает», первый вопрос: на каком шаге сломалось. DNS, сеть, сервер, HTML, CSS, JS — у каждого свои симптомы. Claude не видит твой экран, ему нужен точный симптом.',
        learn: [
          { title: 'MDN: Как работает веб', url: `${MDN}/Learn_web_development/Getting_started/Web_standards/How_the_web_works` },
          { title: 'learn.javascript.ru: Введение', url: `${LJ}/intro` },
        ],
        task: 'Открой любой сайт с инструментами разработчика (на компьютере F12, на iPhone через «Веб-инспектор» Safari или через StackBlitz). Во вкладке Network найди 5 запросов и запиши: что это за файл (HTML, CSS, JS, картинка) и сколько он грузился.',
      },
      {
        id: 'm0-tools',
        title: 'Рабочее место: редактор, браузер, DevTools',
        why: 'Claude скажет «посмотри в консоль» или «проверь вкладку Network». Если ты не знаешь, где это, ты не сможешь дать ему нужные данные, и он будет гадать.',
        learn: [
          { title: 'StackBlitz: редактор в браузере', url: 'https://stackblitz.com' },
          { title: 'GitHub Codespaces', url: 'https://github.com/features/codespaces' },
        ],
        task: 'Выбери, где будешь писать код (StackBlitz, Codespaces или ПК). Создай там проект с одной страницей «Привет», открой её и найди консоль.',
      },
      {
        id: 'm0-claude',
        title: 'Как учиться, когда есть Claude',
        why: 'Claude пишет код быстрее тебя, но отвечаешь за код ты. Знания нужны, чтобы понять, проверить и починить то, что принёс Claude. Четыре причины: проверка, точный вопрос, отладка, собеседование.',
        learn: [],
        task: 'Запиши свои правила работы с Claude. Начни с этих: 15 минут сам, потом Claude. Проси подсказку, а не решение. Принёс код — объясни его своими словами. Раз в модуль задача полностью без Claude.',
      },
    ],
  },
  {
    id: 'm1',
    num: 1,
    title: 'Git и GitHub',
    hours: 8,
    why: 'Git — это страховка и история твоих решений. Claude может сломать файл, Git вернёт. Работодатель смотрит GitHub раньше резюме.',
    appStep: 'Репозиторий, README, первый коммит',
    lessons: [
      {
        id: 'm1-why',
        title: 'Зачем контроль версий',
        why: 'Без Git любой эксперимент опасен: сломал — не вернёшь. С Git можно смело пробовать то, что предложил Claude, и откатиться за секунду.',
        learn: [
          { title: 'Pro Git (рус.): О контроле версий', url: 'https://git-scm.com/book/ru/v2' },
        ],
        task: 'Создай репозиторий на GitHub, добавь README с целью: чему учишься и что строишь. Сделай первый коммит.',
      },
      {
        id: 'm1-commits',
        title: 'Хорошие коммиты',
        why: 'История коммитов — это дневник решений. Через месяц ты (или работодатель) будешь читать её, чтобы понять, почему код такой.',
        learn: [
          { title: 'Pro Git: Основы Git', url: 'https://git-scm.com/book/ru/v2/Основы-Git-Запись-изменений-в-репозиторий' },
        ],
        task: 'Сделай 3 маленьких коммита с понятными сообщениями. Посмотри историю (git log или вкладка Commits на GitHub).',
      },
      {
        id: 'm1-branches',
        title: 'Ветки и pull request',
        why: 'Так работают все команды: каждая задача в своей ветке, потом ревью. На собеседовании спросят, как ты работал с PR.',
        learn: [
          { title: 'Pro Git: Ветвление', url: 'https://git-scm.com/book/ru/v2/Ветвление-в-Git-О-ветвлении-в-двух-словах' },
          { title: 'GitHub Docs: Pull requests', url: 'https://docs.github.com/ru/pull-requests' },
        ],
        task: 'Создай ветку, измени README, открой pull request и смёрджи его сам.',
      },
      {
        id: 'm1-undo',
        title: 'Когда всё сломалось',
        why: 'Claude переписал пять файлов, и приложение не запускается. Без git diff и git restore ты будешь вручную вспоминать, что было.',
        learn: [
          { title: 'Pro Git: Отмена изменений', url: 'https://git-scm.com/book/ru/v2/Основы-Git-Операции-отмены' },
        ],
        task: 'Специально сломай файл, посмотри изменения через git diff и верни его через git restore.',
      },
    ],
  },
  {
    id: 'm2',
    num: 2,
    title: 'HTML и семантика',
    hours: 14,
    why: 'Claude часто выдаёт «див-суп». Семантика — это доступность, SEO и понятный код. Проверить это можешь только ты.',
    appStep: 'Статичные экраны: список уроков, урок',
    lessons: [
      {
        id: 'm2-structure',
        title: 'Структура документа',
        why: 'Без одной строки meta viewport сайт на iPhone выглядит как уменьшенная десктопная версия. Такие мелочи Claude иногда пропускает, а заметить их можешь только ты.',
        learn: [
          { title: 'MDN: Что такое head', url: `${MDN}/Learn_web_development/Core/Structuring_content/Webpage_metadata` },
        ],
        task: 'Создай пустую страницу с doctype, lang, charset, viewport и title. Убери viewport и открой на iPhone: что изменилось?',
        inApp: 'index.html',
      },
      {
        id: 'm2-semantic',
        title: 'Семантические теги',
        why: 'header, main, nav, article — это не украшение. По ним скринридер, поисковик и другой разработчик понимают, что где. div говорит только «тут что-то есть».',
        learn: [
          { title: 'MDN: Семантика в HTML', url: `${MDN}/Glossary/Semantics` },
        ],
        task: 'Сверстай экран списка уроков без CSS, только семантическими тегами.',
        inApp: 'src/pages/LessonPage.jsx',
      },
      {
        id: 'm2-forms',
        title: 'Кнопки, ссылки и формы',
        why: 'Кнопка, сделанная из div, не нажимается с клавиатуры и не читается скринридером. Это частая ошибка, которую сложно увидеть глазами.',
        learn: [
          { title: 'MDN: Формы', url: `${MDN}/Learn_web_development/Extensions/Forms` },
        ],
        task: 'Сверстай экран урока с формой ответа: label и textarea для вопроса, кнопка «Пройдено».',
      },
      {
        id: 'm2-a11y',
        title: 'Доступность',
        why: 'Доступность проверяют на собеседованиях и в ревью. Claude пишет alt и aria по шаблону, но правильно ли — решаешь ты.',
        learn: [
          { title: 'MDN: Доступность', url: `${MDN}/Learn_web_development/Core/Accessibility` },
        ],
        task: 'Включи VoiceOver на iPhone (Настройки → Универсальный доступ) и пройди свои два экрана. Запиши, что было непонятно.',
      },
    ],
  },
  {
    id: 'm3',
    num: 3,
    title: 'CSS: Flexbox, Grid, адаптив',
    hours: 30,
    why: 'Вёрстка ломается чаще всего, и Claude правит её методом тыка. Ты должен понимать поток, блочную модель и Flexbox/Grid, чтобы видеть причину.',
    appStep: 'Вёрстка под iPhone, тёмная тема',
    lessons: [
      {
        id: 'm3-cascade',
        title: 'Каскад и специфичность',
        why: '«Стиль не применяется» — самый частый вопрос новичка. Ответ всегда в каскаде, и DevTools показывает его, если знаешь, куда смотреть.',
        learn: [
          { title: 'MDN: Каскад и наследование', url: `${MDN}/Learn_web_development/Core/Styling_basics/Handling_conflicts` },
        ],
        task: 'Напиши два правила для одного элемента, которые конфликтуют. Найди в DevTools перечёркнутое свойство и объясни, почему победило другое.',
      },
      {
        id: 'm3-box',
        title: 'Блочная модель и поток',
        why: 'Половина багов вёрстки — это padding плюс width больше экрана. Если понимаешь блочную модель, видишь причину сразу.',
        learn: [
          { title: 'MDN: Блочная модель', url: `${MDN}/Learn_web_development/Core/Styling_basics/Box_model` },
        ],
        task: 'Сделай карточку урока с width: 100%, padding и border. Сравни с box-sizing: border-box и без него.',
      },
      {
        id: 'm3-flex',
        title: 'Flexbox',
        why: 'Flexbox есть в каждом проекте. Claude напишет его, но когда элемент сжимается или вылезает, нужно знать flex-shrink и min-width.',
        learn: [
          { title: 'MDN: Основы Flexbox', url: `${MDN}/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox` },
          { title: 'Flexbox Froggy (игра)', url: 'https://flexboxfroggy.com/#ru' },
        ],
        task: 'Сверстай шапку урока: заголовок слева, кнопка справа. Сделай длинный заголовок и почини переполнение.',
        inApp: 'src/index.css (.topbar)',
      },
      {
        id: 'm3-grid',
        title: 'Grid',
        why: 'Grid решает двумерную раскладку одной строкой. Без него получаются хрупкие конструкции из вложенных flex.',
        learn: [
          { title: 'MDN: Основы Grid', url: `${MDN}/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout` },
          { title: 'Grid Garden (игра)', url: 'https://cssgridgarden.com/#ru' },
        ],
        task: 'Сделай сетку модулей: 1 колонка на телефоне, 2–3 на широком экране, без media queries (подсказка: auto-fill и minmax).',
        inApp: 'src/index.css (.grid)',
      },
      {
        id: 'm3-adaptive',
        title: 'Адаптив и mobile-first',
        why: 'Ты пишешь под iPhone, работодатель проверит на десктопе. Адаптив — обязательный навык junior.',
        learn: [
          { title: 'MDN: Адаптивный дизайн', url: `${MDN}/Learn_web_development/Core/CSS_layout/Responsive_Design` },
        ],
        task: 'Сверстай экран урока mobile-first: сначала стили для телефона, потом media query для ширины от 768px.',
      },
      {
        id: 'm3-vars',
        title: 'CSS-переменные и тёмная тема',
        why: 'Цвета, разбросанные по 40 местам, не поменяешь. Переменные — это порядок, который нужен и тебе, и Claude.',
        learn: [
          { title: 'MDN: CSS-переменные', url: `${MDN}/Web/CSS/Using_CSS_custom_properties` },
          { title: 'MDN: prefers-color-scheme', url: `${MDN}/Web/CSS/@media/prefers-color-scheme` },
        ],
        task: 'Вынеси все цвета в переменные и сделай тёмную тему через prefers-color-scheme.',
        inApp: 'src/index.css (:root)',
      },
    ],
  },
  {
    id: 'm4',
    num: 4,
    title: 'JavaScript: основы',
    hours: 40,
    why: 'JS — это логика. Здесь ошибки Claude самые дорогие: код работает, но не так. Без основ ты не прочитаешь ни один ответ.',
    appStep: 'Данные уроков как массив объектов',
    lessons: [
      {
        id: 'm4-vars',
        title: 'Переменные и типы',
        why: 'Половина «странных» багов — это не тот тип: строка вместо числа, undefined вместо объекта.',
        learn: [
          { title: 'Переменные', url: `${LJ}/variables` },
          { title: 'Типы данных', url: `${LJ}/types` },
        ],
        task: 'Реши задачи в конце обеих глав на learn.javascript.ru без Claude.',
      },
      {
        id: 'm4-compare',
        title: 'Сравнение и приведение типов',
        why: 'Нестрогое сравнение даёт результаты, которые невозможно угадать. Claude может написать == по привычке, а ты должен это заметить.',
        learn: [
          { title: 'Операторы сравнения', url: `${LJ}/comparison` },
          { title: 'Логические операторы', url: `${LJ}/logical-operators` },
        ],
        task: 'Составь таблицу из 6 сравнений с == и ===, сначала предскажи результат, потом проверь в консоли.',
      },
      {
        id: 'm4-functions',
        title: 'Функции',
        why: 'Функция — главный инструмент разделения кода. Понимаешь функции — понимаешь, как устроен любой код от Claude.',
        learn: [
          { title: 'Функции', url: `${LJ}/function-basics` },
          { title: 'Стрелочные функции', url: `${LJ}/arrow-functions-basics` },
        ],
        task: 'Напиши функцию countDone(lessonIds, progress), которая считает, сколько уроков из списка отмечено пройденными.',
        inApp: 'src/lib/progress.js',
      },
      {
        id: 'm4-objects',
        title: 'Объекты и массивы',
        why: 'Любые данные в приложении — это объекты и массивы. Если структура данных неудачная, код вокруг неё будет страдать.',
        learn: [
          { title: 'Объекты', url: `${LJ}/object` },
          { title: 'Массивы', url: `${LJ}/array` },
        ],
        task: 'Опиши 3 урока как массив объектов в файле lessons.js.',
        inApp: 'src/data/modules.js',
      },
      {
        id: 'm4-array-methods',
        title: 'Методы массивов',
        why: 'map, filter, find, reduce есть в каждом React-компоненте. Claude ими пользуется постоянно, и читать их нужно бегло.',
        learn: [
          { title: 'Методы массивов', url: `${LJ}/array-methods` },
        ],
        task: 'Напиши функцию, которая находит первый непройденный урок во всей программе.',
        inApp: 'src/lib/progress.js (findNextLesson)',
      },
      {
        id: 'm4-scope',
        title: 'Область видимости и замыкания',
        why: 'На замыканиях держатся хуки React. Без них не поймёшь, почему в обработчике «старое» значение состояния.',
        learn: [
          { title: 'Замыкания', url: `${LJ}/closure` },
        ],
        task: 'Напиши функцию makeCounter(), которая возвращает функцию-счётчик. Объясни своими словами, где хранится число.',
      },
      {
        id: 'm4-debug',
        title: 'Ошибки и отладка',
        why: 'Текст ошибки — это половина ответа. Кто читает ошибку, тот задаёт Claude точный вопрос и получает точный ответ.',
        learn: [
          { title: 'Отладка в браузере', url: `${LJ}/debugging-chrome` },
          { title: 'try...catch', url: `${LJ}/try-catch` },
        ],
        task: 'Специально сломай функцию из прошлых уроков, найди ошибку через debugger и пошаговое выполнение.',
      },
    ],
  },
  {
    id: 'm5',
    num: 5,
    title: 'JS в браузере: DOM, события, fetch',
    hours: 30,
    why: 'DOM, события, асинхронность и fetch — то, на чём держится React. Без них React выглядит магией, а магию не отладишь.',
    appStep: 'Рабочее приложение на чистом JS',
    lessons: [
      {
        id: 'm5-dom',
        title: 'DOM',
        why: 'React меняет DOM за тебя. Но когда что-то отображается не так, проверяешь ты в DOM.',
        learn: [
          { title: 'Документ', url: `${LJ}/document` },
        ],
        task: 'Отрисуй список уроков из массива через createElement и textContent.',
      },
      {
        id: 'm5-events',
        title: 'События',
        why: 'Любое действие пользователя — событие. Понимание всплытия объясняет кучу «почему кликнулось два раза».',
        learn: [
          { title: 'Введение в события', url: `${LJ}/introduction-browser-events` },
          { title: 'Делегирование событий', url: `${LJ}/event-delegation` },
        ],
        task: 'Сделай кнопку «Пройдено» у каждого урока через один обработчик на списке (делегирование).',
      },
      {
        id: 'm5-storage',
        title: 'localStorage и JSON',
        why: 'Это первый способ хранить данные без сервера. И первый источник багов: строка вместо объекта, данные пропали.',
        learn: [
          { title: 'localStorage', url: `${LJ}/localstorage` },
          { title: 'JSON', url: `${LJ}/json` },
        ],
        task: 'Сохрани прогресс в localStorage, перезагрузи страницу и восстанови его.',
        inApp: 'src/lib/storage.js',
      },
      {
        id: 'm5-async',
        title: 'Асинхронность: промисы и async/await',
        why: 'Асинхронность — главный источник «ничего не пришло». Claude напишет async, а ты должен видеть, где забыт await.',
        learn: [
          { title: 'Промисы', url: `${LJ}/promise-basics` },
          { title: 'async/await', url: `${LJ}/async-await` },
          { title: 'Событийный цикл', url: `${LJ}/event-loop` },
        ],
        task: 'Напиши функцию wait(ms), которая возвращает промис, и используй её с await.',
      },
      {
        id: 'm5-fetch',
        title: 'fetch и состояния загрузки',
        why: 'Почти каждое приложение ходит в сеть. Пользователь видит не данные, а состояния: загрузка, ошибка, пусто, готово.',
        learn: [
          { title: 'Fetch', url: `${LJ}/fetch` },
        ],
        task: 'Вынеси уроки в lessons.json и загрузи через fetch. Покажи «Загрузка…» и сообщение об ошибке.',
      },
      {
        id: 'm5-modules',
        title: 'Модули: import и export',
        why: 'Код от Claude приходит частями по файлам. Нужно понимать, что откуда импортируется и почему.',
        learn: [
          { title: 'Модули', url: `${LJ}/modules-intro` },
        ],
        task: 'Раздели приложение на файлы: данные, хранение, отрисовка. Сделай первую ветку и PR со своим разбиением.',
      },
    ],
  },
  {
    id: 'm6',
    num: 6,
    title: 'Инструменты: npm, Vite, деплой',
    hours: 8,
    why: 'Claude скажет «запусти npm install», а ты должен понимать, что это, откуда берутся зависимости и почему сборка упала.',
    appStep: 'Сайт на GitHub Pages',
    lessons: [
      {
        id: 'm6-npm',
        title: 'npm и зависимости',
        why: 'Каждая зависимость — чужой код в твоём проекте. Claude легко предложит библиотеку, а решать, нужна ли она, тебе.',
        learn: [
          { title: 'npm Docs: About packages', url: 'https://docs.npmjs.com/about-packages-and-modules' },
        ],
        task: 'Открой package.json этого приложения и объясни каждую зависимость: зачем она тут.',
        inApp: 'package.json',
      },
      {
        id: 'm6-vite',
        title: 'Vite и сборка',
        why: 'Сборщик превращает твои файлы в то, что быстро грузится. Когда сборка падает, нужно понимать, на каком шаге.',
        learn: [
          { title: 'Vite: Getting Started', url: 'https://vite.dev/guide/' },
        ],
        task: 'Перенеси свою версию на чистом JS в проект Vite. Запусти npm run dev и npm run build, посмотри папку dist.',
        inApp: 'vite.config.js',
      },
      {
        id: 'm6-deploy',
        title: 'Деплой на GitHub Pages',
        why: 'Проект, который нельзя открыть по ссылке, для работодателя не существует.',
        learn: [
          { title: 'Vite: Deploying a Static Site', url: 'https://vite.dev/guide/static-deploy.html' },
        ],
        task: 'Настрой GitHub Actions, чтобы каждый push в main публиковал сайт на GitHub Pages.',
        inApp: '.github/workflows/deploy.yml',
      },
      {
        id: 'm6-lint',
        title: 'Линтер и форматтер',
        why: 'Линтер ловит часть ошибок Claude до запуска. Форматтер убирает споры о стиле.',
        learn: [
          { title: 'Oxlint', url: 'https://oxc.rs/docs/guide/usage/linter' },
        ],
        task: 'Запусти npm run lint и почини всё, что он нашёл. Для каждой ошибки запиши, чем она опасна.',
      },
    ],
  },
  {
    id: 'm7',
    num: 7,
    title: 'React',
    hours: 45,
    why: 'Основной стек вакансий junior frontend. Claude пишет React бойко, но с типичными ошибками: лишний useEffect, неверные ключи, состояние не там.',
    appStep: 'Переписать приложение на React',
    lessons: [
      {
        id: 'm7-components',
        title: 'Компоненты и JSX',
        why: 'Компонент — единица мышления в React. Умение разбить экран на компоненты важнее синтаксиса.',
        learn: [
          { title: 'Your First Component', url: `${REACT}/your-first-component` },
          { title: 'Writing Markup with JSX', url: `${REACT}/writing-markup-with-jsx` },
        ],
        task: 'Нарисуй на бумаге экран урока и обведи компоненты. Сравни с тем, как это сделано в приложении.',
        inApp: 'src/pages/LessonPage.jsx',
      },
      {
        id: 'm7-state',
        title: 'Props и состояние',
        why: 'Главная ошибка — хранить в состоянии то, что можно вычислить. Отсюда рассинхрон и баги.',
        learn: [
          { title: 'Passing Props', url: `${REACT}/passing-props-to-a-component` },
          { title: 'State: A Component\'s Memory', url: `${REACT}/state-a-components-memory` },
          { title: 'Choosing the State Structure', url: `${REACT}/choosing-the-state-structure` },
        ],
        task: 'Найди в этом приложении все useState. Для каждого объясни, почему это состояние, а не вычисление.',
      },
      {
        id: 'm7-lists',
        title: 'Списки и ключи',
        why: 'Неправильный key даёт баги, которые проявляются только при удалении или сортировке. Claude часто ставит index.',
        learn: [
          { title: 'Rendering Lists', url: `${REACT}/rendering-lists` },
        ],
        task: 'Найди в коде все .map() в JSX и проверь, что ключи стабильные.',
      },
      {
        id: 'm7-sharing',
        title: 'Общее состояние и контекст',
        why: 'Где живёт состояние — главное архитектурное решение в React. От него зависит, сколько кода и багов будет.',
        learn: [
          { title: 'Sharing State Between Components', url: `${REACT}/sharing-state-between-components` },
          { title: 'Passing Data Deeply with Context', url: `${REACT}/passing-data-deeply-with-context` },
        ],
        task: 'Разберись, как прогресс попадает и в список, и в урок. Нарисуй схему.',
        inApp: 'src/hooks/useProgress.jsx',
      },
      {
        id: 'm7-effects',
        title: 'useEffect: когда нужен, а когда нет',
        why: 'Лишний useEffect — самая частая ошибка в коде от Claude. Это лишние рендеры и гонки данных.',
        learn: [
          { title: 'You Might Not Need an Effect', url: `${REACT}/you-might-not-need-an-effect` },
          { title: 'Synchronizing with Effects', url: `${REACT}/synchronizing-with-effects` },
        ],
        task: 'Найди в приложении все useEffect и объясни, с какой внешней системой каждый синхронизируется.',
        inApp: 'src/hooks/useProgress.jsx',
      },
      {
        id: 'm7-hooks',
        title: 'Кастомные хуки',
        why: 'Хук прячет логику от компонентов. Компонент говорит «что», хук знает «как».',
        learn: [
          { title: 'Reusing Logic with Custom Hooks', url: `${REACT}/reusing-logic-with-custom-hooks` },
        ],
        task: 'Прочитай useProgress и useHashRoute. Объясни своими словами, что каждый делает и что возвращает.',
        inApp: 'src/hooks/',
      },
      {
        id: 'm7-forms',
        title: 'Формы и управляемые поля',
        why: 'Формы есть везде. Управляемое поле — это когда значение живёт в состоянии, а не в DOM.',
        learn: [
          { title: 'Reacting to Input with State', url: `${REACT}/reacting-to-input-with-state` },
        ],
        task: 'Посмотри, как в концептуальном вопросе выбранный вариант живёт в состоянии, а не в DOM. Добавь в любой экран поле поиска по урокам как управляемое поле.',
        inApp: 'src/components/ConceptQuestion.jsx',
      },
      {
        id: 'm7-routing',
        title: 'Навигация между экранами',
        why: 'URL — часть интерфейса: по нему можно вернуться назад или поделиться. Тут роутер маленький и самописный, чтобы было видно, как это работает.',
        learn: [
          { title: 'MDN: hashchange', url: `${MDN}/Web/API/Window/hashchange_event` },
          { title: 'React Router', url: 'https://reactrouter.com' },
        ],
        task: 'Разберись в useHashRoute. Подумай, что изменится, если перейти на React Router.',
        inApp: 'src/hooks/useHashRoute.js',
      },
    ],
  },
  {
    id: 'm8',
    num: 8,
    title: 'PWA и офлайн',
    hours: 20,
    why: 'Это мост к App Store без Mac. Плюс отдельная тема для кейса: офлайн, кэширование, установка.',
    appStep: 'Установка на iPhone, работа без сети',
    lessons: [
      {
        id: 'm8-manifest',
        title: 'Manifest и установка на iPhone',
        why: 'Manifest решает, как приложение выглядит на экране «Домой»: иконка, название, без адресной строки.',
        learn: [
          { title: 'web.dev: Learn PWA', url: 'https://web.dev/learn/pwa/' },
          { title: 'MDN: Web app manifest', url: `${MDN}/Web/Progressive_web_apps/Manifest` },
        ],
        task: 'Установи это приложение на iPhone: Safari → «Поделиться» → «На экран Домой». Найди в коде, откуда взялись иконка и название.',
        inApp: 'vite.config.js (manifest)',
      },
      {
        id: 'm8-sw',
        title: 'Service worker и кэш',
        why: 'Service worker — посредник между приложением и сетью. Он решает, что брать из кэша, а что из сети.',
        learn: [
          { title: 'MDN: Service Worker API', url: `${MDN}/Web/API/Service_Worker_API` },
          { title: 'vite-plugin-pwa', url: 'https://vite-pwa-org.netlify.app/guide/' },
        ],
        task: 'Включи авиарежим и открой приложение с экрана «Домой». Что работает, а что нет?',
      },
      {
        id: 'm8-updates',
        title: 'Обновления и данные пользователя',
        why: 'Ты выкатываешь новую версию, а у пользователя в кэше старая. И его прогресс не должен пропасть.',
        learn: [
          { title: 'MDN: Storage quotas', url: `${MDN}/Web/API/Storage_API/Storage_quotas_and_eviction_criteria` },
        ],
        task: 'Сделай экспорт прогресса в JSON (в приложении уже есть, найди как сделано) и проверь импорт обратно.',
        inApp: 'src/pages/DataPage.jsx',
      },
    ],
  },
  {
    id: 'm9',
    num: 9,
    title: 'TypeScript, тесты, подготовка к работе',
    hours: 50,
    why: 'TS ловит ошибки Claude до запуска. Тесты доказывают, что код работает. Подготовка — чтобы рассказать про проект словами, а не ссылкой.',
    appStep: 'Типы, тесты, кейс-описание, резюме',
    lessons: [
      {
        id: 'm9-ts',
        title: 'TypeScript',
        why: 'Большинство вакансий junior уже с TS. Типы — это ещё и документация: видно, что функция ждёт и что вернёт.',
        learn: [
          { title: 'TS for JS Programmers', url: 'https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html' },
        ],
        task: 'Опиши тип Lesson и Module и переведи src/data и src/lib на TypeScript.',
      },
      {
        id: 'm9-tests',
        title: 'Тесты на Vitest',
        why: 'Тест — доказательство, что код Claude делает то, что нужно, и не сломается при следующей правке.',
        learn: [
          { title: 'Vitest: Getting Started', url: 'https://vitest.dev/guide/' },
        ],
        task: 'Напиши тесты на функции из src/lib/progress.js.',
        inApp: 'src/lib/progress.js',
      },
      {
        id: 'm9-review',
        title: 'Ревью кода от Claude',
        why: 'На работе ты будешь больше читать код, чем писать. Ревью — навык, который отличает разработчика от оператора промптов.',
        learn: [],
        task: 'Попроси Claude написать фичу (например, поиск по урокам), а потом сделай ревью: найди минимум 3 замечания.',
      },
      {
        id: 'm9-case',
        title: 'Кейс в портфолио',
        why: 'Ссылка на репозиторий — не кейс. Кейс — это история: проблема, решения, причины, что сделал бы иначе.',
        learn: [],
        task: 'Напиши описание кейса для этого приложения: проблема, 3 ключевых решения и почему, что сделал бы иначе.',
      },
      {
        id: 'm9-interview',
        title: 'Подготовка к собеседованию',
        why: 'На собеседовании спросят «почему так», а не «что сгенерировал». Объяснять решения вслух надо тренировать.',
        learn: [],
        task: 'Ответь вслух на 10 вопросов по своему проекту. Запиши на диктофон и послушай.',
      },
    ],
  },
]

// Плоский список всех уроков в порядке прохождения. Вычисляется один раз.
export const allLessons = modules.flatMap((m) =>
  m.lessons.map((l) => ({ ...l, moduleId: m.id })),
)

export function findModule(id) {
  return modules.find((m) => m.id === id)
}

export function findLesson(id) {
  return allLessons.find((l) => l.id === id)
}

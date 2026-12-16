// Курс «Веб и инструменты». Здесь — состав курса и описание уроков.
// Сами уроки — статьи с вопросами — лежат в web.articles-*.js и подмешиваются по id.
// id урока не меняй: по нему хранится прогресс.

import articles1 from './web.articles-1.js'
import articles2 from './web.articles-2.js'
import articles3 from './web.articles-3.js'

const articles = { ...articles1, ...articles2, ...articles3 }

const course = {
  id: 'web',
  title: 'Веб и инструменты',
  short: 'Веб',
  color: '#005BFF',
  scene: 'web',
  tagline: 'Как сайт попадает с сервера на экран и чем ты будешь работать каждый день.',
  why: 'Без картины «браузер → запрос → сервер → HTML → рендер» ты не поймёшь, где искать ошибку и что спрашивать. А без инструментов не сможешь даже поставить зависимости и запустить проект.',
  appStep: 'Идея приложения, рабочее место, сайт на GitHub Pages',
  sections: [
    {
      title: 'Как устроен веб',
      lessons: [
        {
          id: 'm0-web',
          title: 'Что происходит, когда открываешь сайт',
          why: 'Когда «ничего не работает», первый вопрос: на каком шаге сломалось. DNS, сеть, сервер, HTML, CSS, JS — у каждого свои симптомы, и по симптому видно, куда смотреть.',
          learn: [
            { title: 'MDN: Как работает веб', url: 'https://developer.mozilla.org/ru/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works' },
            { title: 'learn.javascript.ru: Введение', url: 'https://learn.javascript.ru/intro' },
          ],
          task: 'Открой любой сайт с инструментами разработчика (на компьютере F12, на iPhone — «Веб-инспектор» Safari или StackBlitz). Во вкладке Network выбери 5 запросов и для каждого запиши тип файла (HTML, CSS, JS, картинка) и время загрузки. Готово, когда в списке есть хотя бы три разных типа.',
        },
        {
          id: 'web-url',
          title: 'Адрес страницы: из чего состоит URL',
          why: 'Половина багов «не открывается» и «не та страница» — это кривой адрес: лишний слэш, забытый параметр, http вместо https. Адресная строка — первое, что стоит проверить.',
          learn: [
            { title: 'MDN: Что такое URL', url: 'https://developer.mozilla.org/ru/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL' },
          ],
          task: 'Возьми адрес любой страницы с поиском (например, поиск на маркетплейсе) и разбери его на части: протокол, домен, путь, параметры, якорь. Поменяй один параметр руками и посмотри, что изменилось.',
          inApp: 'src/hooks/useHashRoute.js',
        },
        {
          id: 'web-http',
          title: 'HTTP: запросы, методы и коды ответов',
          why: 'Когда «не грузится», в Network ты увидишь код ответа. 401, 404 и 500 — три разные проблемы с тремя разными решениями. Без этого остаётся только «ничего не работает».',
          learn: [
            { title: 'Обзор HTTP', about: 'Весь протокол на одной странице: соединения, cookie, кэш, версии HTTP.', url: 'https://developer.mozilla.org/ru/docs/Web/HTTP/Overview', min: 15 },
            { title: 'Fetch: запросы из JavaScript', about: 'Как отправить запрос из кода и проверить код ответа. Пригодится в курсе JavaScript.', url: 'https://learn.javascript.ru/fetch', min: 15 },
          ],
          task: 'Открой вкладку Network на любом сайте и найди запросы с разными методами (GET, POST) и разными кодами (200, 304, 404). Для каждого запиши: метод, код, что это значит.',
        },
        {
          id: 'web-render',
          title: 'Как браузер рисует страницу',
          why: 'Почему страница «прыгает» при загрузке, почему анимация дёргается, почему скрипт в <head> всё тормозит — ответы в том, как браузер строит DOM, считает раскладку и рисует. От этого зависят почти все советы по производительности.',
          learn: [
            { title: 'MDN: Как браузер отображает страницу', url: 'https://developer.mozilla.org/ru/docs/Web/Performance/Guides/How_browsers_work' },
            { title: 'web.dev: Critical rendering path (англ.)', url: 'https://web.dev/learn/performance/understanding-the-critical-path' },
          ],
          task: 'Запиши загрузку любой страницы во вкладке Performance в DevTools. Найди на шкале четыре этапа: загрузку HTML, разбор, раскладку (Layout) и отрисовку (Paint). Готово, когда для каждого этапа записано, сколько миллисекунд он занял.',
        },
      ],
    },
    {
      title: 'Рабочее место',
      lessons: [
        {
          id: 'm0-tools',
          title: 'Рабочее место: редактор, браузер, DevTools',
          why: '«Посмотри в консоль», «проверь вкладку Network» — первые советы при любой поломке. Если не знаешь, где это, остаётся гадать.',
          learn: [
            { title: 'StackBlitz: редактор в браузере', url: 'https://stackblitz.com' },
            { title: 'GitHub Codespaces', url: 'https://github.com/features/codespaces' },
          ],
          task: 'Выбери, где будешь писать код: StackBlitz, Codespaces или компьютер. Создай там проект с одной страницей «Привет». Готово, когда страница открывается и в консоли выполняется 2 + 2.',
        },
        {
          id: 'web-devtools',
          title: 'DevTools на практике: Elements, Console, Network',
          why: 'Поломку разбирают по данным: текст ошибки из консоли, код ответа из Network, стиль, который перебил твой, из Elements. DevTools собирает их за минуту.',
          learn: [
            { title: 'Chrome DevTools (англ.)', url: 'https://developer.chrome.com/docs/devtools/overview' },
          ],
          task: 'На этом приложении: найди в Elements карточку урока и поменяй ей цвет прямо в DevTools. В Console выполни document.title. В Network включи «Offline» и обнови страницу.',
        },
        {
          id: 'web-terminal',
          title: 'Терминал без страха',
          why: 'npm install, git status, cd — команды, которые ты будешь набирать каждый день. Важно понимать, что они делают, где выполняются и что значит красный текст.',
          learn: [
            { title: 'MDN: Командная строка', url: 'https://developer.mozilla.org/ru/docs/Learn_web_development/Getting_started/Environment_setup/Command_line' },
          ],
          task: 'Открой терминал (в Codespaces или StackBlitz он есть). Выполни: pwd, ls, mkdir test, cd test, cd .., и объясни словами, что сделала каждая команда.',
        },
        {
          id: 'm0-claude',
          title: 'Как учиться, когда есть ИИ',
          why: 'ИИ пишет код быстрее тебя, но отвечаешь за код ты. Знания нужны, чтобы понять, проверить и починить то, что принёс ИИ. Четыре причины: проверка, точный вопрос, отладка, собеседование.',
          learn: [],
          task: 'Запиши свои правила работы с ИИ. Начни с этих: 15 минут сам, потом ИИ. Проси подсказку, а не решение. Принёс код — объясни его своими словами. Раз в курс задача полностью без ИИ.',
        },
      ],
    },
    {
      title: 'Сборка и выкладка',
      lessons: [
        {
          id: 'm6-npm',
          title: 'npm и зависимости',
          why: 'Каждая зависимость — чужой код в твоём проекте. Поставить библиотеку — одна команда, а решать, нужна ли она, тебе.',
          learn: [
            { title: 'npm Docs: About packages', url: 'https://docs.npmjs.com/about-packages-and-modules' },
          ],
          task: 'Открой package.json этого приложения. Для каждой зависимости запиши одной фразой, зачем она тут, и раздели список на две части: нужно в браузере (dependencies) и нужно только при разработке (devDependencies).',
          inApp: 'package.json',
        },
        {
          id: 'm6-vite',
          title: 'Vite и сборка',
          why: 'Сборщик превращает твои файлы в то, что быстро грузится. Когда сборка падает, нужно понимать, на каком шаге.',
          learn: [
            { title: 'Vite: Getting Started', url: 'https://vite.dev/guide/' },
          ],
          task: 'Перенеси свою версию на чистом JS в проект Vite. Запусти npm run dev, потом npm run build. Готово, когда в папке dist лежат index.html и файлы с хэшем в имени, а npx vite preview показывает рабочий сайт.',
          inApp: 'vite.config.js',
        },
        {
          id: 'm6-lint',
          title: 'Линтер и форматтер',
          why: 'Линтер ловит часть ошибок до запуска. Форматтер убирает споры о стиле.',
          learn: [
            { title: 'Oxlint', url: 'https://oxc.rs/docs/guide/usage/linter' },
          ],
          task: 'Запусти npm run lint и почини всё, что он нашёл. Для каждой ошибки запиши, чем она опасна.',
        },
        {
          id: 'm6-deploy',
          title: 'Деплой на GitHub Pages',
          why: 'Проект, который нельзя открыть по ссылке, для работодателя не существует.',
          learn: [
            { title: 'Vite: Deploying a Static Site', url: 'https://vite.dev/guide/static-deploy.html' },
          ],
          task: 'Настрой GitHub Actions, чтобы каждый push в main публиковал сайт на GitHub Pages. Готово, когда ты поменял текст на странице, запушил — и через пару минут увидел правку по ссылке на Pages.',
          inApp: '.github/workflows/deploy.yml',
        },
        {
          id: 'web-perf',
          title: 'Скорость: почему сайт тормозит',
          why: 'Библиотеку на 300 КБ легко добавить ради одной функции. Пользователь на мобильном интернете заплатит за это секундами. Ты должен уметь измерить и увидеть, что тяжёлое.',
          learn: [
            { title: 'web.dev: Learn Performance (англ.)', url: 'https://web.dev/learn/performance' },
          ],
          task: 'Прогони это приложение через Lighthouse (вкладка в DevTools). Запиши оценку Performance и три главных совета. Найди в Network самый тяжёлый файл.',
        },
        {
          id: 'web-security',
          title: 'Безопасность: HTTPS, ключи и чужой ввод',
          why: 'Секретный ключ легко оставить прямо в коде, а текст пользователя — вывести через innerHTML. Всё, что попало во фронтенд, видит любой посетитель. Это ты обязан заметить на ревью.',
          learn: [
            { title: 'MDN: Безопасность сайта', url: 'https://developer.mozilla.org/ru/docs/Learn_web_development/Extensions/Server-side/First_steps/Website_security' },
          ],
          task: 'Открой исходники этого приложения и найди firebase-config.js. Объясни, почему этот ключ можно хранить в открытом коде, а что тогда защищает данные (подсказка: firestore.rules).',
          inApp: 'firestore.rules',
        },
      ],
    },
  ],
}

export default {
  ...course,
  sections: course.sections.map((s) => ({
    ...s,
    lessons: s.lessons.map((l) => ({ ...l, ...articles[l.id] })),
  })),
}

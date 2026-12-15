// Курс «CSS». Уроки по порядку, внутри каждого — практика.
// id урока не меняй: по нему хранится прогресс. Порядок упражнений тоже.

export default {
  id: 'css',
  title: 'CSS',
  short: 'CSS',
  color: '#7C4DFF',
  scene: 'css',
  tagline: 'Внешний вид: каскад, раскладка, адаптив и движение.',
  why: 'Вёрстка ломается чаще всего, и Claude правит её методом тыка. Ты должен понимать поток, блочную модель и Flexbox/Grid, чтобы видеть причину.',
  appStep: 'Вёрстка под iPhone, тёмная тема',
  sections: [
    {
      title: 'Как CSS выбирает стили',
      lessons: [
        {
          id: 'css-selectors',
          title: 'Селекторы и псевдоклассы',
          why: 'Claude пишет селекторы вида .card > div:nth-child(2) span — они ломаются от любой правки разметки. Понимая селекторы, ты выберешь простой и устойчивый вариант.',
          learn: [
            { title: 'MDN: Селекторы CSS', url: 'https://developer.mozilla.org/ru/docs/Learn_web_development/Core/Styling_basics/Basic_selectors' },
            { title: 'MDN: Псевдоклассы', url: 'https://developer.mozilla.org/ru/docs/Web/CSS/Pseudo-classes' },
          ],
          task: 'Стилизуй карточку урока: обычное состояние, :hover, :focus-visible, пройденный урок через класс .is-done. Не используй id и вложенность глубже двух уровней.',
          practice: [
            {
              type: 'concept',
              q: 'Что выберет селектор?',
              code: '.list > li:first-child',
              options: [
                { t: 'Первый <li>, который прямой ребёнок элемента с классом list', ok: true, why: '> — только прямые дети, :first-child — первый среди соседей.' },
                { t: 'Все <li> внутри .list на любой глубине', why: 'Это был бы селектор .list li (через пробел).' },
                { t: 'Первый элемент с классом list', why: 'Псевдокласс относится к li, а не к .list.' },
                { t: 'Первый <li> на странице', why: 'Только внутри .list и только прямой ребёнок.' },
              ],
            },
            {
              type: 'concept',
              q: 'Чем :focus-visible лучше :focus для обводки кнопок?',
              options: [
                { t: 'Обводка видна при навигации с клавиатуры, но не после клика мышью или пальцем', ok: true, why: 'Пользователи клавиатуры видят, где фокус, а остальным обводка не мешает.' },
                { t: 'Это одно и то же', why: ':focus срабатывает и после клика, :focus-visible — когда фокус важно показать.' },
                { t: ':focus-visible работает только в Chrome', why: 'Его поддерживают все современные браузеры, включая Safari.' },
                { t: ':focus-visible убирает обводку совсем', why: 'Наоборот, он помогает её не убирать.' },
              ],
            },
          ],
        },
        {
          id: 'm3-cascade',
          title: 'Каскад и специфичность',
          why: '«Стиль не применяется» — самый частый вопрос новичка. Ответ всегда в каскаде, и DevTools показывает его, если знаешь, куда смотреть.',
          learn: [
            { title: 'MDN: Каскад и наследование', url: 'https://developer.mozilla.org/ru/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts' },
          ],
          task: 'Напиши два правила для одного элемента, которые конфликтуют. Найди в DevTools перечёркнутое свойство и объясни, почему победило другое.',
          practice: [
            {
              type: 'concept',
              q: 'Какого цвета будет текст?',
              code: '.card p { color: gray; }\np.intro { color: black; }\n\n<div class="card"><p class="intro">Текст</p></div>',
              options: [
                { t: 'Чёрного', ok: true, why: 'Специфичность одинаковая: класс + тег (0-1-1) у обоих. При равенстве побеждает правило, которое ниже.' },
                { t: 'Серого: вложенность .card p сильнее', why: 'Вложенность сама по себе не добавляет веса. Считаются id, классы и теги.' },
                { t: 'Зависит от браузера', why: 'Каскад описан стандартом и одинаков во всех браузерах.' },
                { t: 'Никакого: правила конфликтуют, ни одно не применится', why: 'Конфликт всегда разрешается, кто-то побеждает.' },
              ],
            },
            {
              type: 'concept',
              q: 'Какого цвета будет заголовок?',
              code: '#title { color: red; }\n.title.big.main { color: blue; }\n\n<h1 id="title" class="title big main">Урок</h1>',
              options: [
                { t: 'Красного', ok: true, why: 'Один id весит больше любого количества классов: 1-0-0 против 0-3-0.' },
                { t: 'Синего: три класса больше, чем один id', why: 'Специфичность сравнивается по разрядам, а не суммой. Разряд id старше.' },
                { t: 'Синего: правило ниже', why: 'Порядок важен только при равной специфичности.' },
                { t: 'Фиолетового: цвета смешаются', why: 'Значения свойств не смешиваются, побеждает одно.' },
              ],
            },
            {
              type: 'concept',
              q: 'Почему !important — плохое решение по умолчанию?',
              options: [
                { t: 'Ломает каскад: перебить его можно только другим !important, начинается гонка', ok: true, why: 'Через месяц в коде десятки !important, и никто не понимает, что победит.' },
                { t: 'Замедляет страницу', why: 'На скорость не влияет.' },
                { t: 'Не работает в Safari', why: 'Работает везде.' },
                { t: 'Устарел и скоро исчезнет', why: 'Не устарел. Просто нужен редко: например, для служебных классов.' },
              ],
            },
          ],
        },
        {
          id: 'css-units',
          title: 'Единицы: px, rem, %, vw, dvh',
          why: 'Пользователь увеличил шрифт в настройках iPhone, а твой текст в px не изменился. Или блок 100vh уехал под панель Safari. Правильная единица решает это без хаков.',
          learn: [
            { title: 'MDN: Значения и единицы CSS', url: 'https://developer.mozilla.org/ru/docs/Learn_web_development/Core/Styling_basics/Values_and_units' },
          ],
          task: 'Сделай карточку, где шрифт и отступы в rem, ширина в %, а максимальная ширина в ch (символах). Поменяй размер шрифта в браузере и посмотри, что масштабируется.',
          practice: [
            {
              type: 'concept',
              q: 'Корневой шрифт 16px. Чему равно 1.5rem?',
              options: [
                { t: '24px', ok: true, why: 'rem считается от размера шрифта корневого элемента html: 16 × 1.5 = 24.' },
                { t: '1.5px', why: 'rem — не пиксели, а доли корневого шрифта.' },
                { t: 'Зависит от размера шрифта родителя', why: 'Так работает em. rem всегда от корня — поэтому предсказуем.' },
                { t: '150% ширины экрана', why: 'Ширина экрана — это vw.' },
              ],
            },
            {
              type: 'concept',
              q: 'Блок высотой 100vh на iPhone частично прячется под панелью Safari. Что поможет?',
              options: [
                { t: 'height: 100dvh — динамическая высота с учётом панелей браузера', ok: true, why: 'dvh меняется, когда панель Safari прячется и появляется.' },
                { t: 'height: 100%', why: 'Проценты считаются от родителя, а у него высота часто не задана.' },
                { t: 'height: 100vw', why: 'vw — ширина экрана, а не высота.' },
                { t: 'height: 1000px', why: 'Экраны разные, фиксированная высота не подойдёт.' },
              ],
            },
          ],
        },
        {
          id: 'css-type',
          title: 'Типографика и цвет',
          why: 'Claude подберёт «красивый» серый текст на сером фоне — а прочитать его невозможно. Контраст, размер и межстрочный интервал проверяешь ты, глазами и инструментами.',
          learn: [
            { title: 'MDN: Основы стилизации текста', url: 'https://developer.mozilla.org/ru/docs/Learn_web_development/Core/Text_styling/Fundamentals' },
            { title: 'web.dev: Типографика (англ.)', url: 'https://web.dev/learn/design/typography' },
            { title: 'WebAIM: проверка контраста (англ.)', url: 'https://webaim.org/resources/contrastchecker/' },
          ],
          task: 'Проверь контраст серого текста (.muted) этого приложения в DevTools или на WebAIM. Подбери для своего сайта шкалу из трёх размеров шрифта и line-height для текста.',
          inApp: 'src/index.css',
          practice: [
            {
              type: 'concept',
              q: 'Какой минимальный контраст текста к фону рекомендует WCAG для обычного текста (уровень AA)?',
              options: [
                { t: '4.5 : 1', ok: true, why: 'Для крупного текста достаточно 3 : 1. DevTools показывает контраст при выборе цвета.' },
                { t: '1.5 : 1', why: 'Это почти невидимо, особенно на солнце.' },
                { t: '21 : 1', why: 'Это максимум (чёрное на белом), а не минимум.' },
                { t: 'Контраст не нормируется', why: 'Нормируется, это часть стандарта доступности WCAG.' },
              ],
            },
            {
              type: 'concept',
              q: 'Зачем для текста задают line-height без единиц, например 1.45?',
              options: [
                { t: 'Множитель пересчитывается от размера шрифта каждого элемента', ok: true, why: 'С line-height: 24px заголовок 40px наползёт строками друг на друга. Множитель масштабируется сам.' },
                { t: 'Без единиц это пиксели', why: 'Это множитель к font-size.' },
                { t: 'Так браузер быстрее рисует', why: 'На скорость не влияет.' },
                { t: 'Без единиц line-height не работает', why: 'Работает, и это рекомендуемый способ.' },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Коробки и поток',
      lessons: [
        {
          id: 'm3-box',
          title: 'Блочная модель и поток',
          why: 'Половина багов вёрстки — это padding плюс width больше экрана. Если понимаешь блочную модель, видишь причину сразу.',
          learn: [
            { title: 'MDN: Блочная модель', url: 'https://developer.mozilla.org/ru/docs/Learn_web_development/Core/Styling_basics/Box_model' },
          ],
          task: 'Сделай карточку урока с width: 100%, padding и border. Сравни с box-sizing: border-box и без него.',
          practice: [
            {
              type: 'concept',
              q: 'Экран 390px. У карточки width: 100%, padding: 16px, border: 1px, box-sizing не задан. Какая ширина?',
              options: [
                { t: '424px: вылезет за экран', ok: true, why: 'По умолчанию content-box: width — только содержимое, padding (32) и border (2) добавляются сверху.' },
                { t: '390px', why: 'Так было бы с box-sizing: border-box.' },
                { t: '358px', why: 'Это если бы padding вычитался из ширины. Он прибавляется.' },
                { t: '356px', why: 'padding и border не вычитаются при content-box.' },
              ],
            },
            {
              type: 'concept',
              q: 'Нужен промежуток между карточками, сквозь который виден фон страницы. Что взять?',
              options: [
                { t: 'margin у карточек или gap у родителя', ok: true, why: 'Это внешний отступ, он прозрачный. gap удобнее: не надо думать про первый и последний элемент.' },
                { t: 'padding у карточек', why: 'padding — внутри карточки, его закрасит фон карточки.' },
                { t: 'Прозрачный border', why: 'Сработает, но это костыль: увеличит размер карточки и запутает.' },
                { t: 'Уменьшить width', why: 'Промежуток не появится сам, элементы просто станут уже.' },
              ],
            },
            {
              type: 'concept',
              q: 'У верхнего блока margin-bottom: 20px, у нижнего margin-top: 30px. Обычный поток, не flex. Какой отступ между ними?',
              options: [
                { t: '30px', ok: true, why: 'Вертикальные margin соседних блоков схлопываются: берётся больший.' },
                { t: '50px', why: 'Складывались бы во flex или grid. В обычном потоке они схлопываются.' },
                { t: '20px', why: 'Берётся больший из двух, а не первый.' },
                { t: '0px', why: 'Схлопывание не обнуляет отступ, а оставляет больший.' },
              ],
            },
          ],
        },
        {
          id: 'css-sizing',
          title: 'Размеры: min, max, aspect-ratio, object-fit',
          why: 'Картинки сплющиваются, карточки разной высоты, текст вылезает за край — это размеры. Claude чинит такое через жёсткие width: 300px, которые ломаются на другом экране.',
          learn: [
            { title: 'MDN: Размеры элементов', url: 'https://developer.mozilla.org/ru/docs/Learn_web_development/Core/Styling_basics/Sizing' },
            { title: 'MDN: object-fit', url: 'https://developer.mozilla.org/ru/docs/Web/CSS/object-fit' },
            { title: 'MDN: aspect-ratio', url: 'https://developer.mozilla.org/ru/docs/Web/CSS/aspect-ratio' },
          ],
          task: 'Сделай карточку с обложкой: картинка всегда 16:9 и не сплющивается (aspect-ratio + object-fit: cover), ширина карточки от 260px до 420px через min()/max() или minmax.',
          practice: [
            {
              type: 'concept',
              q: 'Аватар 48×48 из прямоугольного фото сплющился. Что добавить к img?',
              code: 'img {\n  width: 48px;\n  height: 48px;\n  /* ? */\n}',
              options: [
                { t: 'object-fit: cover', ok: true, why: 'Картинка заполнит квадрат с сохранением пропорций, лишнее обрежется.' },
                { t: 'object-fit: fill', why: 'fill — поведение по умолчанию: растянуть и сплющить.' },
                { t: 'overflow: hidden', why: 'Обрезает вылезающее, но не мешает сплющиванию.' },
                { t: 'display: block', why: 'Убирает зазор под картинкой, но не про пропорции.' },
              ],
            },
            {
              type: 'concept',
              q: 'Длинное слово (например, ссылка) вылезает за край карточки на телефоне. Что поможет?',
              options: [
                { t: 'overflow-wrap: anywhere — разрешить перенос внутри слова', ok: true, why: 'Именно так в этом приложении переносятся длинные строки кода в задачах Парсонса.' },
                { t: 'width: 100vw', why: 'Карточка станет шире экрана с отступами — будет горизонтальная прокрутка.' },
                { t: 'font-size: 0.5rem', why: 'Уменьшать текст до нечитаемого — не решение.' },
                { t: 'white-space: nowrap', why: 'Это запрещает переносы — станет ещё хуже.' },
              ],
            },
          ],
        },
        {
          id: 'css-position',
          title: 'Позиционирование и слои',
          why: 'z-index: 9999 от Claude — признак, что никто не понял, почему элемент не поверх. Позиционирование и контекст наложения объясняют, почему иногда не помогает даже 9999.',
          learn: [
            { title: 'MDN: Позиционирование', url: 'https://developer.mozilla.org/ru/docs/Learn_web_development/Core/CSS_layout/Positioning' },
            { title: 'Дока: position', url: 'https://doka.guide/css/position/' },
            { title: 'MDN: Контекст наложения', url: 'https://developer.mozilla.org/ru/docs/Web/CSS/CSS_positioned_layout/Stacking_context' },
          ],
          task: 'Сделай карточку со значком «Новое» в правом верхнем углу (position: absolute внутри relative) и шапку, которая прилипает при прокрутке (position: sticky). Вкладки курсов в этом приложении — тоже sticky.',
          inApp: 'src/index.css (.course-tabs)',
          practice: [
            {
              type: 'concept',
              q: 'Значок с position: absolute; top: 0; right: 0 улетел в угол страницы, а не карточки. Почему?',
              options: [
                { t: 'У карточки нет position: relative — значок отсчитывается от ближайшего позиционированного предка', ok: true, why: 'absolute ищет ближайшего предка с position не static. Не нашёл — берёт всю страницу.' },
                { t: 'Нужен z-index', why: 'z-index про то, кто поверх, а не про точку отсчёта.' },
                { t: 'absolute всегда считается от окна браузера', why: 'Это fixed. absolute — от позиционированного предка.' },
                { t: 'Нужно display: flex у карточки', why: 'Flex не задаёт точку отсчёта для absolute.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери CSS для значка в углу карточки.',
              lines: [
                '.card {',
                '  position: relative;',
                '}',
                '.badge {',
                '  position: absolute;',
                '  top: 8px;',
                '  right: 8px;',
                '}',
              ],
              traps: ['  z-index: 9999;'],
              why: 'Порядок наложения здесь и так правильный: значок идёт в разметке после содержимого. z-index не нужен.',
            },
          ],
        },
      ],
    },
    {
      title: 'Раскладка',
      lessons: [
        {
          id: 'm3-flex',
          title: 'Flexbox',
          why: 'Flexbox есть в каждом проекте. Claude напишет его, но когда элемент сжимается или вылезает, нужно знать flex-shrink и min-width.',
          learn: [
            { title: 'MDN: Основы Flexbox', url: 'https://developer.mozilla.org/ru/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox' },
            { title: 'Flexbox Froggy (игра)', url: 'https://flexboxfroggy.com/#ru' },
          ],
          task: 'Сверстай шапку урока: заголовок слева, кнопка справа. Сделай длинный заголовок и почини переполнение.',
          inApp: 'src/index.css (.topbar)',
          practice: [
            {
              type: 'concept',
              q: 'Длинный заголовок во flex-строке вылезает за экран, хотя у него flex: 1. Почему?',
              options: [
                { t: 'У flex-элемента min-width: auto, он не сжимается меньше содержимого. Лечится min-width: 0', ok: true, why: 'Классика. В этом приложении так сделано в .module-body.' },
                { t: 'flex-shrink по умолчанию 0', why: 'По умолчанию flex-shrink: 1, элементы сжимаются. Мешает min-width.' },
                { t: 'display: flex запрещает перенос текста', why: 'Текст внутри элемента переносится, но элемент не становится уже содержимого.' },
                { t: 'Нужно заменить flex на float', why: 'float — старая техника для обтекания, не для раскладки.' },
              ],
            },
            {
              type: 'concept',
              q: 'flex-direction: row. Чем justify-content отличается от align-items?',
              options: [
                { t: 'justify-content — по главной оси (горизонталь), align-items — по поперечной (вертикаль)', ok: true, why: 'При column оси меняются местами — поэтому говорят «главная» и «поперечная», а не «горизонталь».' },
                { t: 'Наоборот: justify — вертикаль, align — горизонталь', why: 'При row главная ось горизонтальная, ей управляет justify-content.' },
                { t: 'Это синонимы', why: 'Они управляют разными осями.' },
                { t: 'justify-content выравнивает только текст', why: 'Он распределяет flex-элементы, а текстом управляет text-align.' },
              ],
            },
            {
              type: 'concept',
              q: 'Шапка: заголовок слева, кнопка справа, оба по центру по вертикали. Какие свойства у контейнера?',
              code: '.topbar {\n  display: flex;\n  /* ??? */\n}',
              options: [
                { t: 'justify-content: space-between; align-items: center;', ok: true, why: 'space-between разносит к краям по горизонтали, center выравнивает по вертикали.' },
                { t: 'align-items: space-between; justify-content: center;', why: 'Оси перепутаны, а у align-items нет значения space-between.' },
                { t: 'text-align: justify;', why: 'Это про строки текста, а не про flex-элементы.' },
                { t: 'justify-content: center;', why: 'Соберёт оба элемента в центре, а нужно к краям.' },
              ],
            },
          ],
        },
        {
          id: 'm3-grid',
          title: 'Grid',
          why: 'Grid решает двумерную раскладку одной строкой. Без него получаются хрупкие конструкции из вложенных flex.',
          learn: [
            { title: 'MDN: Основы Grid', url: 'https://developer.mozilla.org/ru/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout' },
            { title: 'Grid Garden (игра)', url: 'https://cssgridgarden.com/#ru' },
          ],
          task: 'Сделай сетку карточек курсов: 1 колонка на телефоне, 2–3 на широком экране, без media queries (подсказка: auto-fill и minmax).',
          inApp: 'src/index.css (.grid)',
          practice: [
            {
              type: 'concept',
              q: 'Карточки: одна колонка на телефоне, больше на широком экране, без media queries. Что написать?',
              options: [
                { t: 'grid-template-columns: repeat(auto-fill, minmax(280px, 1fr))', ok: true, why: 'Браузер сам считает, сколько колонок от 280px влезет. Так раскладываются карточки в сетке на широком экране.' },
                { t: 'grid-template-columns: repeat(3, 1fr)', why: 'Всегда три колонки, на телефоне будет тесно.' },
                { t: 'display: flex; flex-wrap: wrap; и width: 33% у карточек', why: 'Без media query на телефоне тоже будет три в ряд.' },
                { t: 'columns: 3', why: 'Это многоколоночный текст, как в газете, и колонок тоже всегда три.' },
              ],
            },
            {
              type: 'concept',
              q: 'Когда Grid избыточен?',
              options: [
                { t: 'Иконка и текст в одну строку', ok: true, why: 'Одномерная раскладка — работа для flex.' },
                { t: 'Сетка карточек', why: 'Это двумерная раскладка, ровно для неё Grid.' },
                { t: 'Каркас страницы: шапка, меню, контент', why: 'Классическая задача для grid-template-areas.' },
                { t: 'Расписание по дням и часам', why: 'Строки и колонки — Grid подходит идеально.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что значит 1fr в grid-template-columns: 200px 1fr 2fr?',
              options: [
                { t: 'Доля свободного места: после 200px остаток делится 1:2', ok: true, why: 'fr — fraction, доля от того, что осталось.' },
                { t: '1% ширины экрана', why: 'Это было бы vw. fr считается от свободного места в сетке.' },
                { t: 'Фиксированные 16px', why: 'fr — не абсолютная величина.' },
                { t: 'Одна колонка', why: 'Количество колонок задаёт число значений, а fr — их размер.' },
              ],
            },
          ],
        },
        {
          id: 'm3-adaptive',
          title: 'Адаптив и mobile-first',
          why: 'Ты пишешь под iPhone, работодатель проверит на десктопе. Адаптив — обязательный навык junior.',
          learn: [
            { title: 'MDN: Адаптивный дизайн', url: 'https://developer.mozilla.org/ru/docs/Learn_web_development/Core/CSS_layout/Responsive_Design' },
          ],
          task: 'Сверстай экран урока mobile-first: сначала стили для телефона, потом media query для ширины от 768px.',
          practice: [
            {
              type: 'concept',
              q: 'Почему mobile-first, а не наоборот?',
              options: [
                { t: 'Базовые стили простые, а для широких экранов добавляешь через min-width. Телефону не надо отменять десктоп', ok: true, why: 'Узкий экран — самая жёсткая задача. Решив её, расширять проще, чем сжимать.' },
                { t: 'media queries работают только с min-width', why: 'max-width тоже работает. Дело в удобстве, а не в запрете.' },
                { t: 'Телефонов больше по закону', why: 'Никакого закона нет, есть статистика и удобство.' },
                { t: 'Так быстрее рендерит видеокарта', why: 'На скорость отрисовки порядок правил практически не влияет.' },
              ],
            },
            {
              type: 'concept',
              q: 'Пользователь увеличил шрифт в настройках. Какая единица отступов и размеров подстроится?',
              options: [
                { t: 'rem: считается от размера шрифта корня', ok: true, why: 'Поменяли базовый шрифт — всё в rem выросло пропорционально.' },
                { t: 'px', why: 'Пиксели фиксированные и не реагируют на настройку шрифта.' },
                { t: 'vw', why: 'vw зависит от ширины экрана, а не от шрифта.' },
                { t: 'em, и это то же самое, что rem', why: 'em тоже масштабируется, но считается от родителя и накапливается при вложенности.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Mobile-first: на телефоне padding 16px, от 768px — 32px.',
              lines: [
                '.lesson {',
                '  padding: 16px;',
                '}',
                '@media (min-width: 768px) {',
                '  .lesson {',
                '    padding: 32px;',
                '  }',
                '}',
              ],
              traps: ['@media (max-width: 768px) {'],
              why: 'max-width — подход desktop-first. Для mobile-first база для телефона, а широкие экраны через min-width.',
            },
          ],
        },
        {
          id: 'css-modern',
          title: 'Современный CSS: clamp, :has, container queries',
          why: 'Claude обучен на старом коде и часто пишет JS там, где CSS уже справляется сам. Знать новые возможности — значит выбирать короткое и надёжное решение.',
          learn: [
            { title: 'MDN: clamp()', url: 'https://developer.mozilla.org/ru/docs/Web/CSS/clamp' },
            { title: 'MDN: :has()', url: 'https://developer.mozilla.org/ru/docs/Web/CSS/:has' },
            { title: 'MDN: Контейнерные запросы', url: 'https://developer.mozilla.org/ru/docs/Web/CSS/CSS_containment/Container_queries' },
          ],
          task: 'Сделай заголовок с плавным размером через clamp(). Выдели карточку, если в ней отмечен чекбокс, через :has(:checked) — без единой строки JS.',
          practice: [
            {
              type: 'concept',
              q: 'Что делает font-size: clamp(1.5rem, 5vw, 2.5rem)?',
              options: [
                { t: 'Размер растёт вместе с шириной экрана, но не меньше 1.5rem и не больше 2.5rem', ok: true, why: 'clamp(минимум, желаемое, максимум). Медиазапросы для этого не нужны.' },
                { t: 'Выбирает случайный размер из трёх', why: 'Значение предсказуемо: желаемое, зажатое в границы.' },
                { t: 'Применяет три размера по очереди при загрузке', why: 'Это одно вычисляемое значение.' },
                { t: 'Работает только в медиазапросе', why: 'Работает в любом месте, где нужна длина.' },
              ],
            },
            {
              type: 'concept',
              q: 'Карточка должна раскладываться в строку, когда сама шире 400px — неважно, какой ширины экран. Что подходит?',
              options: [
                { t: 'Контейнерный запрос: @container (min-width: 400px)', ok: true, why: 'Медиазапрос смотрит на экран, контейнерный — на размер родителя-контейнера.' },
                { t: '@media (min-width: 400px)', why: 'Сработает по ширине экрана, даже если карточка узкая колонка.' },
                { t: 'JS с ResizeObserver', why: 'Можно, но это лишний код: CSS умеет сам.' },
                { t: 'flex-wrap: wrap', why: 'Перенос помогает, но не меняет раскладку по порогу ширины.' },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Оформление и порядок',
      lessons: [
        {
          id: 'm3-vars',
          title: 'CSS-переменные и тёмная тема',
          why: 'Цвета, разбросанные по 40 местам, не поменяешь. Переменные — это порядок, который нужен и тебе, и Claude.',
          learn: [
            { title: 'MDN: CSS-переменные', url: 'https://developer.mozilla.org/ru/docs/Web/CSS/Using_CSS_custom_properties' },
            { title: 'MDN: prefers-color-scheme', url: 'https://developer.mozilla.org/ru/docs/Web/CSS/@media/prefers-color-scheme' },
          ],
          task: 'Вынеси все цвета в переменные и сделай тёмную тему через prefers-color-scheme.',
          inApp: 'src/index.css (:root)',
          practice: [
            {
              type: 'concept',
              q: 'Как назвать переменную для основного цвета кнопок?',
              options: [
                { t: '--accent', ok: true, why: 'Имя по роли. В тёмной теме значение меняется, имя остаётся верным.' },
                { t: '--blue', why: 'В тёмной теме или при ребрендинге значение может стать не синим, и имя начнёт врать.' },
                { t: '--color1', why: 'Не говорит ни о роли, ни о цвете.' },
                { t: '--3b5bdb', why: 'Имя повторяет значение — переменная теряет смысл.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что будет с кнопкой в тёмной теме?',
              code: ':root { --accent: #3b5bdb; }\n@media (prefers-color-scheme: dark) {\n  :root { --accent: #7c95ff; }\n}\n.btn { background: var(--accent); }',
              options: [
                { t: 'Станет #7c95ff сама', ok: true, why: 'var() читает текущее значение переменной. Для темы достаточно поменять переменные.' },
                { t: 'Останется #3b5bdb: var() вычисляется один раз', why: 'var() подставляет актуальное значение, в том числе после смены темы.' },
                { t: 'Надо продублировать .btn внутри media', why: 'Не надо: в этом весь смысл переменных.' },
                { t: 'Ошибка: переменную нельзя переопределить', why: 'Можно, как любое CSS-свойство.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что значит 16px в padding: var(--gap, 16px)?',
              options: [
                { t: 'Запасное значение, если --gap не задана', ok: true, why: 'Второй аргумент var() — фолбэк.' },
                { t: 'Минимальное значение отступа', why: 'Минимум задают через max() или clamp().' },
                { t: '--gap умножится на 16px', why: 'Умножение делают через calc().' },
                { t: 'Сброс --gap к 16px', why: 'var() только читает переменную, а не меняет её.' },
              ],
            },
          ],
        },
        {
          id: 'css-motion',
          title: 'Переходы и анимации',
          why: 'Плавность делает интерфейс понятным: видно, что откуда появилось. Но анимация width и top дёргается на телефоне, а у части людей от движения кружится голова. Claude об этом обычно не думает.',
          learn: [
            { title: 'MDN: CSS transitions', url: 'https://developer.mozilla.org/ru/docs/Web/CSS/CSS_transitions/Using_CSS_transitions' },
            { title: 'MDN: CSS animations', url: 'https://developer.mozilla.org/ru/docs/Web/CSS/CSS_animations/Using_CSS_animations' },
            { title: 'MDN: prefers-reduced-motion', url: 'https://developer.mozilla.org/ru/docs/Web/CSS/@media/prefers-reduced-motion' },
          ],
          task: 'Сделай кнопку, которая чуть уменьшается при нажатии (transform: scale), и плавное появление карточки. Отключи анимации при prefers-reduced-motion — как в конце index.css этого приложения.',
          inApp: 'src/index.css',
          practice: [
            {
              type: 'concept',
              q: 'Что анимировать дешевле всего для браузера?',
              options: [
                { t: 'transform и opacity', ok: true, why: 'Их браузер меняет без пересчёта раскладки, часто на видеокарте. Анимация остаётся плавной.' },
                { t: 'width и height', why: 'Меняют раскладку: браузер пересчитывает положение соседей на каждом кадре.' },
                { t: 'top и left', why: 'Тоже запускают пересчёт раскладки.' },
                { t: 'margin', why: 'Сдвигает соседей — дорогой пересчёт.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери плавное нажатие кнопки с уважением к настройкам пользователя.',
              lines: [
                '.btn {',
                '  transition: transform 0.15s ease;',
                '}',
                '.btn:active {',
                '  transform: scale(0.98);',
                '}',
                '@media (prefers-reduced-motion: reduce) {',
                '  .btn { transition: none; }',
                '}',
              ],
              traps: ['  transition: all 2s;'],
              why: 'transition: all анимирует вообще всё подряд, а 2 секунды — мучительно долго для нажатия.',
            },
          ],
        },
        {
          id: 'css-org',
          title: 'Порядок в стилях: имена, компоненты, слои',
          why: 'Через месяц стили превращаются в свалку, где каждое новое правило ломает старое. Claude не видит всего файла и добавляет ещё. Договорённости об именах держат CSS в порядке.',
          learn: [
            { title: 'MDN: Организация CSS', url: 'https://developer.mozilla.org/ru/docs/Learn_web_development/Core/Styling_basics/Organizing' },
            { title: 'БЭМ: Быстрый старт', url: 'https://ru.bem.info/methodology/quick-start/' },
            { title: 'Vite: CSS-модули (англ.)', url: 'https://vite.dev/guide/features#css-modules' },
          ],
          task: 'Перепиши стили одного компонента по БЭМ или вынеси их в CSS-модуль. Убедись, что ни один селектор не длиннее двух классов и нет стилей по тегам внутри компонентов.',
          practice: [
            {
              type: 'concept',
              q: 'Какое имя класса по БЭМ описывает «заголовок внутри карточки урока»?',
              options: [
                { t: '.lesson-card__title', ok: true, why: 'Блок lesson-card, элемент title, разделитель — два подчёркивания.' },
                { t: '.lesson-card .title', why: 'Это вложенный селектор, а не БЭМ-имя. Класс .title может пересечься с другими.' },
                { t: '.blue-big-text', why: 'Имя по внешнему виду устареет, как только поменяется дизайн.' },
                { t: '#lessonTitle', why: 'id нельзя повторять, и у него слишком высокая специфичность.' },
              ],
            },
            {
              type: 'concept',
              q: 'Claude предлагает добавить !important, чтобы стиль «наконец применился». Что лучше сделать?',
              options: [
                { t: 'Найти в DevTools правило, которое побеждает, и понять, почему', ok: true, why: '!important ломает каскад: следующий раз переопределить можно будет только ещё одним !important.' },
                { t: 'Добавить !important: это быстро', why: 'Быстро сейчас, дорого потом. Так начинается «гонка важности».' },
                { t: 'Написать стиль инлайном в атрибуте style', why: 'Та же проблема: инлайн почти невозможно переопределить из CSS.' },
                { t: 'Скопировать селектор три раза для специфичности', why: 'Это хак, а не решение.' },
              ],
            },
          ],
        },
      ],
    },
  ],
}

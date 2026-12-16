// Курс «TypeScript и тесты». Уроки по порядку, внутри каждого — практика.
// id урока не меняй: по нему хранится прогресс. Порядок упражнений тоже.

export default {
  id: 'ts',
  title: 'TypeScript и тесты',
  short: 'TS и тесты',
  color: '#0F8F87',
  scene: 'ts',
  tagline: 'Как ловить ошибки до запуска и доказывать, что код работает.',
  why: 'TS ловит ошибки до запуска. Тесты доказывают, что код работает, и дают смело его менять.',
  appStep: 'Типы для данных уроков и тесты на логику прогресса',
  sections: [
    {
      title: 'TypeScript',
      lessons: [
        {
          id: 'm9-ts',
          title: 'TypeScript',
          why: 'Большинство вакансий junior уже с TS. Типы — это ещё и документация: видно, что функция ждёт и что вернёт.',
          learn: [
            { title: 'TS for JS Programmers', url: 'https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html' },
          ],
          task: 'Опиши типы Lesson и Course и переведи на TypeScript один файл: src/lib/home.js. Готово, когда npx tsc --noEmit проходит без ошибок и без any.',
          practice: [
            {
              type: 'concept',
              q: 'На что пожалуется TypeScript?',
              code: 'type Lesson = { id: string; title: string }\ndeclare function findLesson(id: string): Lesson | undefined\n\nconst lesson = findLesson(\'m1\')\nconsole.log(lesson.title)',
              options: [
                { t: 'lesson может быть undefined', ok: true, why: 'Нужна проверка перед .title. Ровно та ошибка, что падает в рантайме как «Cannot read properties of undefined». TS ловит её до запуска.' },
                { t: 'Ни на что', why: 'Тип Lesson | undefined требует проверки.' },
                { t: '\'m1\' — не string', why: 'Это строка.' },
                { t: 'console.log нельзя в TS-файлах', why: 'Можно.' },
              ],
            },
            {
              type: 'concept',
              q: 'Когда any допустим?',
              options: [
                { t: 'Временно, при переводе кода на TS', ok: true, why: 'Для внешних данных лучше unknown с проверкой. any отключает проверку. unknown заставляет проверить тип перед использованием.' },
                { t: 'Когда TS ругается', why: 'Ругается — значит, скорее всего, есть реальная проблема.' },
                { t: 'Всегда, если код работает', why: 'Тогда TS не нужен вовсе.' },
                { t: 'Никогда и ни при каких условиях', why: 'При миграции он бывает полезен как временная мера.' },
              ],
            },
            {
              type: 'concept',
              q: 'Проверяет ли TypeScript типы, когда приложение уже работает у пользователя?',
              options: [
                { t: 'Нет, в браузер уходит обычный JS', ok: true, why: 'Типы проверяются в редакторе и при сборке. Поэтому данные извне (JSON, localStorage) всё равно нужно проверять кодом.' },
                { t: 'Да, браузер проверяет типы', why: 'Браузер не знает о типах.' },
                { t: 'Только в режиме strict', why: 'strict делает проверку строже, но тоже до запуска.' },
                { t: 'Да, если подключить TS в index.html', why: 'Так это не работает.' },
              ],
            },
          ],
        },
        {
          id: 'ts-objects',
          title: 'Типы объектов: type и interface',
          why: 'Главная польза TS — описать форму данных один раз. Тогда опечатка lesson.titel подсветится красным сразу, а не всплывёт в интерфейсе как undefined.',
          learn: [
            { title: 'TS Handbook: Object Types (англ.)', url: 'https://www.typescriptlang.org/docs/handbook/2/objects.html' },
            { title: 'TS Handbook: Everyday Types (англ.)', url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html' },
          ],
          task: 'Опиши тип Lesson для уроков этого приложения: id, title, why, learn (массив ссылок), task, необязательный inApp. Переименуй поле в одном уроке и посмотри, где TS ругается.',
          practice: [
            {
              type: 'parsons',
              q: 'Опиши тип урока с необязательным полем.',
              lines: [
                'type Link = { title: string; url: string }',
                'type Lesson = {',
                '  id: string',
                '  title: string',
                '  learn: Link[]',
                '  inApp?: string',
                '}',
              ],
              traps: ['  inApp: string | null | undefined | any'],
              why: '? делает поле необязательным. any отключает проверку — тогда TS ничем не поможет.',
            },
            {
              type: 'concept',
              q: 'Что скажет TypeScript?',
              code: 'type Lesson = { id: string; title: string }\nconst l: Lesson = { id: \'m1\', titel: \'Git\' }',
              options: [
                { t: 'Ошибка: нет title, titel лишнее', ok: true, why: 'TS сверяет объект с типом и находит опечатку до запуска.' },
                { t: 'Ничего, всё нормально', why: 'Именно такие опечатки TS и ловит.' },
                { t: 'Ошибка появится только при запуске', why: 'TS проверяет код до запуска, в редакторе.' },
                { t: 'Предупреждение про строку «Git»', why: 'Строка подходит к типу string. Проблема в имени поля.' },
              ],
            },
          ],
        },
        {
          id: 'ts-unions',
          title: 'Объединения и сужение типов',
          why: 'status: "idle" | "saving" | "error" вместо просто string — и TS не даст опечататься в «sevaing» и заставит обработать каждый случай. Это лучшая защита от «забыл про ошибку».',
          learn: [
            { title: 'TS Handbook: Narrowing (англ.)', url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html' },
            { title: 'TS Handbook: Union Types (англ.)', url: 'https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types' },
          ],
          task: 'Опиши тип для упражнения: concept или parsons, у каждого свои поля. Напиши функцию, которая по type возвращает метку, и проверь, что TS подсказывает поля внутри каждой ветки.',
          inApp: 'src/components/Exercise.jsx',
          practice: [
            {
              type: 'concept',
              q: 'Зачем писать так, а не просто status: string?',
              code: 'type SyncStatus = \'idle\' | \'saving\' | \'saved\' | \'error\'',
              options: [
                { t: 'TS запретит другие значения', ok: true, why: 'И подскажет варианты в редакторе. Опечатка «sevaing» станет ошибкой компиляции, а не тихим багом.' },
                { t: 'Так код быстрее работает в браузере', why: 'Типы удаляются при сборке и на скорость не влияют.' },
                { t: 'Так требует React', why: 'React про это ничего не знает.' },
                { t: 'Разницы нет', why: 'string пропустит любую строку, включая опечатки.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери функцию с сужением типа по полю type.',
              lines: [
                'type Exercise = { type: \'concept\'; options: string[] } | { type: \'parsons\'; lines: string[] }',
                'function size(ex: Exercise): number {',
                '  if (ex.type === \'concept\') {',
                '    return ex.options.length',
                '  }',
                '  return ex.lines.length',
                '}',
              ],
              traps: ['    return ex.lines.length + ex.options.length'],
              why: 'Внутри ветки concept у объекта есть только options — TS не даст обратиться к lines.',
            },
          ],
        },
        {
          id: 'ts-functions',
          title: 'Типизация функций',
          why: 'Функция принимает число, а ей передают строку из поля ввода — и "3" + 1 = "31". Типы параметров и результата ловят это на месте вызова.',
          learn: [
            { title: 'TS Handbook: More on Functions (англ.)', url: 'https://www.typescriptlang.org/docs/handbook/2/functions.html' },
          ],
          task: 'Перепиши src/lib/progress.js на TypeScript: укажи типы параметров и возвращаемых значений. Убедись, что percent нельзя вызвать со строкой.',
          inApp: 'src/lib/progress.js',
          practice: [
            {
              type: 'concept',
              q: 'Что поймает TypeScript?',
              code: 'function percent(done: number, total: number): number {\n  return Math.round((done / total) * 100)\n}\npercent(input.value, 10)',
              options: [
                { t: 'input.value — строка, а функция ждёт число', ok: true, why: 'Значение поля всегда строка. TS заставит явно преобразовать: Number(input.value).' },
                { t: 'Деление на ноль', why: 'Это TS не проверяет — значения известны только при запуске.' },
                { t: 'Ничего: TS приведёт строку к числу сам', why: 'TS ничего не приводит, он только проверяет.' },
                { t: 'Ошибку в Math.round', why: 'С Math.round всё правильно.' },
              ],
            },
            {
              type: 'concept',
              q: 'У функции параметр data: any. Что не так?',
              options: [
                { t: 'any выключает проверку типов', ok: true, why: 'Внутри можно сделать что угодно, и TS промолчит. Если тип неизвестен, лучше unknown: он заставит проверить значение перед использованием.' },
                { t: 'Ничего, any — нормальный тип для данных', why: 'any — дыра в проверке, через неё ошибки проходят молча.' },
                { t: 'any работает только с массивами', why: 'any подходит к чему угодно — в этом и проблема.' },
                { t: 'any замедляет компиляцию', why: 'Дело не в скорости, а в отсутствии проверки.' },
              ],
            },
          ],
        },
        {
          id: 'ts-generics',
          title: 'Дженерики: типы-параметры',
          why: 'useState<Lesson[]>, Array<string>, Promise<User> — дженерики встречаются в каждом файле, даже если ты сам их не пишешь. Их надо уметь читать, чтобы понимать подсказки редактора и ошибки.',
          learn: [
            { title: 'TS Handbook: Generics (англ.)', url: 'https://www.typescriptlang.org/docs/handbook/2/generics.html' },
          ],
          task: 'Напиши функцию first<T>(items: T[]): T | undefined. Вызови её с массивом уроков и с массивом чисел и посмотри, какой тип выводит редактор.',
          practice: [
            {
              type: 'concept',
              q: 'Какой тип у result?',
              code: 'function first<T>(items: T[]): T | undefined {\n  return items[0]\n}\nconst result = first([1, 2, 3])',
              options: [
                { t: 'number | undefined', ok: true, why: 'T выводится из аргумента как number. undefined — потому что массив может быть пустым.' },
                { t: 'number', why: 'Функция честно говорит, что может вернуть undefined.' },
                { t: 'T', why: 'T — параметр. При вызове он заменяется конкретным типом.' },
                { t: 'any', why: 'Дженерик как раз нужен, чтобы не терять тип.' },
              ],
            },
            {
              type: 'concept',
              q: 'Зачем писать useState<Lesson | null>(null)?',
              options: [
                { t: 'Иначе туда не записать урок', ok: true, why: 'Из null TS не поймёт, что потом там будет урок. Начальное значение null выводит тип null. Явный параметр говорит: «здесь будет урок или null».' },
                { t: 'Без этого useState не работает с null', why: 'Работает, но тип будет слишком узким.' },
                { t: 'Для скорости', why: 'Типы на скорость не влияют.' },
                { t: 'Чтобы null стал пустым уроком', why: 'Значение не меняется, меняется только тип.' },
              ],
            },
          ],
        },
        {
          id: 'ts-react',
          title: 'TypeScript в React',
          why: 'Типизированные props — это документация компонента, которая не устаревает. Лишний или неверный prop сразу подсветится в месте использования.',
          learn: [
            { title: 'React: Using TypeScript (англ.)', url: 'https://react.dev/learn/typescript' },
            { title: 'React TypeScript Cheatsheet (англ.)', url: 'https://react-typescript-cheatsheet.netlify.app/' },
          ],
          task: 'Переведи один компонент (например, ProgressBar) на TypeScript: опиши props, переименуй файл в .tsx, исправь ошибки, которые покажет редактор.',
          inApp: 'src/components/ProgressBar.jsx',
          practice: [
            {
              type: 'parsons',
              q: 'Собери типизированный компонент полосы прогресса.',
              lines: [
                'type Props = {',
                '  done: number',
                '  total: number',
                '  label?: string',
                '}',
                'export function ProgressBar({ done, total, label }: Props) {',
                '  return <progress value={done} max={total} aria-label={label} />',
                '}',
              ],
              traps: ['export function ProgressBar(props: any) {'],
              why: 'props: any убивает всю пользу: TS не проверит ни имена, ни типы.',
            },
            {
              type: 'concept',
              q: 'Ты передал <ProgressBar done="3" total={10} />. Что будет?',
              options: [
                { t: 'Ошибка в редакторе', ok: true, why: 'done должен быть числом, а передана строка. В фигурных скобках — число, в кавычках — строка. TS ловит эту частую опечатку.' },
                { t: 'Всё сработает: React приведёт строку', why: 'React ничего не приводит, а TS не пропустит.' },
                { t: 'Ошибка появится в браузере', why: 'Ошибку покажет редактор ещё до запуска.' },
                { t: 'Прогресс будет 30%', why: 'До запуска дело не дойдёт — сборка с проверкой типов упадёт.' },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Тесты',
      lessons: [
        {
          id: 'test-what',
          title: 'Что и зачем тестировать',
          why: 'Легко написать 50 тестов, которые проверяют, что React рисует div. Пользы ноль. Ценные тесты проверяют правила, которые дорого сломать: подсчёт прогресса, слияние данных, валидацию.',
          learn: [
            { title: 'Kent C. Dodds: The Testing Trophy (англ.)', url: 'https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications' },
            { title: 'Vitest: Getting Started (англ.)', url: 'https://vitest.dev/guide/' },
          ],
          task: 'Выпиши три правила этого приложения, поломка которых больнее всего (например, слияние прогресса при входе). Для каждого придумай один тест: что на входе и что ожидаешь на выходе.',
          inApp: 'src/lib/sync.js',
          practice: [
            {
              type: 'concept',
              q: 'Какой тест полезнее всего для этого приложения?',
              options: [
                { t: 'mergeStates не теряет отметки', ok: true, why: 'Если это сломается, пользователь потеряет прогресс. Правило важное и легко проверяется.' },
                { t: 'Кнопка имеет класс btn', why: 'Это проверка реализации, а не поведения. Сломается от любого переименования.' },
                { t: 'React рендерит компонент без ошибок', why: 'Слабая проверка: почти ничего не гарантирует.' },
                { t: 'Цвет акцента равен #005BFF', why: 'Это дизайн, такие тесты только мешают его менять.' },
              ],
            },
            {
              type: 'concept',
              q: 'Почему чистые функции (вход → выход, без побочных эффектов) тестировать проще всего?',
              options: [
                { t: 'Не нужно ничего подменять', ok: true, why: 'Передал данные — проверил результат. Поэтому логику выносят из компонентов в чистые функции, как progress.js.' },
                { t: 'Они быстрее работают', why: 'Дело не в скорости, а в предсказуемости.' },
                { t: 'Их не нужно тестировать вообще', why: 'Нужно, и это как раз самые выгодные тесты.' },
                { t: 'Vitest умеет тестировать только их', why: 'Vitest умеет больше, но чистые функции — самое простое.' },
              ],
            },
          ],
        },
        {
          id: 'm9-tests',
          title: 'Тесты на Vitest',
          why: 'Тест — доказательство, что код делает то, что нужно, и не сломается при следующей правке.',
          learn: [
            { title: 'Vitest: Getting Started', url: 'https://vitest.dev/guide/' },
          ],
          task: 'Напиши тесты на функции из src/lib/progress.js: на каждую функцию — обычный случай и граничный (пустой список, ноль уроков). Готово, когда тест падает, если в функции поменять > на >=.',
          inApp: 'src/lib/progress.js',
          practice: [
            {
              type: 'concept',
              q: 'Какую функцию проще всего покрыть тестом?',
              options: [
                { t: 'percent(done, total)', ok: true, why: 'Чистая: вход — числа, выход — число. Ни DOM, ни хранилища.' },
                { t: 'loadState()', why: 'Читает localStorage: в тесте его придётся подменять.' },
                { t: 'DataPage', why: 'Компонент с файлами и диалогами — сложнее всего тестировать.' },
                { t: 'useHashRoute', why: 'Зависит от window и событий браузера.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что делает тест хорошим?',
              options: [
                { t: 'Падает, когда поведение сломано', ok: true, why: 'А ещё проверяет граничные случаи и понятно назван. Например: «percent возвращает 0, если уроков нет». Это и документация, и защита.' },
                { t: 'Покрывает каждую строку кода функции', why: 'Покрытие не гарантирует проверку правильного поведения.' },
                { t: 'Никогда не падает', why: 'Тест, который не может упасть, ничего не проверяет.' },
                { t: 'Повторяет реализацию функции', why: 'Тогда он сломается вместе с ней и ничего не поймает.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери тест: percent возвращает 0, если уроков нет.',
              lines: [
                'import { describe, it, expect } from \'vitest\'',
                'import { percent } from \'./progress.js\'',
                'describe(\'percent\', () => {',
                '  it(\'возвращает 0, если уроков нет\', () => {',
                '    expect(percent(0, 0)).toBe(0)',
                '  })',
                '})',
              ],
              traps: ['    expect(percent(0, 0)).toBe(NaN)'],
              why: 'Без защиты 0 / 0 даёт NaN. Функция специально возвращает 0, тест это фиксирует.',
            },
          ],
        },
        {
          id: 'test-aaa',
          title: 'Структура теста: подготовка, действие, проверка',
          why: 'Тест, который трудно прочитать, через месяц удалят при первой поломке. Шаблон «Arrange — Act — Assert» и честные имена делают тест документацией.',
          learn: [
            { title: 'Vitest: expect (англ.)', url: 'https://vitest.dev/api/expect.html' },
            { title: 'Martin Fowler: Given When Then (англ.)', url: 'https://martinfowler.com/bliki/GivenWhenThen.html' },
          ],
          task: 'Напиши три теста для findNextLesson: всё пройдено, ничего не пройдено, пройдено частично. Имя каждого теста — фраза о поведении.',
          inApp: 'src/lib/progress.js',
          practice: [
            {
              type: 'parsons',
              q: 'Собери тест на подсчёт пройденных уроков.',
              lines: [
                'test(\'считает только отмеченные уроки\', () => {',
                '  const lessons = [{ id: \'a\' }, { id: \'b\' }, { id: \'c\' }]',
                '  const state = { done: { a: true, c: true } }',
                '  const result = countDone(lessons, state)',
                '  expect(result).toBe(2)',
                '})',
              ],
              traps: ['  expect(result).toBeTruthy()'],
              why: 'toBeTruthy пройдёт и при 1, и при 3. Проверка должна быть точной, иначе тест ничего не ловит.',
            },
            {
              type: 'concept',
              q: 'Какое имя теста лучше?',
              options: [
                { t: '\'возвращает первый непройденный урок\'', ok: true, why: 'Имя описывает поведение. Когда тест упадёт, сразу понятно, что сломалось.' },
                { t: '\'test 1\'', why: 'Ничего не говорит о том, что проверяется.' },
                { t: '\'findNextLesson\'', why: 'Это имя функции, а не поведения: что именно она должна делать?' },
                { t: '\'работает\'', why: 'Что значит «работает» — неизвестно.' },
              ],
            },
          ],
        },
        {
          id: 'test-mocks',
          title: 'Подмены: моки, заглушки, фейковое время',
          why: 'Код ходит в сеть, читает время и localStorage — в тестах это надо подменить. Если мокать всё подряд, тесты начинают проверять сами моки. Мокать надо только границы.',
          learn: [
            { title: 'Vitest: Mocking (англ.)', url: 'https://vitest.dev/guide/mocking.html' },
          ],
          task: 'Напиши тест для функции, которая сохраняет состояние в localStorage (storage.js). Проверь, что после saveState и loadState данные возвращаются. Отдельно — что битый JSON не роняет приложение.',
          inApp: 'src/lib/storage.js',
          practice: [
            {
              type: 'concept',
              q: 'Что разумно подменить в тесте функции «загрузить прогресс с сервера и показать процент»?',
              options: [
                { t: 'Только сетевой запрос: вернуть заготовленный ответ', ok: true, why: 'Сеть — граница системы: медленная и нестабильная. Подсчёт процента — твоя логика, её надо проверять настоящей.' },
                { t: 'И запрос, и функцию подсчёта процента', why: 'Тогда тест проверяет мок, а не код.' },
                { t: 'Ничего: пусть тест ходит на настоящий сервер', why: 'Тест станет медленным и будет падать из-за сети.' },
                { t: 'Весь модуль целиком', why: 'Тогда проверять нечего.' },
              ],
            },
            {
              type: 'concept',
              q: 'Как протестировать «показывать “Сохранено” через 800 мс после изменения», не ожидая реально?',
              options: [
                { t: 'Фейковые таймеры Vitest', ok: true, why: 'vi.useFakeTimers() и vi.advanceTimersByTime(800). Время в тесте двигается командой, тест проходит мгновенно и стабильно.' },
                { t: 'await new Promise(r => setTimeout(r, 800))', why: 'Работает, но тесты станут медленными и иногда нестабильными.' },
                { t: 'Поставить задержку 0 в коде ради теста', why: 'Менять поведение приложения ради теста нельзя.' },
                { t: 'Такое не тестируют', why: 'Тестируют, для этого и есть фейковое время.' },
              ],
            },
          ],
        },
        {
          id: 'test-components',
          title: 'Тесты компонентов: как пользователь',
          why: 'Хороший тест компонента нажимает кнопки и ищет текст, как человек. Тогда переименование класса или рефакторинг не ломает тесты, а настоящий баг — ломает.',
          learn: [
            { title: 'Testing Library: Guiding Principles (англ.)', url: 'https://testing-library.com/docs/guiding-principles' },
            { title: 'Testing Library: Which query should I use? (англ.)', url: 'https://testing-library.com/docs/queries/about#priority' },
          ],
          task: 'Напиши тест для концептуального вопроса: выбрать неверный вариант, нажать «Проверить», убедиться, что появилось объяснение. Ищи элементы по роли и тексту, а не по классам.',
          inApp: 'src/components/ConceptQuestion.jsx',
          practice: [
            {
              type: 'concept',
              q: 'Как лучше найти кнопку в тесте?',
              options: [
                { t: 'screen.getByRole(\'button\', { name: \'Проверить\' })', ok: true, why: 'Так её находит пользователь скринридера. Заодно тест проверяет доступность.' },
                { t: 'container.querySelector(\'.btn.btn-block\')', why: 'Тест сломается от смены классов, хотя для пользователя ничего не изменилось.' },
                { t: 'screen.getByTestId(\'check-button\')', why: 'Запасной вариант, когда по роли и тексту найти нельзя. Здесь можно.' },
                { t: 'container.firstChild.children[3]', why: 'Хрупко: любая правка разметки ломает тест.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери тест: неверный ответ показывает объяснение.',
              lines: [
                'test(\'показывает разбор неверного ответа\', async () => {',
                '  render(<ConceptQuestion exercise={ex} />)',
                '  await user.click(screen.getByRole(\'radio\', { name: /404/ }))',
                '  await user.click(screen.getByRole(\'button\', { name: \'Проверить\' }))',
                '  expect(screen.getByText(/сервер нашёлся/)).toBeInTheDocument()',
                '})',
              ],
              traps: ['  expect(component.state.selected).toBe(1)'],
              why: 'Внутреннее состояние компонента — деталь реализации. Проверяй то, что видит пользователь.',
            },
          ],
        },
        {
          id: 'test-e2e',
          title: 'Сквозные тесты в браузере',
          why: 'Юнит-тесты не заметят, что после деплоя сломалась сборка или роутинг. Один сквозной тест «открыть → пройти урок → перезагрузить → прогресс на месте» ловит то, что не видно по частям.',
          learn: [
            { title: 'Playwright: Getting started (англ.)', url: 'https://playwright.dev/docs/intro' },
            { title: 'Playwright: Best practices (англ.)', url: 'https://playwright.dev/docs/best-practices' },
          ],
          task: 'Напиши сценарий Playwright для этого приложения: открыть урок, решить задачу, отметить пройденным, перезагрузить страницу и проверить, что отметка осталась.',
          practice: [
            {
              type: 'parsons',
              code: false,
              q: 'Расставь шаги сквозного теста «прогресс сохраняется».',
              lines: [
                'Открыть приложение с чистым хранилищем',
                'Перейти в урок',
                'Нажать «Отметить пройденным»',
                'Перезагрузить страницу',
                'Проверить, что урок отмечен пройденным',
              ],
              traps: ['Подождать 10 секунд на всякий случай'],
              why: 'Фиксированные паузы делают тесты медленными и нестабильными. Playwright сам ждёт появления элементов.',
            },
            {
              type: 'concept',
              q: 'Почему сквозных тестов обычно мало, а юнит-тестов много?',
              options: [
                { t: 'Сквозные медленные и хрупкие', ok: true, why: 'Поэтому ими проверяют только главные сценарии. Подробные правила дешевле проверить юнит-тестами, а e2e — убедиться, что всё собрано вместе.' },
                { t: 'Сквозные тесты бесполезны', why: 'Они ловят то, что юнит-тесты не видят: сборку, роутинг, интеграцию.' },
                { t: 'Юнит-тесты проверяют больше', why: 'Они проверяют меньше за раз, но быстро и точно.' },
                { t: 'Сквозные тесты нельзя запускать в CI', why: 'Можно, Playwright отлично работает в GitHub Actions.' },
              ],
            },
          ],
        },
      ],
    },
  ],
}

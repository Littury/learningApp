// Курс «React». Уроки по порядку, внутри каждого — практика.
// id урока не меняй: по нему хранится прогресс. Порядок упражнений тоже.

export default {
  id: 'react',
  title: 'React',
  short: 'React',
  color: '#00A8CC',
  scene: 'react',
  tagline: 'Интерфейс из компонентов: состояние, эффекты, данные.',
  why: 'Основной стек вакансий junior frontend. У React-кода типичные ошибки повторяются: лишний useEffect, неверные ключи, состояние не там.',
  appStep: 'Переписать приложение на React',
  sections: [
    {
      title: 'Компоненты',
      lessons: [
        {
          id: 'm7-components',
          title: 'Компоненты и JSX',
          why: 'Компонент — единица мышления в React. Умение разбить экран на компоненты важнее синтаксиса.',
          learn: [
            { title: 'Your First Component', url: 'https://react.dev/learn/your-first-component' },
            { title: 'Writing Markup with JSX', url: 'https://react.dev/learn/writing-markup-with-jsx' },
          ],
          task: 'Нарисуй на бумаге экран урока и обведи компоненты. Сравни с тем, как это сделано в приложении.',
          inApp: 'src/pages/LessonPage.jsx',
          practice: [
            {
              type: 'concept',
              q: 'Чем JSX отличается от HTML?',
              options: [
                { t: 'Это JavaScript, а не HTML', ok: true, why: 'Отсюда className вместо class, выражения в {} и каждый тег — вызов функции. JSX выглядит как HTML, но сборщик превращает его в JS-код.' },
                { t: 'Ничем, это HTML внутри JS', why: 'Отличий много: className, htmlFor, {} и закрытые теги.' },
                { t: 'Браузер понимает JSX напрямую', why: 'Не понимает, его преобразует сборщик.' },
                { t: 'В JSX нельзя использовать переменные', why: 'Можно, в фигурных скобках. В этом весь смысл.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что не так?',
              code: 'function Title() {\n  return <h1>Урок</h1><p>Описание</p>\n}',
              options: [
                { t: 'Нужен один корневой элемент', ok: true, why: 'Оберни всё в <>…</>. return возвращает одно значение. Фрагмент группирует элементы без лишнего div.' },
                { t: 'Нельзя использовать h1 в компоненте', why: 'Можно любые теги.' },
                { t: 'Имя компонента должно быть с маленькой буквы', why: 'Наоборот: с большой. С маленькой React примет его за HTML-тег.' },
                { t: 'Всё в порядке', why: 'Два соседних элемента без обёртки — синтаксическая ошибка.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери карточку урока: галочка слева от названия.',
              lines: [
                'export function LessonCard({ lesson, done }) {',
                '  return (',
                '    <a className="card" href={\'#/lesson/\' + lesson.id}>',
                '      <span>{done ? \'✓\' : \'\'}</span>',
                '      <span>{lesson.title}</span>',
                '    </a>',
                '  )',
                '}',
              ],
              traps: ['    <a class="card" href={\'#/lesson/\' + lesson.id}>'],
              why: 'В JSX атрибут называется className: class — зарезервированное слово в JS.',
            },
          ],
        },
        {
          id: 'm7-state',
          title: 'Props и состояние',
          why: 'Главная ошибка — хранить в состоянии то, что можно вычислить. Отсюда рассинхрон и баги.',
          learn: [
            { title: 'Passing Props', url: 'https://react.dev/learn/passing-props-to-a-component' },
            { title: 'State: A Component\'s Memory', url: 'https://react.dev/learn/state-a-components-memory' },
            { title: 'Choosing the State Structure', url: 'https://react.dev/learn/choosing-the-state-structure' },
          ],
          task: 'Найди в этом приложении все useState. Для каждого объясни, почему это состояние, а не вычисление.',
          practice: [
            {
              type: 'concept',
              q: 'Что из этого должно быть состоянием?',
              options: [
                { t: 'Какие уроки отмечены', ok: true, why: 'Меняется от действий пользователя и ни из чего не вычисляется. Остальное считается из него.' },
                { t: 'Сколько уроков пройдено', why: 'Вычисляется из отметок. Если хранить отдельно, рано или поздно рассинхронизируется.' },
                { t: 'Процент прогресса', why: 'Вычисляется из числа пройденных и общего числа.' },
                { t: 'Первый непройденный урок', why: 'Находится через find по отметкам.' },
              ],
            },
            {
              type: 'concept',
              q: 'count был 0. Чему он станет после клика?',
              code: 'const [count, setCount] = useState(0)\n\nfunction addThree() {\n  setCount(count + 1)\n  setCount(count + 1)\n  setCount(count + 1)\n}',
              options: [
                { t: '1', ok: true, why: 'Во всём рендере count равен 0, три раза ставим 0 + 1. Для накопления нужно setCount((c) => c + 1).' },
                { t: '3', why: 'Так было бы с функцией: setCount((c) => c + 1).' },
                { t: '0', why: 'Обновление произойдёт, просто трижды одно и то же значение.' },
                { t: 'Ошибка: нельзя вызывать setCount несколько раз', why: 'Можно, React объединит обновления.' },
              ],
            },
            {
              type: 'concept',
              q: 'Почему процент прогресса не хранится в состоянии?',
              options: [
                { t: 'Он вычисляется из отметок', ok: true, why: 'Его считают при рендере. Второй источник правды рано или поздно разойдётся с первым. Правило react.dev: не храни в состоянии то, что можно вычислить.' },
                { t: 'useState не умеет хранить дробные числа', why: 'Умеет что угодно.' },
                { t: 'Так быстрее', why: 'Вычисление процента ничего не стоит, а дело в надёжности.' },
                { t: 'Процент хранится в localStorage', why: 'Там хранятся только отметки, процент считается.' },
              ],
            },
          ],
        },
        {
          id: 'react-render',
          title: 'Как React перерисовывает экран',
          why: 'Почему компонент «перерисовался», хотя ничего не менялось? Почему console.log выводит дважды? Без модели «состояние → рендер → коммит» любой баг в React выглядит мистикой.',
          learn: [
            { title: 'React: Render and Commit (англ.)', url: 'https://react.dev/learn/render-and-commit' },
            { title: 'React: State as a Snapshot (англ.)', url: 'https://react.dev/learn/state-as-a-snapshot' },
          ],
          task: 'Добавь console.log в компонент урока и в карточку курса. Отметь урок пройденным и посмотри, какие компоненты перерисовались. Объясни, почему в режиме разработки лог двойной (StrictMode).',
          inApp: 'src/main.jsx (StrictMode)',
          practice: [
            {
              type: 'concept',
              q: 'Что выведет console.log после клика?',
              code: 'const [count, setCount] = useState(0)\n\nfunction onClick() {\n  setCount(count + 1)\n  console.log(count)\n}',
              options: [
                { t: '0', ok: true, why: 'Состояние обновится только в следующем рендере. count в этом вызове — снимок значения на момент рендера. Новое значение придёт в следующем рендере.' },
                { t: '1', why: 'setCount не меняет переменную сразу, он просит React перерисовать.' },
                { t: 'undefined', why: 'count определён — это 0.' },
                { t: 'Ошибка: состояние нельзя логировать', why: 'Можно, просто увидишь старое значение.' },
              ],
            },
            {
              type: 'concept',
              q: 'Когда React перерисовывает компонент?',
              options: [
                { t: 'Изменилось состояние или родитель', ok: true, why: 'Компонент перерисовывается, когда меняется его состояние или перерисовывается родитель. Перерисовка родителя по умолчанию тянет за собой детей. Это нормально и обычно быстро.' },
                { t: 'Только когда меняются его props', why: 'Нет: дети перерисовываются вместе с родителем, даже если props те же (без memo).' },
                { t: 'Каждую секунду', why: 'React рисует по событию, а не по таймеру.' },
                { t: 'Когда меняется любая переменная в компоненте', why: 'Обычные переменные React не отслеживает. Только состояние.' },
              ],
            },
          ],
        },
        {
          id: 'react-conditional',
          title: 'Условный рендер',
          why: 'Классический баг: {count && <Badge />} рисует на экране «0». Ещё — вложенные тернарники в три этажа, которые никто не может прочитать. Условия в JSX надо писать осознанно.',
          learn: [
            { title: 'React: Conditional Rendering (англ.)', url: 'https://react.dev/learn/conditional-rendering' },
          ],
          task: 'Найди в CoursesPage.jsx все условия в JSX. Перепиши одно из них из && в тернарник и обратно, объясни, где какой вариант уместнее.',
          inApp: 'src/pages/CoursesPage.jsx',
          practice: [
            {
              type: 'concept',
              q: 'Ошибок нет (mistakes = 0). Что появится на экране?',
              code: '{mistakes && <ReviewLink count={mistakes} />}',
              options: [
                { t: 'Цифра 0', ok: true, why: '0 && … возвращает 0, а React рисует числа. Правильно: {mistakes > 0 && …}.' },
                { t: 'Ничего', why: 'Ничего не появилось бы для false, null или undefined. Ноль — число, его React покажет.' },
                { t: 'Ссылка с нулём ошибок', why: '&& не дойдёт до компонента: 0 — ложное значение.' },
                { t: 'Ошибка рендера', why: 'Ошибки нет, просто лишний ноль в интерфейсе.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери компонент: спиннер при загрузке, ошибку при сбое, иначе список.',
              lines: [
                'function Lessons({ status, items }) {',
                '  if (status === \'loading\') return <Spinner />',
                '  if (status === \'error\') return <ErrorMessage />',
                '  return <List items={items} />',
                '}',
              ],
              traps: [
                '  return status === \'loading\' ? <Spinner /> : status === \'error\' ? <ErrorMessage /> : <List items={items} />',
              ],
              why: 'Ранние return читаются как список правил. Вложенный тернарник делает то же самое, но читать его тяжело.',
            },
          ],
        },
        {
          id: 'm7-lists',
          title: 'Списки и ключи',
          why: 'Неправильный key даёт баги, которые проявляются только при удалении или сортировке. Частая ошибка — index в качестве key.',
          learn: [
            { title: 'Rendering Lists', url: 'https://react.dev/learn/rendering-lists' },
          ],
          task: 'Найди в коде все .map() в JSX и проверь, что ключи стабильные.',
          practice: [
            {
              type: 'concept',
              q: 'Почему index как key — плохо?',
              options: [
                { t: 'Состояние «переезжает» к соседу', ok: true, why: 'При удалении или сортировке ключи сдвигаются. React сопоставляет элементы по key. Сдвинулся key — React думает, что это тот же элемент.' },
                { t: 'React запрещает числа в key', why: 'Числа можно. Проблема в нестабильности.' },
                { t: 'Это медленнее', why: 'Главное — баги с состоянием, а не скорость.' },
                { t: 'index как key — нормально всегда, React сам разберётся', why: 'Только для статичных списков без состояния.' },
              ],
            },
            {
              type: 'concept',
              q: 'Какой key лучше для списка уроков?',
              options: [
                { t: 'lesson.id', ok: true, why: 'Уникален и не меняется при любых перестановках.' },
                { t: 'Math.random()', why: 'Новый ключ на каждый рендер: React каждый раз пересоздаёт все элементы.' },
                { t: 'lesson.title', why: 'Названия могут повторяться и меняться.' },
                { t: 'index', why: 'Сдвинется при удалении или сортировке.' },
              ],
            },
            {
              type: 'concept',
              q: 'Когда index как key допустим?',
              options: [
                { t: 'Список статичный и без состояния', ok: true, why: 'Например, статичный список ссылок. Тогда ключам нечему сдвигаться.' },
                { t: 'Когда список длинный', why: 'Длина не важна, важна стабильность.' },
                { t: 'Никогда', why: 'Для статичных списков он безопасен.' },
                { t: 'Когда нет времени придумывать id для каждого', why: 'Экономия времени сейчас обернётся отладкой потом.' },
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Состояние',
      lessons: [
        {
          id: 'react-state-shape',
          title: 'Как устроить состояние',
          why: 'Лишние useState заводят очень часто: список, отфильтрованный список, количество — и они рассинхронизируются. Главное правило: храни минимум, остальное вычисляй при рендере.',
          learn: [
            { title: 'React: Choosing the State Structure (англ.)', url: 'https://react.dev/learn/choosing-the-state-structure' },
            { title: 'React: Thinking in React (англ.)', url: 'https://react.dev/learn/thinking-in-react' },
          ],
          task: 'Посмотри, что хранит состояние этого приложения (useProgress.jsx): только отметки и результаты. Найди три значения, которые вычисляются из него на лету (например, процент или «следующий урок»).',
          inApp: 'src/hooks/useProgress.jsx',
          practice: [
            {
              type: 'concept',
              q: 'Что лишнее в этом компоненте?',
              code: 'const [lessons, setLessons] = useState(data)\nconst [doneCount, setDoneCount] = useState(0)\nconst [query, setQuery] = useState("")',
              options: [
                { t: 'doneCount', ok: true, why: 'Его можно посчитать из lessons при рендере. Отдельное состояние придётся обновлять вручную, и рано или поздно оно разойдётся с данными.' },
                { t: 'query', why: 'Строку поиска ввёл пользователь, вычислить её неоткуда — это настоящее состояние.' },
                { t: 'lessons', why: 'Если список меняется (отметки), ему место в состоянии.' },
                { t: 'Всё нужно', why: 'Количество пройденных — производное значение.' },
              ],
            },
            {
              type: 'concept',
              q: 'Где держать id выбранного урока: объект урока целиком или только id?',
              options: [
                { t: 'Только id', ok: true, why: 'А сам урок находить в списке при рендере. Если урок в списке изменится, копия в состоянии устареет. С id такого не бывает.' },
                { t: 'Объект целиком: так быстрее', why: 'Поиск по массиву занимает микросекунды, а рассинхрон — часы отладки.' },
                { t: 'И id, и объект', why: 'Дублирование — источник рассинхрона.' },
                { t: 'В localStorage', why: 'Это вопрос о структуре, а не о том, где хранить.' },
              ],
            },
          ],
        },
        {
          id: 'm7-forms',
          title: 'Формы и управляемые поля',
          why: 'Формы есть везде. Управляемое поле — это когда значение живёт в состоянии, а не в DOM.',
          learn: [
            { title: 'Reacting to Input with State', url: 'https://react.dev/learn/reacting-to-input-with-state' },
          ],
          task: 'Посмотри, как в концептуальном вопросе выбранный вариант живёт в состоянии, а не в DOM. Добавь в любой экран поле поиска по урокам как управляемое поле.',
          inApp: 'src/components/ConceptQuestion.jsx',
          practice: [
            {
              type: 'concept',
              q: 'Чем управляемое поле отличается от неуправляемого?',
              options: [
                { t: 'Где живёт значение: в React или в DOM', ok: true, why: 'У управляемого значение в состоянии React и меняется через onChange, у неуправляемого — в DOM. Управляемое легко проверять и менять из кода, например, очистить или подставить.' },
                { t: 'Управляемым полем управляет пользователь, а не код', why: 'Управляет React: значение задаёт состояние.' },
                { t: 'Неуправляемые поля не работают в React', why: 'Работают, их читают через ref.' },
                { t: 'Ничем', why: 'Разница в том, где хранится значение.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что будет с полем?',
              code: 'const [query, setQuery] = useState(\'\')\n\n<input value={query} />',
              options: [
                { t: 'В него нельзя ничего ввести', ok: true, why: 'React каждый рендер возвращает значение из query. Нужен onChange={(e) => setQuery(e.target.value)}. React ещё предупредит в консоли.' },
                { t: 'Работает как обычное поле', why: 'value без onChange делает поле «только для чтения».' },
                { t: 'Ошибка сборки', why: 'Сборка пройдёт, проблема видна только при вводе.' },
                { t: 'Значение сбросится, когда поле потеряет фокус', why: 'Ввести не получится вообще.' },
              ],
            },
            {
              type: 'concept',
              q: 'Сохранять введённое на каждую букву или по кнопке?',
              options: [
                { t: 'Зависит от цены потери данных', ok: true, why: 'На каждую букву — ничего не пропадёт. По кнопке — меньше записей, но можно потерять ввод при закрытии. Хороший ответ на собеседовании называет компромисс, а не «правильный» вариант.' },
                { t: 'Всегда по кнопке, иначе тормозит', why: 'Запись в localStorage на каждую букву для небольших данных почти бесплатна.' },
                { t: 'Всегда на каждую букву, так надёжнее', why: 'Для отправки на сервер это лишние запросы. Универсального ответа нет.' },
                { t: 'Не важно', why: 'Важно: от этого зависит, потеряет ли пользователь данные.' },
              ],
            },
          ],
        },
        {
          id: 'react-reducer',
          title: 'useReducer: логика состояния в одном месте',
          why: 'Когда у состояния много способов меняться (отметить, сбросить, загрузить копию, решить задачу), обработчики расползаются по компонентам. Редьюсер собирает все правила в одну чистую функцию, которую легко проверить тестом.',
          learn: [
            { title: 'React: Extracting State Logic into a Reducer (англ.)', url: 'https://react.dev/learn/extracting-state-logic-into-a-reducer' },
          ],
          task: 'Перепиши прогресс этого приложения на useReducer с действиями toggle, solve, reset. Напиши для редьюсера два теста: он чистая функция, это просто.',
          inApp: 'src/hooks/useProgress.jsx',
          practice: [
            {
              type: 'parsons',
              q: 'Собери редьюсер для отметок уроков.',
              lines: [
                'function reducer(state, action) {',
                '  switch (action.type) {',
                '    case \'toggle\':',
                '      return { ...state, [action.id]: !state[action.id] }',
                '    case \'reset\':',
                '      return {}',
                '    default:',
                '      return state',
                '  }',
                '}',
              ],
              traps: ['      state[action.id] = !state[action.id]'],
              why: 'Редьюсер возвращает новый объект и не меняет старый. Иначе React не заметит изменений.',
            },
            {
              type: 'concept',
              q: 'Почему в редьюсере нельзя делать fetch или писать в localStorage?',
              options: [
                { t: 'Редьюсер должен быть чистым', ok: true, why: 'Те же state и action — тот же результат, без побочных эффектов. React может вызвать редьюсер дважды (StrictMode). Побочные эффекты — в обработчиках событий или эффектах.' },
                { t: 'Внутри редьюсера нет доступа к window', why: 'Доступ есть, но пользоваться им там нельзя.' },
                { t: 'Это запрещено синтаксисом', why: 'Синтаксически можно, но это сломает предсказуемость.' },
                { t: 'Можно, если обернуть в try/catch', why: 'Проблема не в ошибках, а в повторных вызовах и непредсказуемости.' },
              ],
            },
          ],
        },
        {
          id: 'm7-sharing',
          title: 'Общее состояние и контекст',
          why: 'Где живёт состояние — главное архитектурное решение в React. От него зависит, сколько кода и багов будет.',
          learn: [
            { title: 'Sharing State Between Components', url: 'https://react.dev/learn/sharing-state-between-components' },
            { title: 'Passing Data Deeply with Context', url: 'https://react.dev/learn/passing-data-deeply-with-context' },
          ],
          task: 'Разберись, как прогресс попадает и в список, и в урок. Нарисуй схему.',
          inApp: 'src/hooks/useProgress.jsx',
          practice: [
            {
              type: 'concept',
              q: 'Прогресс нужен и списку курсов, и уроку. Где хранить состояние?',
              options: [
                { t: 'В ближайшем общем родителе (здесь — провайдер над App)', ok: true, why: 'Это «подъём состояния». Если компоненты далеко друг от друга, добавляют контекст.' },
                { t: 'В каждом компоненте свой useState', why: 'Получатся две копии, которые разойдутся.' },
                { t: 'Каждый компонент читает localStorage напрямую', why: 'При изменении в одном другой не узнает и не перерисуется.' },
                { t: 'В глобальной переменной', why: 'React не узнает об изменении и не перерисует компоненты.' },
              ],
            },
            {
              type: 'concept',
              q: 'Когда контекст — это перебор?',
              options: [
                { t: 'Данные нужны паре соседей', ok: true, why: 'Одному-двум соседним компонентам хватит props. Контекст прячет, откуда пришли данные. Это оправдано, когда props пришлось бы тащить через много уровней.' },
                { t: 'Никогда, контекст всегда лучше props', why: 'Props явные и проще читаются. Контекст — для глубоких деревьев.' },
                { t: 'Когда данных больше трёх полей', why: 'Количество полей тут ни при чём.' },
                { t: 'Когда приложение маленькое', why: 'Важно не размер приложения, а расстояние между компонентами.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери: контекст, затем провайдер, затем хук.',
              lines: [
                'const ProgressContext = createContext(null)',
                'export function ProgressProvider({ children }) {',
                '  const [state, setState] = useState(loadState)',
                '  return <ProgressContext.Provider value={{ state, setState }}>{children}</ProgressContext.Provider>',
                '}',
                'export function useProgress() {',
                '  return useContext(ProgressContext)',
                '}',
              ],
              traps: ['  const [state, setState] = useState(loadState())'],
              why: 'useState(loadState) передаёт функцию, и React вызовет её один раз. loadState() читал бы localStorage на каждом рендере.',
            },
          ],
        },
      ],
    },
    {
      title: 'За пределами рендера',
      lessons: [
        {
          id: 'm7-effects',
          title: 'useEffect: когда нужен, а когда нет',
          why: 'Лишний useEffect — одна из самых частых ошибок в React-коде. Это лишние рендеры и гонки данных.',
          learn: [
            { title: 'You Might Not Need an Effect', url: 'https://react.dev/learn/you-might-not-need-an-effect' },
            { title: 'Synchronizing with Effects', url: 'https://react.dev/learn/synchronizing-with-effects' },
          ],
          task: 'Найди в приложении все useEffect и объясни, с какой внешней системой каждый синхронизируется.',
          inApp: 'src/hooks/useProgress.jsx',
          practice: [
            {
              type: 'concept',
              q: 'Что не так?',
              code: 'const [items, setItems] = useState([])\nconst [count, setCount] = useState(0)\n\nuseEffect(() => {\n  setCount(items.length)\n}, [items])',
              options: [
                { t: 'Эффект и состояние не нужны', ok: true, why: 'count вычисляется из items: хватит const count = items.length. Эффект даёт лишний рендер и момент, когда count устарел. Типичная ошибка из «You Might Not Need an Effect».' },
                { t: 'Не хватает count в массиве зависимостей', why: 'Добавление count не исправит лишнее состояние.' },
                { t: 'Нужно useLayoutEffect', why: 'Проблема не в моменте запуска, а в том, что эффект вообще не нужен.' },
                { t: 'Всё правильно', why: 'Работает, но это лишнее состояние и лишний рендер.' },
              ],
            },
            {
              type: 'concept',
              q: 'С чем синхронизирует useEffect в useProgress?',
              options: [
                { t: 'С localStorage', ok: true, why: 'При каждом изменении состояния эффект записывает его. localStorage — внешняя система, а синхронизация с ней — законный повод для эффекта.' },
                { t: 'С сервером', why: 'Сервера в приложении нет.' },
                { t: 'С другими компонентами', why: 'Компоненты получают данные через контекст, эффект для этого не нужен.' },
                { t: 'С URL', why: 'Адресом занимается useHashRoute.' },
              ],
            },
            {
              type: 'concept',
              q: 'Зачем эффект возвращает функцию?',
              code: 'useEffect(() => {\n  window.addEventListener(\'hashchange\', onChange)\n  return () => window.removeEventListener(\'hashchange\', onChange)\n}, [])',
              options: [
                { t: 'Это очистка перед удалением', ok: true, why: 'Она снимает обработчик, когда компонент удаляется, иначе обработчики копятся. В StrictMode React нарочно монтирует компонент дважды, чтобы ты заметил забытую очистку.' },
                { t: 'Это возвращаемое значение эффекта для компонента', why: 'Компонент не получает его. React вызывает эту функцию сам.' },
                { t: 'Так эффект запустится повторно', why: 'Повторный запуск зависит от массива зависимостей.' },
                { t: 'Не нужна, браузер снимет обработчик сам', why: 'Не снимет: обработчик на window живёт, пока его не удалят.' },
              ],
            },
          ],
        },
        {
          id: 'react-refs',
          title: 'useRef: доступ к DOM и память без перерисовки',
          why: 'Фокус в поле, открытие <dialog>, прокрутка к элементу — для этого нужен ref. А если положить в ref то, что должно быть в состоянии, и экран перестаёт обновляться.',
          learn: [
            { title: 'React: Referencing Values with Refs (англ.)', url: 'https://react.dev/learn/referencing-values-with-refs' },
            { title: 'React: Manipulating the DOM with Refs (англ.)', url: 'https://react.dev/learn/manipulating-the-dom-with-refs' },
          ],
          task: 'Разбери Menu.jsx: как ref открывает <dialog>. В CoursesPage.jsx найди, как ref прокручивает активную вкладку курса в видимую область.',
          inApp: 'src/components/Menu.jsx',
          practice: [
            {
              type: 'concept',
              q: 'Чем ref отличается от состояния?',
              options: [
                { t: 'Изменение ref.current не вызывает перерисовку', ok: true, why: 'Поэтому в ref держат то, что не показывается на экране: DOM-узел, id таймера.' },
                { t: 'ref быстрее, его стоит использовать вместо useState', why: 'Если значение влияет на экран, ref не подойдёт: экран не обновится.' },
                { t: 'ref нельзя менять', why: 'Можно, ref.current — обычное изменяемое поле.' },
                { t: 'ref сбрасывается при каждом рендере', why: 'Наоборот, ref живёт между рендерами.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери поле поиска, которое получает фокус по кнопке.',
              lines: [
                'function Search() {',
                '  const input = useRef(null)',
                '  return (',
                '    <>',
                '      <input ref={input} />',
                '      <button onClick={() => input.current.focus()}>Искать</button>',
                '    </>',
                '  )',
                '}',
              ],
              traps: [
                '      <button onClick={() => document.querySelector(\'input\').focus()}>Искать</button>',
              ],
              why: 'querySelector найдёт первый input на странице, не обязательно твой. ref указывает точно на свой элемент.',
            },
          ],
        },
        {
          id: 'react-data',
          title: 'Загрузка данных: состояния, ошибки, гонки',
          why: 'fetch в useEffect часто пишут, забывая про ошибку, про «загрузку» и про гонку: пользователь быстро переключил вкладку, и старый ответ перезаписал новый. Эти три пропуска видны только тому, кто знает, где искать.',
          learn: [
            { title: 'React: Fetching data with Effects (англ.)', url: 'https://react.dev/learn/synchronizing-with-effects#fetching-data' },
            { title: 'React: You Might Not Need an Effect (англ.)', url: 'https://react.dev/learn/you-might-not-need-an-effect' },
            { title: 'TanStack Query (англ.)', url: 'https://tanstack.com/query/latest' },
          ],
          task: 'Сделай компонент, который грузит данные по выбранному id с тремя состояниями (загрузка, ошибка, данные). Защити от гонки флагом ignore в очистке эффекта. Включи в Network медленную сеть и пощёлкай быстро.',
          practice: [
            {
              type: 'parsons',
              q: 'Собери загрузку с защитой от гонки ответов.',
              lines: [
                'useEffect(() => {',
                '  let ignore = false',
                '  fetch(`/api/lessons/${id}`)',
                '    .then((r) => r.json())',
                '    .then((data) => {',
                '      if (!ignore) setLesson(data)',
                '    })',
                '  return () => {',
                '    ignore = true',
                '  }',
                '}, [id])',
              ],
              traps: ['}, [])'],
              why: 'Без id в зависимостях эффект не перезапустится при смене урока. Очистка помечает старый запрос как неактуальный.',
            },
            {
              type: 'concept',
              q: 'Пользователь быстро открыл урок 1, затем урок 2. Ответ для 1 пришёл позже. Что увидит пользователь без защиты?',
              options: [
                { t: 'Урок 1, хотя выбран урок 2', ok: true, why: 'Последним вызвался setLesson с данными урока 1. Это гонка: побеждает не последний запрос, а последний ответ.' },
                { t: 'Урок 2: React отменит старый запрос сам', why: 'React ничего не знает о твоих запросах и не отменяет их.' },
                { t: 'Ошибку', why: 'Ошибки не будет, просто данные не того урока.' },
                { t: 'Пустой экран', why: 'Оба ответа придут, вопрос в порядке.' },
              ],
            },
          ],
        },
        {
          id: 'm7-hooks',
          title: 'Кастомные хуки',
          why: 'Хук прячет логику от компонентов. Компонент говорит «что», хук знает «как».',
          learn: [
            { title: 'Reusing Logic with Custom Hooks', url: 'https://react.dev/learn/reusing-logic-with-custom-hooks' },
          ],
          task: 'Прочитай useProgress и useHashRoute. Объясни своими словами, что каждый делает и что возвращает.',
          inApp: 'src/hooks/',
          practice: [
            {
              type: 'concept',
              q: 'Два компонента вызывают один и тот же кастомный хук с useState внутри. Состояние у них общее?',
              options: [
                { t: 'Нет, у каждого вызова своё', ok: true, why: 'Хук переиспользует логику, а не данные. Чтобы данные были общими, нужен общий родитель или контекст, как в useProgress.' },
                { t: 'Да, хук хранит одно состояние на всех', why: 'Частое заблуждение. Каждый вызов хука — отдельный набор состояний.' },
                { t: 'Да, если хук в отдельном файле', why: 'Файл не влияет на то, как хранится состояние.' },
                { t: 'Кастомные хуки не могут использовать useState', why: 'Могут: в этом их смысл.' },
              ],
            },
            {
              type: 'concept',
              q: 'Почему имя кастомного хука начинается с use?',
              options: [
                { t: 'По нему линтер проверяет правила хуков', ok: true, why: 'Это соглашение с последствиями: rules-of-hooks работает по префиксу use.' },
                { t: 'Иначе функция не сможет вернуть значение', why: 'Вернуть значение может любая функция.' },
                { t: 'Так быстрее работает', why: 'Скорость ни при чём.' },
                { t: 'Просто красиво', why: 'Не только: от имени зависят проверки линтера.' },
              ],
            },
            {
              type: 'parsons',
              q: 'Собери упрощённый useHashRoute: следит за хэшем адреса.',
              lines: [
                'export function useHashRoute() {',
                '  const [hash, setHash] = useState(window.location.hash)',
                '  useEffect(() => {',
                '    const onChange = () => setHash(window.location.hash)',
                '    window.addEventListener(\'hashchange\', onChange)',
                '    return () => window.removeEventListener(\'hashchange\', onChange)',
                '  }, [])',
                '  return hash',
                '}',
              ],
              traps: ['  })'],
              why: 'Без массива зависимостей эффект перезапускается после каждого рендера: подписка снимается и ставится заново.',
            },
          ],
        },
      ],
    },
    {
      title: 'Приложение целиком',
      lessons: [
        {
          id: 'm7-routing',
          title: 'Навигация между экранами',
          why: 'URL — часть интерфейса: по нему можно вернуться назад или поделиться. Тут роутер маленький и самописный, чтобы было видно, как это работает.',
          learn: [
            { title: 'MDN: hashchange', url: 'https://developer.mozilla.org/ru/docs/Web/API/Window/hashchange_event' },
            { title: 'React Router', url: 'https://reactrouter.com' },
          ],
          task: 'Разберись в useHashRoute. Подумай, что изменится, если перейти на React Router.',
          inApp: 'src/hooks/useHashRoute.js',
          practice: [
            {
              type: 'concept',
              q: 'Почему тут адреса вида #/lesson/…, а не /lesson/…?',
              options: [
                { t: 'Хэш не уходит на сервер', ok: true, why: 'GitHub Pages не знает про /lesson/… и при обновлении отдал бы 404. Для адресов без хэша нужен сервер, который на любой путь отдаёт index.html. На Pages такого нет.' },
                { t: 'React не поддерживает обычные пути без #', why: 'Поддерживает, с роутером и правильным сервером.' },
                { t: 'Хэш быстрее', why: 'Дело не в скорости, а в хостинге.' },
                { t: 'Так требует iPhone', why: 'Safari работает с любыми адресами.' },
              ],
            },
            {
              type: 'concept',
              q: 'Что вернёт parse из useHashRoute для #/lesson/m4-vars?',
              code: 'function parse(hash) {\n  const parts = hash.replace(/^#\\/?/, \'\').split(\'/\').filter(Boolean)\n  return { page: parts[0] ?? \'home\', id: parts[1] }\n}',
              options: [
                { t: '{ page: \'lesson\', id: \'m4-vars\' }', ok: true, why: 'Убрали «#/», разбили по «/», получили [\'lesson\', \'m4-vars\'].' },
                { t: '{ page: \'home\', id: undefined }', why: 'Это для пустого хэша: parts[0] будет undefined.' },
                { t: '{ page: \'#\', id: \'lesson\' }', why: 'Решётку и слэш убирает replace в начале.' },
                { t: '{ page: \'m4-vars\', id: \'lesson\' }', why: 'Порядок как в адресе: сначала страница, потом id.' },
              ],
            },
            {
              type: 'concept',
              q: 'Когда стоит взять готовый роутер вместо своего?',
              options: [
                { t: 'Когда роутер перерос 20 строк', ok: true, why: 'Например, нужны вложенные маршруты, загрузка данных под маршрут, защищённые страницы. Свой роутер хорош, пока он 20 строк. Когда он растёт, ты пишешь React Router заново.' },
                { t: 'Всегда: свой роутер — плохая практика', why: 'Для простых случаев свой роутер нагляднее и без зависимостей.' },
                { t: 'Никогда', why: 'Готовые роутеры решают много граничных случаев.' },
                { t: 'Когда страниц больше трёх', why: 'Важно не количество страниц, а сложность навигации.' },
              ],
            },
          ],
        },
        {
          id: 'react-perf',
          title: 'Производительность: memo, useMemo и когда они не нужны',
          why: 'Всё подряд часто оборачивают в useMemo и useCallback «для производительности». Это усложняет код и почти никогда не ускоряет. Сначала измерь, потом оптимизируй.',
          learn: [
            { title: 'React: useMemo (англ.)', url: 'https://react.dev/reference/react/useMemo' },
            { title: 'React: memo (англ.)', url: 'https://react.dev/reference/react/memo' },
            { title: 'React Developer Tools: Profiler (англ.)', url: 'https://react.dev/learn/react-developer-tools' },
          ],
          task: 'Установи React DevTools, включи Profiler и запиши отметку урока. Найди самый долгий рендер. Реши, нужна ли тут оптимизация (подсказка: если меньше нескольких миллисекунд — нет).',
          practice: [
            {
              type: 'concept',
              q: 'В коде обернули в useMemo подсчёт пройденных уроков из 120 элементов. Это нужно?',
              code: 'const done = useMemo(() => lessons.filter((l) => state.done[l.id]).length, [lessons, state])',
              options: [
                { t: 'Скорее нет', ok: true, why: 'Фильтр 120 элементов занимает доли миллисекунды, а код стал сложнее. useMemo оправдан для заметно тяжёлых вычислений, подтверждённых Profiler-ом.' },
                { t: 'Да, useMemo всегда ускоряет', why: 'У useMemo есть своя цена: сравнение зависимостей и память.' },
                { t: 'Да, иначе будет бесконечный рендер', why: 'Подсчёт не вызывает рендеров.' },
                { t: 'Нет, useMemo устарел', why: 'Не устарел, просто нужен редко.' },
              ],
            },
            {
              type: 'parsons',
              code: false,
              q: 'Расставь шаги, когда интерфейс кажется медленным.',
              lines: [
                'Воспроизвести тормоза на реальном устройстве',
                'Записать Profiler и найти долгий рендер',
                'Понять причину: тяжёлое вычисление или лишние перерисовки',
                'Исправить причину самым простым способом',
                'Замерить снова',
              ],
              traps: ['Обернуть все функции в useCallback'],
              why: 'Оптимизация без измерения — гадание. А useCallback везде усложняет код без доказанной пользы.',
            },
          ],
        },
        {
          id: 'react-lazy',
          title: 'Ленивая загрузка и разделение кода',
          why: 'Приложение растёт, и пользователь качает код всех экранов, даже тех, куда не зайдёт. В этом приложении Firebase весит больше всего остального и грузится только при входе. Это решение надо уметь принять и объяснить.',
          learn: [
            { title: 'React: lazy (англ.)', url: 'https://react.dev/reference/react/lazy' },
            { title: 'Vite: Dynamic import (англ.)', url: 'https://vite.dev/guide/features#dynamic-import' },
          ],
          task: 'Собери приложение (npm run build) и посмотри, какие JS-файлы получились и сколько весят. Найди в firebase.js динамический import и объясни, почему Firebase лежит в отдельном файле.',
          inApp: 'src/lib/firebase.js',
          practice: [
            {
              type: 'concept',
              q: 'Что даёт import() вместо обычного import в начале файла?',
              code: 'async function loadFirebase() {\n  const { initializeApp } = await import(\'firebase/app\')\n}',
              options: [
                { t: 'Модуль скачается только при вызове', ok: true, why: 'Он выносится в отдельный файл. Сборщик режет бандл по динамическим импортам. Кто не входит в аккаунт — не качает Firebase.' },
                { t: 'Модуль грузится быстрее', why: 'Он грузится позже, а не быстрее. Выигрыш — в первой загрузке страницы.' },
                { t: 'Ничего, это другой синтаксис того же', why: 'Разница принципиальная: когда скачивается код.' },
                { t: 'Модуль перестаёт попадать в сборку', why: 'Он попадает, но в отдельный файл.' },
              ],
            },
            {
              type: 'concept',
              q: 'Где ленивая загрузка экрана точно не нужна?',
              options: [
                { t: 'Для главного экрана', ok: true, why: 'Его видят все сразу после открытия. Его всё равно надо скачать немедленно. Отдельный файл только добавит лишний запрос.' },
                { t: 'Для редкого экрана настроек', why: 'Как раз хороший кандидат.' },
                { t: 'Для тяжёлого редактора графиков', why: 'Отличный кандидат: тяжёлый и нужен не всем.' },
                { t: 'Для страницы входа с большой библиотекой', why: 'Это ровно случай Firebase в этом приложении.' },
              ],
            },
          ],
        },
      ],
    },
  ],
}

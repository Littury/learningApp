// Курс JavaScript, раздел «Данные»: уроки по PRIMM.
// Формат шагов описан в src/data/program.js. id задач не меняй: по ним хранится прогресс.

export default {
  'm4-objects': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-keys',
      run: true,
      q: 'Что выведет код?',
      code: `const lesson = { title: 'Flexbox', minutes: 20 }
console.log(lesson.time)
const key = 'minutes'
console.log(lesson.key, lesson[key])`,
      options: [
        { t: 'undefined, потом undefined 20', ok: true, why: 'Несуществующее поле — не ошибка, а undefined. `lesson.key` ищет поле с именем «key», а `lesson[key]` подставляет значение переменной: «minutes».' },
        { t: 'Ошибка на 2-й строке: поля time нет', why: 'Чтение отсутствующего поля возвращает undefined. Ошибка будет, только если читать поле у самого undefined: `lesson.time.hours`.' },
        { t: 'undefined, потом 20 20', why: 'Через точку имя поля пишется буквально. `lesson.key` — это поле «key», а его нет.' },
        { t: 'undefined, потом minutes 20', why: '`lesson.key` не подставляет переменную key. Он ищет поле с именем «key».' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-objects',
      code: `const lesson = { id: 'js-loops', title: 'Циклы', minutes: 25, tags: ['js', 'основы'] }

console.log(Object.keys(lesson))
console.log('minutes' in lesson, 'done' in lesson)
lesson.done = true
console.log(lesson)

for (const [key, value] of Object.entries(lesson)) {
  console.log(key, '→', value)
}

const lessons = [lesson, { id: 'm4-vars', title: 'Переменные', minutes: 15 }]
console.log(lessons.length, lessons[1].title, lessons[1].tags)
// Попробуй: lessons[1].tags.length — что случится и почему?`,
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Объект — набор «ключ → значение»

Объект описывает одну вещь: урок, пользователя, настройки. Массив — упорядоченный список таких вещей. Почти любые данные в приложении — это массив объектов.

- \`obj.title\` — читаем поле по имени, которое знаем заранее.
- \`obj[key]\` — имя поля лежит в переменной или содержит дефис: \`progress['m4-vars']\`.
- Чтение несуществующего поля даёт \`undefined\`, а не ошибку.
- Ошибка появляется на следующем шаге: \`undefined.length\` → TypeError.

### Как обойти объект

\`Object.keys(obj)\` — массив ключей, \`Object.values(obj)\` — значений, \`Object.entries(obj)\` — пар \`[ключ, значение]\`. Дальше с ними работают как с любым массивом.

### Объект как справочник

Когда нужно быстро найти что-то по id, удобнее объект, а не массив:

\`\`\`
const progress = { 'm4-vars': true, 'js-loops': false }
progress['m4-vars']   // true — без перебора всего списка
\`\`\`

> Claude часто хранит прогресс массивом и каждый раз ищет в нём через find. Для «пройден ли урок X» объект-справочник проще и быстрее.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-minutes',
      task: 'Функция считает сумму минут по всем урокам. Измени её: считай только **пройденные** уроки (`done: true`). Если у урока нет поля `minutes`, считай его за 0.',
      starter: `function doneMinutes(lessons) {
  let sum = 0
  for (const lesson of lessons) {
    sum = sum + lesson.minutes
  }
  return sum
}

console.log(doneMinutes([
  { title: 'Переменные', minutes: 15, done: true },
  { title: 'Циклы', minutes: 25, done: false },
  { title: 'Функции', done: true },
]))`,
      tests: [
        { name: 'два пройденных урока: 15 + 10 = 25', code: "eq(doneMinutes([{ minutes: 15, done: true }, { minutes: 10, done: true }, { minutes: 40, done: false }]), 25)" },
        { name: 'урок без minutes считается за 0', code: "eq(doneMinutes([{ minutes: 15, done: true }, { done: true }]), 15)" },
        { name: 'пустой список → 0', code: 'eq(doneMinutes([]), 0)' },
        { name: 'ничего не пройдено → 0', code: "eq(doneMinutes([{ minutes: 5 }, { minutes: 7, done: false }]), 0)" },
      ],
      hint: 'Внутри цикла сначала пропусти непройденные: `if (!lesson.done) continue`. Для отсутствующих минут подойдёт `lesson.minutes ?? 0`.',
      solution: `function doneMinutes(lessons) {
  let sum = 0
  for (const lesson of lessons) {
    if (!lesson.done) continue
    sum = sum + (lesson.minutes ?? 0)
  }
  return sum
}`,
    },
    {
      stage: 'make',
      type: 'code',
      id: 'k-group',
      task: 'Напиши `groupByModule(lessons)`. Она возвращает объект: ключ — `module` урока, значение — массив названий уроков этого модуля в исходном порядке.',
      starter: `function groupByModule(lessons) {
  const groups = {}
  // твой код
  return groups
}

console.log(groupByModule([
  { module: 'js', title: 'Циклы' },
  { module: 'css', title: 'Flexbox' },
  { module: 'js', title: 'Функции' },
]))`,
      tests: [
        { name: 'группирует по модулю', code: "eq(groupByModule([{ module: 'js', title: 'Циклы' }, { module: 'css', title: 'Flexbox' }, { module: 'js', title: 'Функции' }]), { js: ['Циклы', 'Функции'], css: ['Flexbox'] })" },
        { name: 'пустой список → {}', code: 'eq(groupByModule([]), {})' },
        { name: 'один модуль', code: "eq(groupByModule([{ module: 'git', title: 'Коммиты' }]), { git: ['Коммиты'] })" },
      ],
      hint: 'Для каждого урока: если `groups[lesson.module]` ещё нет, положи туда пустой массив. Потом добавь в него название через push.',
      solution: `function groupByModule(lessons) {
  const groups = {}
  for (const lesson of lessons) {
    if (!groups[lesson.module]) groups[lesson.module] = []
    groups[lesson.module].push(lesson.title)
  }
  return groups
}`,
    },
    {
      stage: 'challenge',
      type: 'trace',
      id: 't-object',
      q: 'Запиши значения выражений после указанных строк.',
      code: `const user = { name: 'Аня', tags: [] }
const key = 'name'
user[key] = 'Боря'
user.tags.push('js')
user.age = 20`,
      columns: ['user.tags.length', 'Object.keys(user).length', "'age' in user"],
      rows: [
        { label: 'после строки 3', cells: ['0', '2', 'false'] },
        { label: 'после строки 4', cells: ['1', '2', 'false'] },
        { label: 'после строки 5', cells: ['1', '3', 'true'] },
      ],
      why: 'Строка 3 меняет существующее поле name: ключей по-прежнему два. push меняет массив внутри объекта, а не набор ключей. Новое поле age добавляет третий ключ.',
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-lookup',
      symptom: 'Для любого урока выводится «Без названия», хотя названия в справочнике есть.',
      task: 'Функция должна вернуть название урока по id из справочника `titles`, а для неизвестного id — «Без названия».',
      starter: `const titles = { 'm4-vars': 'Переменные', 'js-loops': 'Циклы' }

function titleOf(id) {
  return titles.id ?? 'Без названия'
}

console.log(titleOf('js-loops'))`,
      tests: [
        { name: "titleOf('js-loops') → 'Циклы'", code: "eq(titleOf('js-loops'), 'Циклы')" },
        { name: "titleOf('m4-vars') → 'Переменные'", code: "eq(titleOf('m4-vars'), 'Переменные')" },
        { name: "titleOf('nope') → 'Без названия'", code: "eq(titleOf('nope'), 'Без названия')" },
      ],
      hint: '`titles.id` ищет поле, которое буквально называется «id». Чтобы подставить значение переменной, нужны квадратные скобки.',
      solution: `const titles = { 'm4-vars': 'Переменные', 'js-loops': 'Циклы' }

function titleOf(id) {
  return titles[id] ?? 'Без названия'
}`,
    },
  ],

  'js-destructuring': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-defaults',
      run: true,
      q: 'Что выведет код?',
      code: `function card({ title, level = 'новичок', tags = [] }) {
  return title + ' / ' + level + ' / ' + tags.length
}
console.log(card({ title: 'CSS', level: undefined }))
console.log(card({ title: 'JS', level: null }))`,
      options: [
        { t: 'CSS / новичок / 0, потом JS / null / 0', ok: true, why: 'Значение по умолчанию срабатывает только для undefined. null — это «значение есть, и оно пустое», поэтому оно проходит как есть.' },
        { t: 'CSS / новичок / 0, потом JS / новичок / 0', why: 'Так работал бы `level ?? \'новичок\'`. Но умолчание в деструктуризации реагирует только на undefined.' },
        { t: 'CSS / undefined / 0, потом JS / null / 0', why: 'Если поле передали как undefined, это то же самое, что не передали: умолчание сработает.' },
        { t: 'Ошибка: tags не передан', why: 'Для tags есть умолчание `[]`, поэтому tags.length = 0.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-destructuring',
      code: `const lesson = { id: 'm4-vars', title: 'Переменные', minutes: 15, done: false }

const { title, minutes: time, author = 'команда' } = lesson
console.log(title, time, author)

const { id, ...rest } = lesson
console.log(id, rest)

const [first, second = 'нет', ...others] = ['HTML', 'CSS', 'JS', 'React']
console.log(first, second, others)

// Порядок важен: что правее, то и победит
console.log({ ...lesson, done: true })
console.log({ done: true, ...lesson })

let a = 1
let b = 2;
[a, b] = [b, a]
console.log(a, b)`,
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Деструктуризация — достать поля в переменные

\`\`\`
const { title, minutes } = lesson      // из объекта — по имени
const [first, second] = list           // из массива — по позиции
\`\`\`

- Переименовать: \`const { minutes: time } = lesson\`.
- Значение по умолчанию: \`const { level = 'новичок' } = lesson\`. Срабатывает **только для undefined**, null проходит как есть.
- Остаток: \`const { id, ...rest } = lesson\` — в rest всё, кроме id.

### Spread — разложить в новый объект или массив

\`{ ...lesson, done: true }\` создаёт **новый** объект: копирует все поля lesson, потом перезаписывает done. Что написано правее, то и победит. Поэтому \`{ done: true, ...lesson }\` оставит старое done.

Spread копирует **один уровень**. Вложенные объекты и массивы остаются общими с оригиналом. Это разберём в уроке про ссылки.

### Где это в React

\`function Card({ title, done = false })\` — деструктуризация пропсов. \`const [count, setCount] = useState(0)\` — деструктуризация массива. \`setLesson({ ...lesson, done: true })\` — обновление через spread.

> Если Claude пишет \`props.lesson.title\` пять раз подряд, попроси деструктурировать: \`const { title } = props.lesson\`. Код станет короче, а опечатку в имени поля видно сразу.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-with-done',
      task: 'Функция отмечает урок пройденным, но меняет исходный объект. Перепиши её так, чтобы она возвращала **новый** объект с `done: true`, а исходный не трогала.',
      starter: `function withDone(lesson) {
  lesson.done = true
  return lesson
}

const original = { id: 'm4-vars', title: 'Переменные', done: false }
const updated = withDone(original)
console.log(original.done, updated.done)`,
      tests: [
        { name: 'у результата done: true', code: "eq(withDone({ id: 'a', done: false }).done, true)" },
        { name: 'остальные поля сохранились', code: "eq(withDone({ id: 'a', title: 'T', done: false }), { id: 'a', title: 'T', done: true })" },
        { name: 'исходный объект не изменился', code: "const src = { id: 'a', done: false }; withDone(src); eq(src.done, false)" },
        { name: 'вернулся новый объект', code: "const src = { id: 'a', done: false }; ok(withDone(src) !== src, 'функция вернула тот же объект')" },
      ],
      hint: 'Собери новый объект из старого и перезапиши одно поле: `{ ...lesson, done: true }`.',
      solution: `function withDone(lesson) {
  return { ...lesson, done: true }
}`,
    },
    {
      stage: 'make',
      type: 'code',
      id: 'k-split',
      task: 'Напиши `splitFirst(list)`. Она возвращает объект `{ first, rest }`: первый элемент и массив всех остальных. Используй деструктуризацию массива.',
      starter: `function splitFirst(list) {
  // твой код
}

console.log(splitFirst(['HTML', 'CSS', 'JS']))`,
      tests: [
        { name: "['HTML', 'CSS', 'JS'] → first 'HTML', rest ['CSS', 'JS']", code: "eq(splitFirst(['HTML', 'CSS', 'JS']), { first: 'HTML', rest: ['CSS', 'JS'] })" },
        { name: 'один элемент → rest пустой', code: "eq(splitFirst([1]), { first: 1, rest: [] })" },
        { name: 'пустой массив → first undefined, rest []', code: 'eq(splitFirst([]), { first: undefined, rest: [] })' },
      ],
      hint: '`const [first, ...rest] = list` — и верни `{ first, rest }`. Короткая запись `{ first }` означает `{ first: first }`.',
      solution: `function splitFirst(list) {
  const [first, ...rest] = list
  return { first, rest }
}`,
    },
    {
      stage: 'challenge',
      type: 'trace',
      id: 't-spread',
      hard: true,
      q: 'Запиши значения после каждой строки. Если переменной ещё нет, ячейка заполнена прочерком.',
      code: `const a = { x: 1, y: 2 }
const b = { ...a, y: 5 }
const c = { y: 9, ...a }
const [p, , q = 7] = [10, 20]`,
      columns: ['b.y', 'c.y', 'p', 'q'],
      rows: [
        { label: 'после строки 2', cells: ['5', { v: '—', given: true }, { v: '—', given: true }, { v: '—', given: true }] },
        { label: 'после строки 3', cells: [{ v: '5', given: true }, '2', { v: '—', given: true }, { v: '—', given: true }] },
        { label: 'после строки 4', cells: [{ v: '5', given: true }, { v: '2', given: true }, '10', '7'] },
      ],
      why: 'В b поле y записано после spread и перезаписало 2 на 5. В c наоборот: spread идёт вторым и затирает 9 значением 2. В массиве всего два элемента: пустое место между запятыми пропускает 20, а третьего элемента нет — срабатывает умолчание 7.',
    },
    {
      stage: 'challenge',
      type: 'review',
      id: 'r-props',
      q: 'Claude написал функцию, которая готовит данные для карточки урока. Найди строки, которые портят чужие данные.',
      code: `function cardData(props) {
  const { title, minutes } = props.lesson
  const { done = false } = props.lesson
  const tags = props.lesson.tags
  tags.push('новое')
  const view = Object.assign(props.settings, { compact: true })
  return { title, minutes, done, tags, view }
}`,
      issues: [
        { lines: [5], title: 'push в чужой массив', why: 'tags — та же ссылка, что props.lesson.tags. push меняет данные родителя. Нужно `const tags = [...props.lesson.tags, \'новое\']`.' },
        { lines: [6], title: 'Object.assign меняет первый аргумент', why: 'Object.assign пишет поля в первый объект, то есть в props.settings. Правильно: `{ ...props.settings, compact: true }`.' },
      ],
      fine: {
        2: 'Деструктуризация только читает поля, ничего не меняя.',
        3: 'Умолчание для done — нормальная практика.',
        4: 'Сама по себе ссылка на массив безопасна, пока его не меняют.',
      },
      hard: true,
    },
  ],

  'js-references': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-copy',
      run: true,
      q: 'Что выведет код?',
      code: `const a = [1, 2]
const b = [...a]
const c = a
b.push(3)
c.push(4)
console.log(a, b)`,
      options: [
        { t: '[1, 2, 4] [1, 2, 3]', ok: true, why: 'b — новый массив, его push на a не влияет. c — та же ссылка, что a, поэтому push через c меняет a.' },
        { t: '[1, 2] [1, 2, 3]', why: 'c = a не копирует массив. Это второе имя для того же массива, и push через c виден в a.' },
        { t: '[1, 2, 3, 4] [1, 2, 3, 4]', why: 'Spread создал отдельный массив. Изменения b и a больше не связаны.' },
        { t: '[1, 2, 4] [1, 2, 3, 4]', why: 'b скопирован до того, как в a добавили 4. Дальше это независимые массивы.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-references',
      code: `console.log({ a: 1 } === { a: 1 })   // два разных объекта
const x = { a: 1 }
const y = x
console.log(x === y)                  // одна ссылка

const user = { name: 'Аня', settings: { theme: 'dark' } }
const shallow = { ...user }
shallow.name = 'Боря'
shallow.settings.theme = 'light'
console.log(user.name, user.settings.theme)

const deep = structuredClone(user)
deep.settings.theme = 'blue'
console.log(user.settings.theme, deep.settings.theme)`,
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Переменная хранит не объект, а ссылку на него

Примитивы (числа, строки, boolean) копируются целиком: \`let b = a\` — и это две независимые переменные.

С объектами и массивами иначе. \`const c = a\` не копирует массив, а даёт ему второе имя. Изменение через любое имя видно через все.

### === сравнивает ссылки

\`{ a: 1 } === { a: 1 }\` — false: это два разных объекта, хоть и одинаковых на вид. Поэтому React замечает изменение, только если появился **новый** объект или массив.

### Как скопировать

- \`[...list]\`, \`{ ...obj }\` — поверхностная копия: верхний уровень новый, вложенные объекты общие.
- \`structuredClone(obj)\` — глубокая копия всех уровней.
- \`map\`, \`filter\`, \`slice\`, \`concat\` возвращают новый массив. \`push\`, \`splice\`, \`sort\`, \`reverse\` меняют существующий.

\`\`\`
// обновить один элемент, не трогая остальные
const next = lessons.map((l) => (l.id === id ? { ...l, done: true } : l))
\`\`\`

> Если Claude пишет \`lessons.push(x); setLessons(lessons)\`, экран не обновится: массив тот же самый. Нужно \`setLessons([...lessons, x])\`.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-toggle',
      task: 'Функция переключает `done` у урока, но меняет исходный массив. Перепиши её «без мутаций»: верни **новый** массив, где у нужного урока **новый** объект, а остальные уроки — те же самые объекты.',
      starter: `function toggleDone(lessons, id) {
  const lesson = lessons.find((l) => l.id === id)
  lesson.done = !lesson.done
  return lessons
}

const list = [{ id: 'a', done: false }, { id: 'b', done: false }]
const next = toggleDone(list, 'a')
console.log(list[0].done, next[0].done, list === next)`,
      tests: [
        { name: 'нужный урок переключился', code: "const r = toggleDone([{ id: 'a', done: false }, { id: 'b', done: false }], 'a'); eq(r, [{ id: 'a', done: true }, { id: 'b', done: false }])" },
        { name: 'исходный массив не изменился', code: "const src = [{ id: 'a', done: false }]; toggleDone(src, 'a'); eq(src, [{ id: 'a', done: false }])" },
        { name: 'вернулся новый массив', code: "const src = [{ id: 'a', done: false }]; ok(toggleDone(src, 'a') !== src, 'вернулся тот же массив')" },
        { name: 'неизменённые уроки — те же объекты', code: "const src = [{ id: 'a', done: false }, { id: 'b', done: true }]; ok(toggleDone(src, 'a')[1] === src[1], 'урок b скопирован без нужды')" },
      ],
      hint: 'Пройди массив через `map`. Для урока с нужным id верни `{ ...l, done: !l.done }`, для остальных — сам `l`.',
      solution: `function toggleDone(lessons, id) {
  return lessons.map((l) => (l.id === id ? { ...l, done: !l.done } : l))
}`,
    },
    {
      stage: 'make',
      type: 'code',
      id: 'k-add-tag',
      hard: true,
      task: 'Напиши `addTag(user, tag)`. Она возвращает новый объект пользователя, в массиве `tags` которого добавлен `tag`. Ни сам `user`, ни его массив `tags` меняться не должны.',
      starter: `function addTag(user, tag) {
  // твой код
}

const anya = { name: 'Аня', tags: ['css'] }
const next = addTag(anya, 'js')
console.log(anya.tags, next.tags)`,
      tests: [
        { name: 'в результате есть новый тег', code: "eq(addTag({ name: 'А', tags: ['css'] }, 'js'), { name: 'А', tags: ['css', 'js'] })" },
        { name: 'исходный массив tags не изменился', code: "const u = { name: 'А', tags: ['css'] }; addTag(u, 'js'); eq(u.tags, ['css'])" },
        { name: 'tags в результате — новый массив', code: "const u = { name: 'А', tags: [] }; ok(addTag(u, 'js').tags !== u.tags, 'массив tags общий с исходным')" },
        { name: 'вернулся новый объект', code: "const u = { name: 'А', tags: [] }; ok(addTag(u, 'js') !== u, 'вернулся тот же объект')" },
      ],
      hint: 'Одного `{ ...user }` мало: массив tags останется общим. Скопируй и его: `tags: [...user.tags, tag]`.',
      solution: `function addTag(user, tag) {
  return { ...user, tags: [...user.tags, tag] }
}`,
    },
    {
      stage: 'challenge',
      type: 'trace',
      id: 't-refs',
      q: 'Запиши значения полей после указанных строк.',
      code: `const x = { n: 1 }
const y = x
const z = { ...x }
y.n = 2
z.n = 3`,
      columns: ['x.n', 'y.n', 'z.n'],
      rows: [
        { label: 'после строки 3', cells: ['1', '1', '1'] },
        { label: 'после строки 4', cells: ['2', '2', '1'] },
        { label: 'после строки 5', cells: ['2', '2', '3'] },
      ],
      why: 'x и y — одна и та же ссылка, поэтому y.n = 2 видно и через x. z — копия, она живёт отдельно.',
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-shallow',
      hard: true,
      symptom: 'Аня отключила push-уведомления, и они отключились у всех пользователей, созданных после неё.',
      task: 'Каждый новый профиль должен получать свою копию настроек по умолчанию. Изменения в одном профиле не должны влиять ни на другие профили, ни на `defaults`.',
      starter: `const defaults = { theme: 'light', notify: { email: true, push: true } }

function createProfile(name) {
  return { name, settings: { ...defaults } }
}

const anya = createProfile('Аня')
anya.settings.notify.push = false
const boris = createProfile('Боря')
console.log(boris.settings.notify.push)`,
      tests: [
        { name: 'новый профиль получает push: true', code: "const a = createProfile('A'); a.settings.notify.push = false; eq(createProfile('B').settings.notify.push, true)" },
        { name: 'defaults не меняются', code: "const a = createProfile('A'); a.settings.notify.email = false; eq(defaults.notify.email, true)" },
        { name: 'тема по-прежнему копируется', code: "eq(createProfile('C').settings.theme, 'light')" },
      ],
      hint: 'Spread копирует только верхний уровень: notify у всех профилей — один и тот же объект. Нужна глубокая копия: `structuredClone(defaults)`. Или скопируй notify отдельно.',
      solution: `const defaults = { theme: 'light', notify: { email: true, push: true } }

function createProfile(name) {
  return { name, settings: structuredClone(defaults) }
}`,
    },
  ],

  'm4-array-methods': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-map-return',
      run: true,
      q: 'Что выведет код?',
      code: `const nums = [1, 2, 3]
const a = nums.map((n) => { n * 2 })
const b = nums.map((n) => n * 2)
console.log(a, b)`,
      options: [
        { t: '[undefined, undefined, undefined] [2, 4, 6]', ok: true, why: 'С фигурными скобками стрелка становится телом функции, и нужен явный return. Без него функция возвращает undefined.' },
        { t: '[2, 4, 6] [2, 4, 6]', why: 'В первом map фигурные скобки — это тело функции, а не объект. Результат умножения никуда не возвращается.' },
        { t: '[] [2, 4, 6]', why: 'map всегда возвращает массив той же длины. Просто в нём лежат undefined.' },
        { t: 'Ошибка синтаксиса во 2-й строке', why: 'Синтаксис корректный: это функция с телом, просто без return.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-arrays',
      code: `const lessons = [
  { title: 'Переменные', minutes: 15, done: true },
  { title: 'Циклы', minutes: 25, done: false },
  { title: 'Функции', minutes: 30, done: false },
]

console.log(lessons.map((l) => l.title))
console.log(lessons.filter((l) => !l.done).length)
console.log(lessons.find((l) => l.minutes > 20))
console.log(lessons.some((l) => l.done), lessons.every((l) => l.done))
console.log(lessons.reduce((sum, l) => sum + l.minutes, 0))

// Ловушка sort: без функции сравнивает как строки
console.log([10, 9, 1].sort())
console.log([10, 9, 1].sort((a, b) => a - b))`,
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Каждый метод отвечает на свой вопрос

- \`map\` — «преврати каждый элемент в другой». Длина та же.
- \`filter\` — «оставь подходящие». Новый массив, может быть пустым.
- \`find\` — «дай первый подходящий». Элемент или undefined.
- \`some\` / \`every\` — «есть ли хоть один» / «все ли». true или false.
- \`reduce\` — «сверни всё в одно значение»: сумму, объект, строку.

Выбор метода — это вопрос к данным. Нужен один урок — find, а не \`filter(...)[0]\`.

### Колбэк должен вернуть значение

\`(n) => n * 2\` возвращает результат сразу. \`(n) => { n * 2 }\` — тело функции без return, она вернёт undefined. Самая частая ошибка в map.

### Какие методы меняют массив

map, filter, find, reduce, slice, concat — **не меняют**, возвращают новое. sort, reverse, push, splice — **меняют** исходный массив. В React перед sort делают копию: \`[...list].sort(...)\`.

### reduce без начального значения

\`[].reduce((a, b) => a + b)\` падает с TypeError: свернуть пустой массив не из чего. Всегда передавай второй аргумент: \`reduce(fn, 0)\`.

> Длинную цепочку \`filter → map → sort\` от Claude читай по шагам: что приходит на вход каждого метода и что выходит.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-chain',
      task: 'Сейчас функция возвращает названия всех уроков. Измени её: только **непройденные** уроки, **по возрастанию** `minutes`. Исходный массив не должен меняться.',
      starter: `function nextTitles(lessons) {
  return lessons.map((l) => l.title)
}

console.log(nextTitles([
  { title: 'Функции', minutes: 30, done: false },
  { title: 'Переменные', minutes: 15, done: true },
  { title: 'Циклы', minutes: 25, done: false },
]))`,
      tests: [
        { name: 'только непройденные, от коротких к длинным', code: "eq(nextTitles([{ title: 'Ф', minutes: 30 }, { title: 'П', minutes: 15, done: true }, { title: 'Ц', minutes: 25 }]), ['Ц', 'Ф'])" },
        { name: 'сортировка чисел, а не строк: 5 раньше 10', code: "eq(nextTitles([{ title: 'A', minutes: 10 }, { title: 'B', minutes: 5 }]), ['B', 'A'])" },
        { name: 'исходный массив не изменился', code: "const src = [{ title: 'A', minutes: 10 }, { title: 'B', minutes: 5 }]; nextTitles(src); eq(src.map((l) => l.title), ['A', 'B'])" },
      ],
      hint: 'Порядок: `filter` → `sort((a, b) => a.minutes - b.minutes)` → `map`. filter уже возвращает новый массив, поэтому sort после него исходный не тронет.',
      solution: `function nextTitles(lessons) {
  return lessons
    .filter((l) => !l.done)
    .sort((a, b) => a.minutes - b.minutes)
    .map((l) => l.title)
}`,
    },
    {
      stage: 'make',
      type: 'code',
      id: 'k-stats',
      task: 'Напиши `stats(lessons)`. Она возвращает объект `{ total, done, minutesLeft }`: сколько всего уроков, сколько пройдено и сколько минут осталось на непройденные.',
      starter: `function stats(lessons) {
  // твой код
}

console.log(stats([
  { minutes: 15, done: true },
  { minutes: 25, done: false },
  { minutes: 30, done: false },
]))`,
      tests: [
        { name: 'три урока, один пройден', code: 'eq(stats([{ minutes: 15, done: true }, { minutes: 25, done: false }, { minutes: 30, done: false }]), { total: 3, done: 1, minutesLeft: 55 })' },
        { name: 'пустой список', code: 'eq(stats([]), { total: 0, done: 0, minutesLeft: 0 })' },
        { name: 'всё пройдено', code: 'eq(stats([{ minutes: 10, done: true }]), { total: 1, done: 1, minutesLeft: 0 })' },
      ],
      hint: 'total — это length. done — длина отфильтрованного массива. Для minutesLeft отфильтруй непройденные и сверни через `reduce((sum, l) => sum + l.minutes, 0)`.',
      solution: `function stats(lessons) {
  const left = lessons.filter((l) => !l.done)
  return {
    total: lessons.length,
    done: lessons.length - left.length,
    minutesLeft: left.reduce((sum, l) => sum + l.minutes, 0),
  }
}`,
    },
    {
      stage: 'challenge',
      type: 'trace',
      id: 't-reduce',
      stepLabel: 'Вызов колбэка',
      q: 'Пройди reduce по шагам: что приходит в колбэк и что он возвращает.',
      code: `const items = [3, 5, 2]
const total = items.reduce((acc, n) => acc + n * 2, 1)`,
      columns: ['acc', 'n', 'вернёт'],
      rows: [
        { label: '1-й', cells: ['1', '3', '7'] },
        { label: '2-й', cells: ['7', '5', '17'] },
        { label: '3-й', cells: ['17', '2', '21'] },
      ],
      why: 'acc на первом шаге — начальное значение 1. Дальше в acc попадает то, что вернул предыдущий вызов. Итог total = 21.',
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-sort',
      hard: true,
      symptom: 'Топ-3 показывает игроков с наименьшими очками, а после вызова перемешался и исходный список в таблице.',
      task: 'Функция должна вернуть трёх игроков с наибольшими очками (от большего к меньшему) и не менять исходный массив.',
      starter: `function top3(players) {
  return players.sort((a, b) => a.score - b.score).slice(0, 3)
}

const players = [
  { name: 'Аня', score: 25 },
  { name: 'Боря', score: 100 },
  { name: 'Вика', score: 40 },
  { name: 'Гоша', score: 5 },
]
console.log(top3(players).map((p) => p.name))
console.log(players.map((p) => p.name))`,
      tests: [
        { name: 'топ по убыванию очков', code: "eq(top3([{ name: 'А', score: 25 }, { name: 'Б', score: 100 }, { name: 'В', score: 40 }, { name: 'Г', score: 5 }]).map((p) => p.name), ['Б', 'В', 'А'])" },
        { name: 'исходный порядок не изменился', code: "const src = [{ name: 'А', score: 1 }, { name: 'Б', score: 9 }]; top3(src); eq(src.map((p) => p.name), ['А', 'Б'])" },
        { name: 'меньше трёх игроков — вернуть всех', code: "eq(top3([{ name: 'А', score: 1 }]).length, 1)" },
      ],
      hint: 'Две ошибки. sort меняет массив, на котором вызван, поэтому сначала скопируй: `[...players]`. А `a.score - b.score` сортирует по возрастанию; для убывания поменяй местами.',
      solution: `function top3(players) {
  return [...players].sort((a, b) => b.score - a.score).slice(0, 3)
}`,
    },
    {
      stage: 'challenge',
      type: 'review',
      id: 'r-arrays',
      q: 'Claude обработал список уроков. Найди строки с багами.',
      code: `const lessons = getLessons()
const titles = lessons.map((l) => l.title)
const done = lessons.filter((l) => l.done = true)
const next = lessons.find((l) => !l.done)
const minutes = lessons.map((l) => l.minutes).reduce((a, b) => a + b)
console.log(titles, done.length, next, minutes)`,
      issues: [
        { lines: [3], title: '= вместо ===', why: 'Это присваивание: колбэк ставит done = true каждому уроку и возвращает true. filter вернёт всё, а исходные данные испорчены. Из-за этого и next в строке 4 всегда будет undefined.' },
        { lines: [5], title: 'reduce без начального значения', why: 'Если уроков нет, reduce на пустом массиве бросит TypeError. Нужно `reduce((a, b) => a + b, 0)`.' },
      ],
      fine: {
        2: 'map для получения названий — то, что нужно.',
        4: 'find — правильный выбор, когда нужен один элемент. Сломан он из-за строки 3, а не сам по себе.',
      },
      hard: true,
    },
  ],

  'm4-scope': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-shadow',
      run: true,
      q: 'Что выведет код?',
      code: `let count = 0
function inc() {
  let count = 10
  count++
  return count
}
console.log(inc(), inc(), count)`,
      options: [
        { t: '11 11 0', ok: true, why: 'Внутри функции объявлена своя переменная count. Она «затеняет» внешнюю и создаётся заново при каждом вызове. Внешний count никто не трогал.' },
        { t: '11 12 0', why: '`let count = 10` выполняется при каждом вызове, поэтому счёт каждый раз начинается заново.' },
        { t: '11 11 2', why: 'count++ меняет внутреннюю переменную. Внешняя — другая переменная с тем же именем.' },
        { t: '1 2 2', why: 'Внутри функции есть своё объявление count, поэтому внешний count не используется.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-closures',
      code: `function makeGreeter(greeting) {
  // greeting «запоминается» вместе с функцией
  return (name) => greeting + ', ' + name + '!'
}

const hi = makeGreeter('Привет')
const bye = makeGreeter('Пока')
console.log(hi('Аня'), bye('Аня'))

function makeCounter() {
  let n = 0
  return { inc: () => ++n, get: () => n }
}
const a = makeCounter()
const b = makeCounter()
a.inc(); a.inc(); b.inc()
console.log(a.get(), b.get())

if (true) {
  const inside = 'видна только в блоке'
}
console.log(typeof inside)`,
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Область видимости

Переменная видна в блоке \`{ }\`, где объявлена через let/const, и во всех вложенных блоках. Снаружи её нет. Если внутри объявить переменную с тем же именем, она **затеняет** внешнюю: это две разные переменные.

JS ищет имя изнутри наружу: сначала текущий блок, потом внешний, и так до глобального уровня. Не нашёл — ReferenceError.

### Замыкание

Функция запоминает переменные места, где её **создали**, а не где вызвали. Пока функция жива, живут и эти переменные.

\`\`\`
function makeCounter() {
  let n = 0               // у каждого счётчика своя n
  return () => ++n
}
\`\`\`

Каждый вызов makeCounter создаёт новую n. Поэтому два счётчика не мешают друг другу.

### Где это в React

Каждый рендер компонента — новый вызов функции со своими переменными. Обработчик, созданный в рендере, видит значения **этого** рендера. Отсюда «устаревшее значение» в setTimeout или useEffect: функция замкнула старый count.

> Если Claude объясняет баг словами «stale closure», это ровно оно: функция смотрит на переменные того вызова, где её создали.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-once',
      task: 'Сейчас `once(fn)` просто вызывает fn каждый раз. Измени её: fn должна вызваться **только при первом** вызове. Все следующие вызовы возвращают результат первого и fn не вызывают.',
      starter: `function once(fn) {
  return function (...args) {
    return fn(...args)
  }
}

const init = once(() => {
  console.log('инициализация')
  return 42
})
console.log(init(), init())`,
      tests: [
        { name: 'fn вызвана ровно один раз', code: 'let calls = 0; const f = once(() => ++calls); f(); f(); f(); eq(calls, 1)' },
        { name: 'повторные вызовы возвращают первый результат', code: 'const f = once((x) => x * 2); eq([f(5), f(10)], [10, 10])' },
        { name: 'у каждого once своя память', code: 'const f = once(() => 1); const g = once(() => 2); eq([f(), g()], [1, 2])' },
      ],
      hint: 'Заведи в `once` (снаружи возвращаемой функции) две переменные: `called` и `result`. Внутренняя функция их видит через замыкание.',
      solution: `function once(fn) {
  let called = false
  let result
  return function (...args) {
    if (!called) {
      called = true
      result = fn(...args)
    }
    return result
  }
}`,
    },
    {
      stage: 'make',
      type: 'code',
      id: 'k-limiter',
      task: 'Напиши `createLimiter(max)`. Она возвращает функцию, которая первые `max` вызовов отвечает `true`, а дальше — `false`. Каждый лимитер считает свои вызовы.',
      starter: `function createLimiter(max) {
  // твой код
}

const canSend = createLimiter(2)
console.log(canSend(), canSend(), canSend())`,
      tests: [
        { name: 'лимит 2: true, true, false', code: 'const f = createLimiter(2); eq([f(), f(), f()], [true, true, false])' },
        { name: 'лимит 0: сразу false', code: 'eq(createLimiter(0)(), false)' },
        { name: 'лимитеры независимы', code: 'const a = createLimiter(1); const b = createLimiter(1); a(); eq(b(), true)' },
      ],
      hint: 'Счётчик вызовов объяви внутри createLimiter, а не снаружи: тогда у каждого лимитера будет свой.',
      solution: `function createLimiter(max) {
  let used = 0
  return function () {
    if (used >= max) return false
    used++
    return true
  }
}`,
    },
    {
      stage: 'challenge',
      type: 'trace',
      id: 't-closure',
      hard: true,
      q: 'У каждой функции, созданной makeAdder, своя переменная total. Запиши её значение у a и у b после каждого вызова.',
      code: `function makeAdder(step) {
  let total = 0
  return function () {
    total = total + step
    return total
  }
}
const a = makeAdder(1)
const b = makeAdder(10)
a()
a()
b()
a()`,
      columns: ['total у a', 'total у b'],
      rows: [
        { label: 'после строки 10', cells: ['1', { v: '0', given: true }] },
        { label: 'после строки 11', cells: ['2', '0'] },
        { label: 'после строки 12', cells: ['2', '10'] },
        { label: 'после строки 13', cells: ['3', '10'] },
      ],
      why: 'Каждый вызов makeAdder создаёт отдельные step и total. a и b замкнули разные переменные, поэтому вызовы b не влияют на a.',
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-stale',
      symptom: 'Счётчик увеличивается, но подпись всегда показывает «Кликов: 0».',
      task: 'Функция `click()` увеличивает счётчик и возвращает подпись с актуальным числом кликов.',
      starter: `let clicks = 0
const label = 'Кликов: ' + clicks

function click() {
  clicks++
  return label
}

console.log(click())
console.log(click())`,
      tests: [
        { name: 'первый клик → «Кликов: 1»', code: "clicks = 0; eq(click(), 'Кликов: 1')" },
        { name: 'второй клик → «Кликов: 2»', code: "clicks = 0; click(); eq(click(), 'Кликов: 2')" },
      ],
      hint: 'Строка label собрана один раз, когда clicks был 0. Строки не обновляются сами. Собирай подпись внутри click, после увеличения.',
      solution: `let clicks = 0

function click() {
  clicks++
  return 'Кликов: ' + clicks
}`,
    },
  ],

  'js-classes': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-this-lost',
      run: true,
      q: 'Что произойдёт при запуске?',
      code: `class Timer {
  constructor() {
    this.seconds = 5
  }
  get() {
    return this.seconds
  }
}
const t = new Timer()
const get = t.get
console.log(t.get())
console.log(get())`,
      options: [
        { t: 'Выведет 5, потом TypeError', ok: true, why: 'this определяется в момент вызова: что стоит перед точкой. `t.get()` — this = t. `get()` вызвана без объекта, внутри класса this = undefined, и чтение undefined.seconds падает.' },
        { t: 'Выведет 5 и 5', why: 'Метод не привязан к объекту навсегда. Когда его достали в отдельную переменную, связь с t потерялась.' },
        { t: 'Выведет 5 и undefined', why: 'В классах включён строгий режим: this без объекта — undefined, а не глобальный объект. Чтение поля у undefined — ошибка, а не undefined.' },
        { t: 'Ошибка уже на 10-й строке', why: 'Достать метод в переменную можно. Ошибка будет при вызове.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-classes',
      code: `class Lesson {
  constructor(title, minutes) {
    this.title = title
    this.minutes = minutes
  }
  get label() {
    return this.title + ' · ' + this.minutes + ' мин'
  }
}

class Quiz extends Lesson {
  constructor(title, questions) {
    super(title, questions.length * 2)
    this.questions = questions
  }
  get label() {
    return super.label + ' · вопросов: ' + this.questions.length
  }
}

const q = new Quiz('Типы', ['typeof null?', 'NaN === NaN?'])
console.log(q.label)
console.log(q instanceof Lesson, Object.keys(q))

const label = Object.getOwnPropertyDescriptor(Lesson.prototype, 'label')
console.log(typeof label.get)`,
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Класс — шаблон для объектов

\`new Lesson('Типы', 15)\` создаёт объект и вызывает constructor, где this — этот новый объект. Методы класса общие для всех экземпляров.

- \`get label()\` — геттер: читается как поле (\`q.label\`), но вычисляется при каждом чтении.
- \`extends\` — наследование. В конструкторе наследника **сначала** \`super(...)\`, и только потом можно трогать this.
- \`super.method()\` — вызвать версию метода родителя.

### this определяется при вызове

\`obj.method()\` — this = obj. Если метод передали дальше (\`button.onclick = obj.method\`, \`setTimeout(obj.method)\`), объект перед точкой теряется. Внутри класса this становится undefined.

Как исправить:

- стрелка-обёртка: \`() => obj.method()\`;
- \`obj.method.bind(obj)\`;
- поле-стрелка в классе: \`method = () => { ... }\` — у неё this всегда экземпляр.

> «Cannot read properties of undefined (reading 'count')» внутри метода — почти всегда потерянный this. Ищи место, где метод передали без вызова.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-cart',
      task: 'Добавь в класс `Cart` геттер `total` (сумма `price` всех товаров) и метод `remove(id)`, который убирает товар с этим id.',
      starter: `class Cart {
  constructor() {
    this.items = []
  }
  add(item) {
    this.items.push(item)
  }
}

const cart = new Cart()
cart.add({ id: 1, price: 300 })
cart.add({ id: 2, price: 200 })
console.log(cart.items.length)`,
      tests: [
        { name: 'total суммирует цены', code: 'const c = new Cart(); c.add({ id: 1, price: 300 }); c.add({ id: 2, price: 200 }); eq(c.total, 500)' },
        { name: 'пустая корзина: total = 0', code: 'eq(new Cart().total, 0)' },
        { name: 'remove убирает товар', code: 'const c = new Cart(); c.add({ id: 1, price: 300 }); c.add({ id: 2, price: 200 }); c.remove(1); eq(c.items, [{ id: 2, price: 200 }]); eq(c.total, 200)' },
        { name: 'total — геттер, а не метод', code: "const c = new Cart(); ok(typeof c.total === 'number', 'c.total должно быть числом, а не функцией')" },
      ],
      hint: 'Геттер: `get total() { return this.items.reduce(...) }`. Для remove подойдёт `this.items = this.items.filter((i) => i.id !== id)`.',
      solution: `class Cart {
  constructor() {
    this.items = []
  }
  add(item) {
    this.items.push(item)
  }
  remove(id) {
    this.items = this.items.filter((i) => i.id !== id)
  }
  get total() {
    return this.items.reduce((sum, i) => sum + i.price, 0)
  }
}`,
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-super',
      symptom: 'ReferenceError: Must call super constructor in derived class before accessing \'this\'',
      task: 'Класс `Quiz` наследует `Lesson`. `new Quiz(\'Типы\', [\'a\', \'b\'])` должен создавать объект, у которого `label()` возвращает «Типы (2 вопр.)».',
      starter: `class Lesson {
  constructor(title) {
    this.title = title
  }
  label() {
    return this.title
  }
}

class Quiz extends Lesson {
  constructor(title, questions) {
    this.questions = questions
  }
  label() {
    return this.title + ' (' + this.questions.length + ' вопр.)'
  }
}

console.log(new Quiz('Типы', ['a', 'b']).label())`,
      tests: [
        { name: "label() → 'Типы (2 вопр.)'", code: "eq(new Quiz('Типы', ['a', 'b']).label(), 'Типы (2 вопр.)')" },
        { name: 'title берётся из Lesson', code: "eq(new Quiz('CSS', []).title, 'CSS')" },
        { name: 'Quiz — это Lesson', code: "ok(new Quiz('X', []) instanceof Lesson, 'Quiz должен наследовать Lesson')" },
      ],
      hint: 'Наследник обязан вызвать конструктор родителя через `super(...)` до первого обращения к this. Родителю нужен title.',
      solution: `class Lesson {
  constructor(title) {
    this.title = title
  }
  label() {
    return this.title
  }
}

class Quiz extends Lesson {
  constructor(title, questions) {
    super(title)
    this.questions = questions
  }
  label() {
    return super.label() + ' (' + this.questions.length + ' вопр.)'
  }
}`,
    },
    {
      stage: 'challenge',
      type: 'review',
      id: 'r-class',
      hard: true,
      q: 'Claude написал класс прогресса по курсу. Найди строки, из-за которых он сломается или будет врать.',
      code: `class Progress {
  constructor(lessons) {
    this.lessons = lessons
    this.done = 0
  }
  complete(id) {
    const lesson = this.lessons.find((l) => l.id === id)
    lesson.done = true
    this.done++
  }
  get percent() {
    return Math.round((this.done / this.lessons.length) * 100)
  }
}`,
      issues: [
        { lines: [8], title: 'урок может не найтись', why: 'find вернёт undefined для неизвестного id, и `undefined.done = true` упадёт с TypeError. Нужна проверка `if (!lesson) return`.' },
        { lines: [9], title: 'повторное завершение считается дважды', why: 'Если вызвать complete для уже пройденного урока, счётчик вырастет ещё раз, и процент уйдёт за 100. Увеличивай, только если урок не был пройден.' },
      ],
      fine: {
        12: 'Геттер, который считает процент на лету, — хорошая идея: значение не рассинхронизируется.',
        3: 'Хранить ссылку на массив уроков — нормально для такого класса.',
      },
    },
  ],

  'm4-debug': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-finally',
      run: true,
      q: 'В каком порядке появятся строки?',
      code: `function parse(text) {
  try {
    return JSON.parse(text)
  } catch (e) {
    console.log('ошибка:', e.name)
    return null
  } finally {
    console.log('готово')
  }
}
console.log(parse('{"a":1}').a)
console.log(parse('{a:1}'))`,
      options: [
        { t: 'готово, 1, ошибка: SyntaxError, готово, null', ok: true, why: 'finally выполняется всегда, даже после return, и до того, как результат вернётся наружу. Поэтому «готово» печатается раньше результата. `{a:1}` — не JSON: ключи должны быть в двойных кавычках.' },
        { t: '1, готово, ошибка: SyntaxError, null, готово', why: 'console.log снаружи вызывается только после того, как функция полностью завершилась, включая finally.' },
        { t: '1, ошибка: SyntaxError, null', why: 'finally не пропускается из-за return: он выполняется всегда.' },
        { t: 'готово, 1, готово, {a: 1}', why: 'JSON требует кавычки вокруг ключей. `{a:1}` — синтаксическая ошибка для JSON.parse.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-errors',
      code: `const tries = [
  () => undefined.title,
  () => notDeclared + 1,
  () => JSON.parse('{oops}'),
  () => null.length,
  () => { throw new Error('Урок не найден') },
]

for (const fn of tries) {
  try {
    fn()
  } catch (e) {
    console.log(e.name, '—', e.message)
  }
}

console.log('Код после ошибок продолжает работать')
// Убери try/catch вокруг fn() — где программа остановится?`,
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Как читать ошибку

Ошибка состоит из трёх частей: **тип**, **сообщение** и **место** (файл:строка). Читай их по порядку.

- \`TypeError: Cannot read properties of undefined (reading 'title')\` — у какого-то значения читают .title, а значение undefined. Ищи, откуда оно пришло: find ничего не нашёл, данные ещё не загрузились, опечатка в имени поля.
- \`ReferenceError: x is not defined\` — переменной нет в этой области видимости: опечатка, забыт import, переменная объявлена в другом блоке.
- \`SyntaxError\` — код даже не запустился: лишняя скобка, кавычка, неверный JSON.

### Порядок отладки

1. Воспроизведи: какие действия и данные приводят к ошибке.
2. Найди строку из сообщения и посмотри, **какое значение** там на самом деле: \`console.log\` перед строкой.
3. Иди назад: откуда это значение пришло.
4. Исправь причину, а не симптом. \`lesson?.title\` спрячет ошибку, но урок так и не найдётся.

### try / catch

Ловит ошибку и даёт программе продолжить работу. Бросай ошибки через \`throw new Error('...')\`: у объекта Error есть стек, по нему видно место. Пустой \`catch {}\` прячет баги: ошибка случилась, а ты об этом не узнаешь.

> Когда спрашиваешь Claude про баг, приложи полный текст ошибки, строку из стека и что ты уже проверил. Так ответ будет про твой баг, а не общий.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-validate',
      task: 'Функция переводит «часы:минуты» в минуты. Добавь проверку: если строка не в формате `Ч:ММ` (часы — число, минуты — от 0 до 59), брось `new Error(\'Неверный формат\')`.',
      starter: `function toMinutes(text) {
  const [h, m] = text.split(':').map(Number)
  return h * 60 + m
}

console.log(toMinutes('1:30'))
console.log(toMinutes('полтора часа'))`,
      tests: [
        { name: "'1:30' → 90", code: "eq(toMinutes('1:30'), 90)" },
        { name: "'0:05' → 5", code: "eq(toMinutes('0:05'), 5)" },
        { name: "'abc' → Error", code: "let err; try { toMinutes('abc') } catch (e) { err = e } ok(err instanceof Error, 'ожидалась ошибка Error'); eq(err.message, 'Неверный формат')" },
        { name: "'1:75' → Error", code: "let err; try { toMinutes('1:75') } catch (e) { err = e } ok(err instanceof Error, 'минут больше 59 — тоже ошибка')" },
        { name: "'2' → Error", code: "let err; try { toMinutes('2') } catch (e) { err = e } ok(err instanceof Error, 'без двоеточия — ошибка')" },
      ],
      hint: "После split проверь: частей ровно две, `Number.isNaN(h)` и `Number.isNaN(m)` — false, `m` от 0 до 59. Иначе `throw new Error('Неверный формат')`.",
      solution: `function toMinutes(text) {
  const parts = text.split(':')
  const [h, m] = parts.map(Number)
  if (parts.length !== 2 || Number.isNaN(h) || Number.isNaN(m) || m < 0 || m > 59) {
    throw new Error('Неверный формат')
  }
  return h * 60 + m
}`,
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-undefined',
      hard: true,
      symptom: "TypeError: Cannot read properties of undefined (reading 'title'). Урок открывают по ссылке #/lesson/2.",
      task: 'id урока приходит из адреса строки, то есть строкой. Функция должна найти урок и для `\'2\'`, и для `2`, а для несуществующего id вернуть «Урок не найден» вместо падения.',
      starter: `const lessons = [
  { id: 1, title: 'Переменные' },
  { id: 2, title: 'Циклы' },
]

function lessonTitle(id) {
  const lesson = lessons.find((l) => l.id === id)
  return lesson.title
}

console.log(lessonTitle('2'))`,
      tests: [
        { name: "lessonTitle('2') → 'Циклы'", code: "eq(lessonTitle('2'), 'Циклы')" },
        { name: "lessonTitle(1) → 'Переменные'", code: "eq(lessonTitle(1), 'Переменные')" },
        { name: "lessonTitle('99') → 'Урок не найден'", code: "eq(lessonTitle('99'), 'Урок не найден')" },
      ],
      hint: "Две причины. Первая: `'2' === 2` — false, приведи id к числу через `Number(id)`. Вторая: find может вернуть undefined, проверь это до чтения .title.",
      solution: `const lessons = [
  { id: 1, title: 'Переменные' },
  { id: 2, title: 'Циклы' },
]

function lessonTitle(id) {
  const lesson = lessons.find((l) => l.id === Number(id))
  if (!lesson) return 'Урок не найден'
  return lesson.title
}`,
    },
    {
      stage: 'challenge',
      type: 'review',
      id: 'r-errors',
      q: 'Claude написал работу с сохранённым счётом. Найди строки, из-за которых баги будет трудно найти.',
      code: `function saveScore(score) {
  try {
    localStorage.setItem('score', JSON.stringify(score))
  } catch (e) {}
}

function readScore() {
  try {
    return JSON.parse(localStorage.getItem('score')) ?? 0
  } catch (e) {
    console.error('Счёт повреждён, начинаем с нуля', e)
    return 0
  }
}

function addPoints(score, points) {
  if (typeof points !== 'number') throw 'points должно быть числом'
  return score + points
}`,
      issues: [
        { lines: [4], title: 'пустой catch', why: 'Если сохранение не удалось (память переполнена, приватный режим), об этом никто не узнает. Хотя бы залогируй ошибку или сообщи пользователю.' },
        { lines: [17], title: 'throw строки', why: 'Строка — не Error: у неё нет стека, и не видно, где она возникла. `throw new TypeError(\'points должно быть числом\')`.' },
      ],
      fine: {
        11: 'Здесь catch осмысленный: ошибка залогирована, и есть понятный запасной вариант.',
        9: '`?? 0` корректно обрабатывает случай, когда ключа ещё нет (getItem вернёт null).',
      },
    },
  ],
}

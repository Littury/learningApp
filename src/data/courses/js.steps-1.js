// Курс JavaScript, раздел «Основы языка»: уроки по PRIMM.
// Вводная часть (определение, сноска, цели) — в js.theory-1.js.
// Формат шагов описан в src/data/program.js. id задач не меняй: по ним хранится прогресс.

export default {
  'm4-vars': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-const',
      run: true,
      q: 'Что произойдёт при запуске?',
      code: `const lesson = { title: 'Типы', done: false }
lesson.done = true
console.log(lesson.done)
lesson = { title: 'Новый урок' }
console.log('конец')`,
      options: [
        { t: 'Выведет true, потом упадёт с ошибкой на 4-й строке', ok: true, why: 'const запрещает переприсвоить переменную, но не менять объект, на который она указывает. Поле done поменять можно, а подсунуть в lesson другой объект — нет.' },
        { t: 'Упадёт уже на 2-й строке: const нельзя менять', why: 'Самое частое заблуждение. const защищает «привязку» имени к значению, а не содержимое объекта.' },
        { t: 'Выведет true и «конец»', why: 'Четвёртая строка пытается заменить сам объект в const-переменной — это TypeError.' },
        { t: 'Выведет false: объект в const заморожен', why: 'Чтобы заморозить объект, нужен Object.freeze. const этого не делает.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-typeof',
      code: `// Запусти и посмотри, какие типы вернёт typeof.
// Потом добавь свои строки: typeof NaN, typeof [], typeof 10n.
console.log(typeof 42)
console.log(typeof 'урок')
console.log(typeof true)
console.log(typeof undefined)
console.log(typeof null)
console.log(typeof [1, 2])
console.log(typeof { title: 'JS' })
console.log(typeof function () {})`,
    },
    {
      stage: 'investigate',
      type: 'walk',
      code: `let score = 10
let saved = score
score = score + 5
const user = { name: 'Аня' }
const admin = user
admin.name = 'Боря'`,
      steps: [
        { line: 1, note: 'Создаётся число `10`, на него вешается бирка `score`.', state: { score: '10' } },
        { line: 2, note: 'Справа выражение `score` — оно вычисляется в `10`. Бирку `saved` вешают на это же значение.', state: { score: '10', saved: '10' } },
        { line: 3, note: 'Сначала вычисляется правая часть: `score + 5` → `15`. Потом бирку `score` перевешивают на `15`. Бирка `saved` осталась на `10`: её никто не трогал.', state: { score: '15', saved: '10' } },
        { line: 4, note: 'Создаётся объект, на него вешается бирка `user`. Назовём этот объект №1.', state: { score: '15', saved: '10', user: "№1 { name: 'Аня' }" } },
        { line: 5, note: 'Бирку `admin` вешают на **тот же** объект №1. Копия не создаётся.', state: { score: '15', saved: '10', user: "№1 { name: 'Аня' }", admin: "№1 { name: 'Аня' }" } },
        { line: 6, note: 'Через бирку `admin` меняется поле объекта №1. Объект один, поэтому `user.name` тоже `\'Боря\'`. `const` не мешает: бирки не перевешивали.', state: { score: '15', saved: '10', user: "№1 { name: 'Боря' }", admin: "№1 { name: 'Боря' }" } },
      ],
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Как пишется

\`\`\`
const name = 'Аня'    // name привязано к 'Аня' навсегда
let score = 0
score = score + 10     // можно: score объявлена через let
\`\`\`

- [[const|const]] — по умолчанию. Читатель сразу видит: имя не перепривязывается.
- [[let|let]] — когда значение меняется по ходу: счётчик, накопитель.
- \`var\` — устаревший способ. Не видит границ блока \`{ }\` и «всплывает» в начало функции. Встречается в старом коде, в новом не нужен.

### Типы

[[Примитивы|primitive]]: \`string\`, \`number\`, \`boolean\`, \`undefined\`, \`null\`, \`bigint\`, \`symbol\`. Всё остальное — [[объекты|object]]: массивы, функции, даты, обычные \`{ }\`. Тип значения показывает оператор \`typeof\`.

### Частые ошибки

- **«const — значит неизменяемое».** \`const\` запрещает только перепривязку имени. \`list.push(1)\` и \`user.name = 'Боря'\` работают, ошибка будет на \`list = []\`.
- **\`typeof null\` — это \`'object'\`.** Ошибка первой версии языка, её оставили ради совместимости. Проверяй \`x === null\`.
- **\`typeof []\` — тоже \`'object'\`.** Массив проверяют через \`Array.isArray(x)\`.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-kindof',
      task: 'Функция `kindOf` сейчас просто возвращает `typeof`. Доработай её: для массивов — `\'array\'`, для `null` — `\'null\'`. Для остальных значений результат не меняется.',
      starter: `function kindOf(value) {
  return typeof value
}

console.log(kindOf([1, 2]))
console.log(kindOf(null))`,
      tests: [
        { name: "kindOf(5) → 'number'", code: "eq(kindOf(5), 'number')" },
        { name: "kindOf('a') → 'string'", code: "eq(kindOf('a'), 'string')" },
        { name: "kindOf([1, 2]) → 'array'", code: "eq(kindOf([1, 2]), 'array')" },
        { name: "kindOf([]) → 'array'", code: "eq(kindOf([]), 'array')" },
        { name: "kindOf(null) → 'null'", code: "eq(kindOf(null), 'null')" },
        { name: "kindOf({}) → 'object'", code: "eq(kindOf({}), 'object')" },
        { name: "kindOf(undefined) → 'undefined'", code: "eq(kindOf(undefined), 'undefined')" },
      ],
      hint: 'Сначала обработай особые случаи (`value === null`, `Array.isArray(value)`) и сразу верни результат через return. В конце — общий случай `typeof value`.',
      solution: `function kindOf(value) {
  if (value === null) return 'null'
  if (Array.isArray(value)) return 'array'
  return typeof value
}`,
    },
    {
      stage: 'challenge',
      type: 'trace',
      id: 't-bindings',
      hard: true,
      q: 'Пройди код по строкам и запиши значения переменных в указанные моменты. Массивы пиши как в консоли: [1, 2].',
      code: `let a = 1
let b = a
a = 5
const list = [1]
const copy = list
list.push(2)`,
      columns: ['a', 'b', 'list', 'copy'],
      rows: [
        { label: 'после строки 2', cells: ['1', '1', { v: '—', given: true }, { v: '—', given: true }] },
        { label: 'после строки 3', cells: ['5', '1', { v: '—', given: true }, { v: '—', given: true }] },
        { label: 'после строки 6', cells: [{ v: '5', given: true }, { v: '1', given: true }, '[1, 2]', '[1, 2]'] },
      ],
      why: 'Числа копируются: b получил 1 и не зависит от a. А copy и list указывают на один и тот же массив, поэтому push виден через оба имени.',
    },
    {
      stage: 'challenge',
      type: 'review',
      id: 'r-vars',
      q: 'Код счётчика очков пришёл на ревью. Найди строки с проблемами.',
      code: `var total = 0

function addScore(score) {
  total = total + score
  return total
}

const user = { name: 'Аня', score: 0 }
user.score = addScore(10)
user = { name: 'Боря', score: 0 }`,
      issues: [
        { lines: [1], title: 'var вместо let', why: 'var не уважает границы блоков и всплывает. В современном коде — let (значение меняется) или const.' },
        { lines: [10], title: 'переприсваивание const', why: 'user объявлен через const. Строка упадёт с TypeError. Нужен let или новая переменная.' },
      ],
      fine: {
        9: 'Менять поле объекта в const-переменной можно: меняется содержимое, а не привязка.',
        8: 'const с объектом — нормальная практика: сама переменная не перепривязывается.',
      },
    },
  ],

  'js-strings': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-immutable',
      run: true,
      q: 'Что выведет код?',
      code: `const title = 'урок'
title.toUpperCase()
console.log(title)
const loud = title.toUpperCase()
console.log(loud, title.length)`,
      options: [
        { t: 'урок, потом УРОК 4', ok: true, why: 'Строки неизменяемы. toUpperCase не меняет title, а возвращает новую строку. Если результат никуда не сохранить, он пропадёт.' },
        { t: 'УРОК, потом УРОК 4', why: 'Методы строк не меняют исходную строку. Вызов на 2-й строке впустую: результат выброшен.' },
        { t: 'Ошибка: нельзя вызывать методы у const', why: 'Вызывать методы можно, они просто возвращают новую строку.' },
        { t: 'урок, потом УРОК 5', why: 'В слове «урок» четыре буквы: length = 4.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-strings',
      code: `const title = '  Flexbox и Grid  '

console.log('[' + title + ']')
console.log('[' + title.trim() + ']')
console.log(title.trim().toLowerCase())
console.log(title.includes('Grid'))
console.log(title.trim().slice(0, 7))
console.log(title.trim().split(' '))

const n = 3
const total = 12
console.log(\`Урок \${n} из \${total}\`)
// Поменяй n на 'три' — что выведет шаблон?`,
    },
    {
      stage: 'investigate',
      type: 'walk',
      code: `let title = '  css основы '
title.trim()
title = title.trim()
const upper = title.toUpperCase()
const label = \`\${upper}: \${title.length} симв.\``,
      steps: [
        { line: 1, note: 'Создаётся строка с пробелами по краям, на неё вешается бирка `title`.', state: { title: "'  css основы '" } },
        { line: 2, note: '`trim()` создаёт **новую** строку `\'css основы\'`. Её никуда не сохранили — она пропадает. `title` не изменился.', state: { title: "'  css основы '" } },
        { line: 3, note: 'Снова `trim()` → новая строка `\'css основы\'`. На этот раз бирку `title` перевешивают на неё.', state: { title: "'css основы'" } },
        { line: 4, note: '`toUpperCase()` создаёт ещё одну новую строку. Исходная `title` остаётся в нижнем регистре.', state: { title: "'css основы'", upper: "'CSS ОСНОВЫ'" } },
        { line: 5, note: 'Шаблон вычисляет каждое `${ }` по очереди: `upper` → `\'CSS ОСНОВЫ\'`, `title.length` → `10`, и склеивает результат.', state: { title: "'css основы'", upper: "'CSS ОСНОВЫ'", label: "'CSS ОСНОВЫ: 10 симв.'" } },
      ],
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Как пишется

Строку можно записать в одинарных \`'…'\`, двойных \`"…"\` или обратных кавычках. Обратные — это [[шаблонная строка|template]]: внутри \`\${ }\` подставляется значение **любого выражения**, например \`\${list.length}\` или \`\${done ? '✓' : ''}\`. Шаблон может занимать несколько строк.

### Методы, которые нужны каждый день

- \`includes(x)\` — есть ли подстрока (с учётом регистра)
- \`startsWith\`, \`endsWith\` — начало и конец
- \`slice(from, to)\` — кусок строки, \`to\` не включается
- \`split(sep)\` — разрезать в массив, \`array.join(sep)\` — склеить обратно
- \`trim()\` — убрать пробелы по краям
- \`padStart(2, '0')\` — «01», «02» для номеров

### Частые ошибки

- **Вызвать метод и не сохранить результат.** \`name.trim()\` отдельной строкой ничего не делает: новая строка создана и сразу потеряна. Нужно \`name = name.trim()\`.
- **Искать с учётом регистра.** \`includes\` различает «CSS» и «css». Чтобы искать без учёта регистра, приведи к одному регистру **обе** строки: \`a.toLowerCase().includes(b.toLowerCase())\`.
- **\`undefined\` в шаблоне.** Шаблон не проверяет данные: отсутствующее свойство превратится в текст «undefined».`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-label',
      task: 'Функция `lessonLabel(n, total)` возвращает «Урок 3 из 12». Доработай: номер урока всегда из двух цифр («Урок 03 из 12»), а если `total` не передан — просто «Урок 03».',
      starter: `function lessonLabel(n, total) {
  return \`Урок \${n} из \${total}\`
}

console.log(lessonLabel(3, 12))
console.log(lessonLabel(3))`,
      tests: [
        { name: "lessonLabel(3, 12) → 'Урок 03 из 12'", code: "eq(lessonLabel(3, 12), 'Урок 03 из 12')" },
        { name: "lessonLabel(11, 21) → 'Урок 11 из 21'", code: "eq(lessonLabel(11, 21), 'Урок 11 из 21')" },
        { name: "lessonLabel(3) → 'Урок 03'", code: "eq(lessonLabel(3), 'Урок 03')" },
      ],
      hint: '`String(n).padStart(2, \'0\')` даёт «03». Для total проверь `total === undefined` и верни короткий вариант.',
      solution: `function lessonLabel(n, total) {
  const num = String(n).padStart(2, '0')
  if (total === undefined) return \`Урок \${num}\`
  return \`Урок \${num} из \${total}\`
}`,
    },
    {
      stage: 'make',
      type: 'code',
      id: 'k-search',
      task: 'Напиши `matches(title, query)`: подходит ли название урока под строку поиска. Регистр и пробелы по краям запроса не важны. Пустой запрос подходит ко всему.',
      starter: `function matches(title, query) {
  // твой код
}

console.log(matches('Flexbox и Grid', 'grid'))`,
      tests: [
        { name: "matches('Flexbox и Grid', 'grid') → true", code: "eq(matches('Flexbox и Grid', 'grid'), true)" },
        { name: "matches('Flexbox и Grid', '  FLEX ') → true", code: "eq(matches('Flexbox и Grid', '  FLEX '), true)" },
        { name: "matches('Каскад', 'grid') → false", code: "eq(matches('Каскад', 'grid'), false)" },
        { name: "matches('Каскад', '') → true", code: "eq(matches('Каскад', ''), true)" },
        { name: "matches('Каскад', '   ') → true", code: "eq(matches('Каскад', '   '), true)" },
      ],
      hint: 'Сначала нормализуй запрос: `query.trim().toLowerCase()`. Пустая строка входит в любую строку: `\'abc\'.includes(\'\')` — true.',
      solution: `function matches(title, query) {
  const q = query.trim().toLowerCase()
  return title.toLowerCase().includes(q)
}`,
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-initials',
      symptom: 'Для «Анна Петрова» функция возвращает «АП», а для « анна  петрова » — пустые буквы и undefined.',
      task: 'Функция должна возвращать инициалы заглавными буквами, как бы пользователь ни ввёл имя: с лишними пробелами по краям и между словами, строчными буквами.',
      starter: `function initials(fullName) {
  const parts = fullName.split(' ')
  return parts[0][0] + parts[1][0]
}

console.log(initials('Анна Петрова'))
console.log(initials(' анна  петрова '))`,
      tests: [
        { name: "initials('Анна Петрова') → 'АП'", code: "eq(initials('Анна Петрова'), 'АП')" },
        { name: "initials(' анна  петрова ') → 'АП'", code: "eq(initials(' анна  петрова '), 'АП')" },
        { name: "initials('boris ivanov') → 'BI'", code: "eq(initials('boris ivanov'), 'BI')" },
      ],
      hint: "Посмотри в консоли, что вернёт `' анна  петрова '.split(' ')`. Там есть пустые строки. Убери пробелы по краям и отфильтруй пустые части (или раздели по регулярному выражению `/\\s+/`).",
      solution: `function initials(fullName) {
  const parts = fullName.trim().split(/\\s+/)
  return (parts[0][0] + parts[1][0]).toUpperCase()
}`,
      hard: true,
    },
  ],

  'm4-compare': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-input',
      run: true,
      q: 'Поле ввода всегда отдаёт строку. Что выведет код?',
      code: `const fromInput = '3'
console.log(fromInput + 1)
console.log(fromInput * 2)
console.log(fromInput == 3, fromInput === 3)`,
      options: [
        { t: '31, потом 6, потом true false', ok: true, why: 'С + и строкой JS склеивает строки. С * — приводит к числу. == приводит типы, === — нет.' },
        { t: '4, потом 6, потом true true', why: '+ со строкой — это склейка. А === сравнивает и тип: строка не равна числу.' },
        { t: '31, потом 33, потом true false', why: 'У строк нет умножения, поэтому * приводит "3" к числу 3.' },
        { t: 'Ошибка: нельзя складывать строку и число', why: 'JS не падает, а молча приводит типы. Поэтому такие баги так коварны.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-coerce',
      code: `// Неявное приведение: что JS делает «сам».
console.log('5' + 3, '5' - 3)
console.log(Number('42'), Number(''), Number('42px'))
console.log(parseInt('42px'), Number.isNaN(Number('abc')))

// Что считается «ложным»:
const values = [0, '', null, undefined, NaN, false, '0', [], {}]
for (const v of values) console.log(typeof v === 'string' ? JSON.stringify(v) : v, '→', Boolean(v))`,
    },
    {
      stage: 'investigate',
      type: 'walk',
      code: `const input = '5'
input === 5
input == 5
Number(input) === 5
'' == 0`,
      steps: [
        { line: 1, note: 'Значение из поля ввода — всегда строка, даже если пользователь ввёл цифру.', state: { input: "'5' (string)" } },
        { line: 2, note: '`===` сначала сравнивает типы: string и number разные. Ответ `false` — до значений дело не доходит.', state: { input: "'5' (string)", 'результат': 'false' } },
        { line: 3, note: '`==` видит разные типы и приводит строку к числу: `\'5\'` → `5`. Потом сравнивает `5` и `5` → `true`.', state: { input: "'5' (string)", 'результат': 'true' } },
        { line: 4, note: 'Приведение явное: `Number(\'5\')` → `5`, затем `5 === 5` → `true`. Результат тот же, но в коде видно, где меняется тип.', state: { input: "'5' (string)", 'результат': 'true' } },
        { line: 5, note: '`==` приводит пустую строку к числу: `\'\'` → `0`. Получается `0 == 0` → `true`: пустое поле «равно» нулю. Из-за таких правил `==` и не используют.', state: { input: "'5' (string)", 'результат': 'true' } },
      ],
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Правило

Всегда \`===\` и \`!==\`. Исключение, которое встретится в чужом коде: \`x == null\` ловит сразу и \`null\`, и \`undefined\`.

### Явное приведение

Значение из поля ввода, из адреса страницы, из localStorage — строка. Приводи её к числу явно и сразу:

\`\`\`
const count = Number(input.value)
if (Number.isNaN(count)) {
  // пользователь ввёл не число
}
\`\`\`

\`Number('42px')\` — \`NaN\`, а \`parseInt('42px')\` — \`42\`. Первое строже, обычно нужно именно оно.

### Истинные и ложные значения

В условии \`if (x)\` значение тоже приводится — к boolean. [[Ложными|falsy]] считаются ровно шесть значений: \`false\`, \`0\`, \`''\`, \`null\`, \`undefined\`, \`NaN\`. Всё остальное истинное, включая \`'0'\`, \`[]\` и \`{}\`.

### Частые ошибки

- **\`if (list)\` как проверка на пустоту.** Пустой массив — истинное значение. Нужно \`if (list.length > 0)\`.
- **\`x === NaN\`.** [[NaN|nan]] не равен ничему, даже себе. Проверка — только \`Number.isNaN(x)\`.
- **Сравнить строку из поля с числом через \`===\`.** \`'5' === 5\` — \`false\`. Сначала \`Number(…)\`, потом сравнение.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-parse',
      task: 'Функция `parseCount` превращает текст из поля «Сколько уроков в день» в число. Сейчас она возвращает строку и пропускает мусор. Доработай: верни число, а для нечисловых, пустых и отрицательных значений верни `null`.',
      starter: `function parseCount(text) {
  return text
}

console.log(parseCount('3'), typeof parseCount('3'))
console.log(parseCount('abc'))`,
      tests: [
        { name: "parseCount('3') → 3 (число)", code: "eq(parseCount('3'), 3)" },
        { name: "parseCount(' 12 ') → 12", code: "eq(parseCount(' 12 '), 12)" },
        { name: "parseCount('abc') → null", code: "eq(parseCount('abc'), null)" },
        { name: "parseCount('') → null", code: "eq(parseCount(''), null)" },
        { name: "parseCount('-2') → null", code: "eq(parseCount('-2'), null)" },
        { name: "parseCount('0') → 0", code: "eq(parseCount('0'), 0)" },
      ],
      hint: "Осторожно: `Number('')` и `Number('   ')` дают 0, а не NaN. Пустую строку проверь отдельно через `text.trim() === ''`.",
      solution: `function parseCount(text) {
  if (text.trim() === '') return null
  const n = Number(text)
  if (Number.isNaN(n) || n < 0) return null
  return n
}`,
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-total',
      hard: true,
      symptom: 'Корзина из двух товаров по 100 и 250 показывает сумму «0100250».',
      task: 'Цены приходят из data-атрибутов HTML, то есть строками. Почини подсчёт суммы.',
      starter: `const prices = ['100', '250']

function total(list) {
  let sum = 0
  for (const p of list) sum = sum + p
  return sum
}

console.log(total(prices))`,
      tests: [
        { name: "total(['100', '250']) → 350", code: "eq(total(['100', '250']), 350)" },
        { name: 'total([]) → 0', code: 'eq(total([]), 0)' },
        { name: "total(['9.5', '0.5']) → 10", code: "eq(total(['9.5', '0.5']), 10)" },
      ],
      hint: 'Число + строка = строка. Приведи каждую цену к числу перед сложением.',
      solution: `function total(list) {
  let sum = 0
  for (const p of list) sum = sum + Number(p)
  return sum
}`,
    },
    {
      stage: 'challenge',
      type: 'review',
      id: 'r-compare',
      q: 'Проверка формы «Сколько уроков в день» пришла на ревью. Найди проблемы.',
      code: `function validate(form) {
  const perDay = form.perDay.value
  if (perDay == '') return 'Заполни поле'
  if (perDay > 10) return 'Слишком много'
  if (perDay === 0) return 'Нужно хотя бы одно занятие'
  return null
}`,
      issues: [
        { lines: [2], title: 'значение не приведено к числу', why: 'value — всегда строка. Все проверки ниже сравнивают строку с числами и работают случайно или не работают вовсе.' },
        { lines: [5], title: "сравнение строки с числом через ===", why: "perDay — строка '0', а '0' === 0 всегда false. Проверка «ноль занятий» никогда не сработает." },
      ],
      fine: {
        4: "Строка '12' > 10 случайно сработает (JS приведёт к числу), но починить нужно источник — строку 2.",
        3: "== с пустой строкой здесь сработает, хотя === было бы чище. Главная проблема не тут.",
      },
    },
  ],

  'js-conditions': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-or-nullish',
      run: true,
      q: 'Пользователь выставил громкость 0 и не указал имя. Что выведет код?',
      code: `const settings = { volume: 0, name: '' }
console.log(settings.volume || 50)
console.log(settings.volume ?? 50)
console.log(settings.name || 'Гость')
console.log(settings.theme ?? 'light')`,
      options: [
        { t: '50, 0, Гость, light', ok: true, why: '|| заменяет любое ложное значение (0, пустую строку). ?? — только null и undefined. Громкость 0 — честное значение, и ?? его сохраняет.' },
        { t: '0, 0, Гость, light', why: '|| считает 0 ложным и подставляет 50. Именно эта ошибка «съедает» нули.' },
        { t: '50, 50, Гость, light', why: '?? заменяет только null и undefined. 0 он оставляет.' },
        { t: '50, 0, , light', why: 'Пустая строка ложная, поэтому || подставит «Гость».' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-cond',
      code: `const user = { profile: { email: 'anya@example.com' } }
const guest = null

console.log(user.profile.email)
console.log(guest?.profile?.email)            // без ?. было бы падение
console.log(guest?.profile?.email ?? 'нет почты')

// Тернарный оператор — if, который возвращает значение
const done = 7
const total = 12
console.log(done === total ? 'Курс пройден' : \`Осталось \${total - done}\`)

// && возвращает первое ложное или последнее значение
console.log(true && 'показать', 0 && 'показать', '' && 'показать')`,
    },
    {
      stage: 'investigate',
      type: 'walk',
      code: `const score = 95
let badge
if (score >= 60) {
  badge = 'Зачёт'
} else if (score >= 90) {
  badge = 'Отлично'
} else {
  badge = 'Ещё раз'
}`,
      steps: [
        { line: 1, note: '`score` привязана к `95`.', state: { score: '95' } },
        { line: 2, note: '`badge` объявлена без значения — в ней `undefined`.', state: { score: '95', badge: 'undefined' } },
        { line: 3, note: 'Первая проверка: `95 >= 60` → `true`. Программа заходит в эту ветку.', state: { score: '95', badge: 'undefined' } },
        { line: 4, note: '`badge` получает `\'Зачёт\'`.', state: { score: '95', badge: "'Зачёт'" } },
        { line: 5, note: 'Одна ветка уже выполнена — все `else if` и `else` пропускаются **без проверки**. Условие `score >= 90` так и не вычислено.', state: { score: '95', badge: "'Зачёт'" } },
        { line: 9, note: 'Итог: 95 баллов получили «Зачёт», а не «Отлично». Проверки нужно ставить от самой строгой к самой мягкой: сначала `>= 90`, потом `>= 60`.', state: { score: '95', badge: "'Зачёт'" } },
      ],
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### || и && возвращают значения, а не true/false

\`a || b\` — первое **истинное** значение (или последнее). \`a && b\` — первое **ложное** (или последнее). Поэтому \`0 && 'текст'\` даёт \`0\` — и в React этот ноль окажется на экране.

### ?? — «по умолчанию, только если пусто»

[[a ?? b|nullish]] подставляет \`b\`, только если \`a\` — \`null\` или \`undefined\`. Для чисел и строк, где \`0\` и \`''\` — нормальные значения, нужен \`??\`, а не \`||\`.

### ?. — безопасная цепочка

[[user?.profile?.email|optional]] останавливается на первом \`null\` или \`undefined\` и возвращает \`undefined\` вместо ошибки «Cannot read properties of undefined». Работает и для вызовов — \`onSave?.()\`, и для индексов — \`list?.[0]\`.

### Ранний return вместо вложенных if

\`\`\`
function status(done, total) {
  if (total === 0) return 'Нет уроков'
  if (done === total) return 'Пройдено'
  return \`Осталось \${total - done}\`
}
\`\`\`

Каждое правило — отдельной строкой, без вложенности. Читается как список условий.

### Частые ошибки

- **Мягкое условие выше строгого.** Если \`score >= 60\` стоит перед \`score >= 90\`, до второго условия очередь не дойдёт.
- **\`||\` для чисел.** \`count || 10\` заменит честный \`0\` на \`10\`. Для значений по умолчанию — \`??\`.
- **\`?.\` везде «на всякий случай».** Если объект обязан быть, \`?.\` спрячет настоящую ошибку: вместо понятного падения будет тихий \`undefined\` где-то дальше.
- **\`=\` вместо \`===\`.** \`if (done = total)\` — присваивание, а не сравнение.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-greeting',
      task: 'Функция `greeting(user)` ломается, если `user` — `null`, а имя пустое показывает как «Привет, !». Доработай: без пользователя или без имени — «Привет, гость!». Имя из одних пробелов — тоже нет имени.',
      starter: `function greeting(user) {
  return \`Привет, \${user.name}!\`
}

console.log(greeting({ name: 'Аня' }))
console.log(greeting(null))`,
      tests: [
        { name: "greeting({ name: 'Аня' }) → 'Привет, Аня!'", code: "eq(greeting({ name: 'Аня' }), 'Привет, Аня!')" },
        { name: "greeting(null) → 'Привет, гость!'", code: "eq(greeting(null), 'Привет, гость!')" },
        { name: "greeting({}) → 'Привет, гость!'", code: "eq(greeting({}), 'Привет, гость!')" },
        { name: "greeting({ name: '   ' }) → 'Привет, гость!'", code: "eq(greeting({ name: '   ' }), 'Привет, гость!')" },
      ],
      hint: "`user?.name?.trim()` безопасно достанет имя. Пустую строку после trim подмени через `||` — здесь это как раз уместно: пустое имя должно замениться.",
      solution: `function greeting(user) {
  const name = user?.name?.trim() || 'гость'
  return \`Привет, \${name}!\`
}`,
    },
    {
      stage: 'make',
      type: 'code',
      id: 'k-badge',
      task: 'Напиши `badge(solved, total)` для карточки урока:\n\n- задач нет (`total === 0`) — `null`\n- всё решено — `\'✓ Готово\'`\n- ничего не решено — `\'Не начато\'`\n- иначе — `\'2 из 5\'`',
      starter: `function badge(solved, total) {
  // твой код
}`,
      tests: [
        { name: 'badge(0, 0) → null', code: 'eq(badge(0, 0), null)' },
        { name: "badge(5, 5) → '✓ Готово'", code: "eq(badge(5, 5), '✓ Готово')" },
        { name: "badge(0, 5) → 'Не начато'", code: "eq(badge(0, 5), 'Не начато')" },
        { name: "badge(2, 5) → '2 из 5'", code: "eq(badge(2, 5), '2 из 5')" },
      ],
      hint: 'Порядок проверок важен: badge(0, 0) подходит и под «всё решено», и под «не начато». Самый частный случай проверяй первым.',
      solution: `function badge(solved, total) {
  if (total === 0) return null
  if (solved === total) return '✓ Готово'
  if (solved === 0) return 'Не начато'
  return \`\${solved} из \${total}\`
}`,
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-discount',
      hard: true,
      symptom: 'Пользователь с персональной скидкой 0% (скидку отключили) всё равно получает стандартные 10%.',
      task: 'Если у пользователя есть своё поле `discount` — используем его, даже если это 0. Если поля нет — стандартные 10%.',
      starter: `function finalPrice(price, user) {
  const discount = user.discount || 10
  return price - (price * discount) / 100
}

console.log(finalPrice(1000, { discount: 0 }))
console.log(finalPrice(1000, {}))`,
      tests: [
        { name: 'скидка 0 → 1000', code: 'eq(finalPrice(1000, { discount: 0 }), 1000)' },
        { name: 'скидки нет → 900', code: 'eq(finalPrice(1000, {}), 900)' },
        { name: 'скидка 25 → 750', code: 'eq(finalPrice(1000, { discount: 25 }), 750)' },
      ],
      hint: 'Какой оператор считает 0 «пустым», а какой — нет?',
      solution: `function finalPrice(price, user) {
  const discount = user.discount ?? 10
  return price - (price * discount) / 100
}`,
    },
  ],

  'js-loops': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-break',
      run: true,
      q: 'Что выведет цикл?',
      code: `const lessons = ['DOM', 'События', 'fetch', 'Модули']
for (const title of lessons) {
  if (title === 'fetch') break
  if (title === 'DOM') continue
  console.log(title)
}`,
      options: [
        { t: 'Только «События»', ok: true, why: 'DOM пропущен через continue (переход к следующей итерации), на fetch цикл остановлен через break. «Модули» уже не обработаются.' },
        { t: 'События, Модули', why: 'break не пропускает элемент, а завершает весь цикл.' },
        { t: 'DOM, События', why: 'continue пропускает остаток тела цикла для DOM — до console.log дело не доходит.' },
        { t: 'События, fetch', why: 'Проверка break стоит до console.log, поэтому fetch не выводится.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-loops',
      code: `const lessons = ['DOM', 'События', 'fetch']

// for с индексом: когда нужен номер
for (let i = 0; i < lessons.length; i++) {
  console.log(i + 1, lessons[i])
}

// for...of: когда нужны только элементы
for (const title of lessons) console.log(title)

// while: когда число шагов заранее неизвестно
let n = 100
let steps = 0
while (n > 1) {
  n = Math.floor(n / 2)
  steps++
}
console.log('шагов деления пополам:', steps)

// Попробуй: замени < на <= в первом цикле. Что появится?`,
    },
    {
      stage: 'investigate',
      type: 'walk',
      code: `const floors = ['фундамент', 'стены', 'крыша']
for (let i = 0; i < floors.length; i++) {
  console.log(floors[i])
}
console.log('готово')`,
      steps: [
        { line: 1, note: 'План стройки: массив из трёх блоков. `floors.length` — `3`.', state: { floors: '[3 блока]' } },
        { line: 2, note: 'Начало: `let i = 0`. Выполняется **один раз**, до первой проверки.', state: { floors: '[3 блока]', i: '0' } },
        { line: 2, note: 'Проверка: `0 < 3` → `true`. Кран кладёт блок — выполняется тело.', state: { floors: '[3 блока]', i: '0' } },
        { line: 3, note: '`floors[0]` — первый блок.', state: { floors: '[3 блока]', i: '0' }, out: 'фундамент' },
        { line: 2, note: 'Шаг: `i++` → `1`. Снова проверка: `1 < 3` → `true`.', state: { floors: '[3 блока]', i: '1' } },
        { line: 3, note: '`floors[1]` — второй блок.', state: { floors: '[3 блока]', i: '1' }, out: 'стены' },
        { line: 2, note: 'Шаг: `i++` → `2`. Проверка: `2 < 3` → `true`.', state: { floors: '[3 блока]', i: '2' } },
        { line: 3, note: '`floors[2]` — третий блок.', state: { floors: '[3 блока]', i: '2' }, out: 'крыша' },
        { line: 2, note: 'Шаг: `i++` → `3`. Проверка: `3 < 3` → `false`. Цикл завершается, тело не выполняется. Итого: тело — 3 раза, условие — 4 раза.', state: { floors: '[3 блока]', i: '3' } },
        { line: 5, note: 'Выполнение идёт дальше после цикла. `i` здесь уже не существует: `let` виден только внутри цикла.', state: { floors: '[3 блока]' }, out: 'готово' },
      ],
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Какой цикл брать

- \`for...of\` — пройти по элементам массива или строки. Самый частый случай.
- \`for (let i = 0; i < n; i++)\` — когда нужен индекс или шаг не на единицу.
- \`while (условие)\` — когда число повторений заранее неизвестно.
- Методы массивов (\`map\`, \`filter\`, \`find\`) — когда нужен новый массив или поиск. О них — отдельный урок.

### Три вопроса к любому циклу

1. С чего начинается? (\`i = 0\` — первый элемент)
2. Когда заканчивается? (\`i < length\`, а не \`<=\`)
3. Что меняется на каждом шаге? Если ничего — цикл бесконечный.

### break и continue

\`break\` — выйти из цикла совсем. \`continue\` — пропустить остаток этой [[итерации|iteration]] и перейти к следующей. Внутри функции вместо \`break\` часто удобнее \`return\`: нашёл — сразу вернул.

### Накопитель

Переменная снаружи цикла, которую цикл наполняет:

\`\`\`
let done = 0
for (const lesson of lessons) {
  if (lesson.done) done++
}
\`\`\`

### Частые ошибки

- **\`<=\` вместо \`<\`.** [[Ошибка на единицу|offbyone]]: лишний шаг с \`list[list.length]\`, то есть \`undefined\`.
- **\`for...in\` для массива.** Перебирает **ключи** — индексы-строки \`'0'\`, \`'1'\`, — а не элементы. Для массивов — \`for...of\`.
- **Шаг, который ничего не меняет.** Если условие \`while\` не может стать ложным, цикл не закончится и страница зависнет.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-streak',
      task: 'Функция считает, сколько дней пользователь занимался. Доработай её: пусть возвращает **самую длинную серию** подряд идущих дней с занятиями (`true` подряд).',
      starter: `// days: массив по дням, true — занимался в этот день
function countDays(days) {
  let count = 0
  for (const studied of days) {
    if (studied) count++
  }
  return count
}

console.log(countDays([true, true, false, true, true, true, false]))`,
      tests: [
        { name: '[true, true, false, true, true, true, false] → 3', code: 'eq(countDays([true, true, false, true, true, true, false]), 3)' },
        { name: '[] → 0', code: 'eq(countDays([]), 0)' },
        { name: '[false, false] → 0', code: 'eq(countDays([false, false]), 0)' },
        { name: '[true, true, true, true] → 4', code: 'eq(countDays([true, true, true, true]), 4)' },
        { name: 'серия в конце: [false, true, true] → 2', code: 'eq(countDays([false, true, true]), 2)' },
      ],
      hint: 'Нужны две переменные: текущая серия и лучшая. День без занятий обнуляет текущую. После каждого дня с занятием сравни текущую с лучшей.',
      solution: `function countDays(days) {
  let current = 0
  let best = 0
  for (const studied of days) {
    current = studied ? current + 1 : 0
    if (current > best) best = current
  }
  return best
}`,
    },
    {
      stage: 'challenge',
      type: 'trace',
      id: 't-loop',
      q: 'Пройди цикл и запиши значения после каждой итерации.',
      code: `const nums = [3, 8, 2, 5]
let max = nums[0]
let count = 0
for (let i = 1; i < nums.length; i++) {
  if (nums[i] > max) {
    max = nums[i]
    count++
  }
}`,
      stepLabel: 'После итерации',
      columns: ['i', 'max', 'count'],
      rows: [
        { label: 'до цикла', cells: [{ v: '—', given: true }, '3', '0'] },
        { label: '1-й', cells: ['1', '8', '1'] },
        { label: '2-й', cells: ['2', '8', '1'] },
        { label: '3-й', cells: ['3', '8', '1'] },
      ],
      why: 'Цикл начинается с i = 1, потому что nums[0] уже взят как стартовый максимум. count считает, сколько раз максимум обновлялся: только на 8.',
      hard: true,
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-infinite',
      hard: true,
      symptom: 'Страница зависает: код выполняется бесконечно.',
      task: 'Функция должна вернуть индекс первого непройденного урока или -1, если пройдены все.',
      starter: `function firstUndone(lessons) {
  let i = 0
  while (i < lessons.length) {
    if (!lessons[i].done) return i
  }
  return -1
}

console.log(firstUndone([{ done: true }, { done: false }]))`,
      tests: [
        { name: 'второй не пройден → 1', code: 'eq(firstUndone([{ done: true }, { done: false }]), 1)' },
        { name: 'все пройдены → -1', code: 'eq(firstUndone([{ done: true }, { done: true }]), -1)' },
        { name: 'пустой список → -1', code: 'eq(firstUndone([]), -1)' },
      ],
      hint: 'Ответь на третий вопрос к циклу: что меняется на каждом шаге? Если первый урок пройден, i так и остаётся 0.',
      solution: `function firstUndone(lessons) {
  let i = 0
  while (i < lessons.length) {
    if (!lessons[i].done) return i
    i++
  }
  return -1
}`,
    },
  ],

  'm4-functions': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-return',
      run: true,
      q: 'Что выведет код?',
      code: `function double(n) {
  n * 2
}
const arrow = (n) => n * 2
const block = (n) => { n * 2 }

console.log(double(5), arrow(5), block(5))`,
      options: [
        { t: 'undefined 10 undefined', ok: true, why: 'Обычная функция и стрелка с фигурными скобками возвращают значение только через return. Короткая стрелка без скобок возвращает выражение сама.' },
        { t: '10 10 10', why: 'Без return функция с телом в { } возвращает undefined, даже если внутри что-то посчитано.' },
        { t: 'undefined 10 10', why: 'Фигурные скобки после => — это тело функции, а не объект. Без return результат undefined.' },
        { t: 'Ошибка: нет return', why: 'Отсутствие return — не ошибка. Функция просто вернёт undefined.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-functions',
      code: `// Параметры по умолчанию и возврат значения
function percent(done, total = 100) {
  if (total === 0) return 0
  return Math.round((done / total) * 100)
}
console.log(percent(3, 12), percent(42), percent(1, 0))

// Функция — это значение: её можно положить в переменную и передать
const isDone = (lesson) => lesson.done
const lessons = [{ done: true }, { done: false }, { done: true }]
console.log(lessons.filter(isDone).length)

// Попробуй: вызови percent() без аргументов. Что получится и почему?`,
    },
    {
      stage: 'investigate',
      type: 'walk',
      code: `function percent(done, total) {
  const p = done / total * 100
  return Math.round(p)
}
const result = percent(2, 3)
console.log(result)`,
      steps: [
        { line: 1, note: 'Объявление: создаётся функция с именем `percent`. Тело пока **не выполняется** — это только инструкция.', state: { percent: 'функция' } },
        { line: 5, note: 'Вызов `percent(2, 3)`. Выполнение переходит внутрь функции. Аргументы привязываются к параметрам по порядку: `done` = `2`, `total` = `3`.', state: { percent: 'функция', done: '2', total: '3' } },
        { line: 2, note: '`2 / 3 * 100` → `66.66…`', state: { percent: 'функция', done: '2', total: '3', p: '66.66…' } },
        { line: 3, note: '`return` вычисляет `Math.round(p)` → `67` и сразу завершает функцию. `done`, `total` и `p` исчезают: они жили только во время вызова.', state: { percent: 'функция' } },
        { line: 5, note: 'Вызов `percent(2, 3)` заменяется возвращённым значением. `result` привязана к `67`.', state: { percent: 'функция', result: '67' } },
        { line: 6, note: 'В консоль выводится значение `result`.', state: { percent: 'функция', result: '67' }, out: '67' },
      ],
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Три способа записать функцию

- \`function name(a) { … }\` — объявление. Можно вызвать до строки, где оно написано.
- \`const name = (a) => { … }\` — стрелочная с телом: нужен \`return\`.
- \`const name = (a) => a * 2\` — короткая стрелочная: возвращает выражение сама.

### Вход → выход

Удобнее всего функция, которая берёт всё нужное через параметры и отдаёт результат через \`return\`. Такая функция — [[чистая|pure]]: одинаковый вход всегда даёт одинаковый выход, снаружи ничего не меняется. Её легко проверить: подал вход — сравнил выход.

\`\`\`
// чистая
const percent = (done, total) => Math.round((done / total) * 100)

// с побочным эффектом: читает и меняет внешнюю переменную
let total = 0
function add(n) { total += n; return total }
\`\`\`

[[Побочные эффекты|sideeffect]] — запись в localStorage, изменение внешних переменных, запросы — нужны любой программе. Их держат отдельно от расчётов: расчёт — в чистой функции, эффект — там, где её вызывают.

### Частые ошибки

- **\`console.log\` вместо \`return\`.** Вывод в консоль ничего не возвращает: функция без \`return\` отдаёт \`undefined\`.
- **Объект из короткой стрелки без скобок.** \`() => { done: true }\` — это тело функции, вернётся \`undefined\`. Нужно \`() => ({ done: true })\`.
- **Ожидать, что значение по умолчанию сработает для \`null\`.** \`(total = 100)\` подставляется только вместо \`undefined\`, не вместо \`null\` и не вместо \`0\`.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-pure',
      task: 'Функция `addLesson` меняет глобальный массив. Перепиши её в чистую: пусть принимает список и урок и **возвращает новый список**, не трогая исходный.',
      starter: `const lessons = ['DOM']

function addLesson(title) {
  lessons.push(title)
  return lessons
}

console.log(addLesson('События'))`,
      tests: [
        { name: "addLesson(['DOM'], 'События') → ['DOM', 'События']", code: "eq(addLesson(['DOM'], 'События'), ['DOM', 'События'])" },
        { name: 'исходный массив не меняется', code: "const list = ['DOM']\naddLesson(list, 'События')\neq(list, ['DOM'])" },
        { name: 'возвращается новый массив', code: "const list = ['DOM']\nok(addLesson(list, 'X') !== list, 'Вернулся тот же массив, а нужен новый')" },
      ],
      hint: 'Новый массив из старого плюс элемент: `[...list, title]`.',
      solution: `function addLesson(list, title) {
  return [...list, title]
}`,
    },
    {
      stage: 'make',
      type: 'code',
      id: 'k-format-time',
      task: 'Напиши `formatMinutes(min)`: 45 → «45 мин», 60 → «1 ч», 95 → «1 ч 35 мин», 0 → «0 мин».',
      starter: `function formatMinutes(min) {
  // твой код
}`,
      tests: [
        { name: "45 → '45 мин'", code: "eq(formatMinutes(45), '45 мин')" },
        { name: "60 → '1 ч'", code: "eq(formatMinutes(60), '1 ч')" },
        { name: "95 → '1 ч 35 мин'", code: "eq(formatMinutes(95), '1 ч 35 мин')" },
        { name: "0 → '0 мин'", code: "eq(formatMinutes(0), '0 мин')" },
        { name: "180 → '3 ч'", code: "eq(formatMinutes(180), '3 ч')" },
      ],
      hint: 'Часы — `Math.floor(min / 60)`, остаток минут — `min % 60`. Дальше три случая: только минуты, только часы, и то и другое.',
      solution: `function formatMinutes(min) {
  const h = Math.floor(min / 60)
  const m = min % 60
  if (h === 0) return \`\${m} мин\`
  if (m === 0) return \`\${h} ч\`
  return \`\${h} ч \${m} мин\`
}`,
    },
    {
      stage: 'challenge',
      type: 'review',
      id: 'r-functions',
      hard: true,
      q: 'Функция подсчёта прогресса пришла на ревью. Тесты проходят, но есть что сказать. Найди проблемные строки.',
      code: `let lastPercent = 0

function progress(lessons) {
  const done = lessons.filter((l) => l.done).length
  lastPercent = Math.round((done / lessons.length) * 100)
  localStorage.setItem('percent', lastPercent)
  return lastPercent
}

const toPercent = (done, total) => { Math.round((done / total) * 100) }`,
      issues: [
        { lines: [5], title: 'деление на ноль', why: 'Для пустого списка 0 / 0 = NaN, и на экране будет «NaN%». Нужна проверка lessons.length === 0.' },
        { lines: [6], title: 'побочный эффект внутри расчёта', why: 'Функция «посчитать» ещё и пишет в localStorage и меняет внешнюю переменную. Её нельзя вызвать просто чтобы узнать процент. Расчёт и сохранение — отдельно.' },
        { lines: [10], title: 'стрелка с { } без return', why: 'toPercent всегда возвращает undefined. Нужно убрать фигурные скобки или добавить return.' },
      ],
      fine: {
        4: 'filter + length — нормальный способ посчитать подходящие элементы.',
      },
    },
  ],
}

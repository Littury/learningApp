// Курс JavaScript, раздел «Асинхронность»: уроки по PRIMM.
// wait — сколько мс ждать таймеры после кода. setup — скрытый код перед кодом ученика
// (здесь — учебный fetch, который отвечает без сети).

const WAIT = 'const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))'

// Учебный сервер: /api/lessons, /api/users/1, /api/search?q=…, остальное — 404.
const FETCH_MOCK = `${WAIT}
const fetch = async (url) => {
  const lessons = [
    { id: 1, title: 'Переменные', minutes: 15 },
    { id: 2, title: 'Циклы', minutes: 25 },
    { id: 3, title: 'Функции', minutes: 30 },
  ]
  const reply = (status, body, ms = 20) =>
    wait(ms).then(() => ({ ok: status >= 200 && status < 300, status, json: async () => body }))
  if (url === '/api/lessons') return reply(200, lessons)
  if (url === '/api/users/1') return reply(200, { id: 1, name: 'Аня' })
  if (url === '/api/broken') return reply(500, { error: 'Internal Server Error' })
  if (url === '/api/offline') { await wait(10); throw new TypeError('Failed to fetch') }
  if (url.startsWith('/api/search?q=')) {
    const q = decodeURIComponent(url.slice(14))
    // Короткий запрос ищется дольше: так ответы приходят не по порядку
    return reply(200, { query: q, items: lessons.filter((l) => l.title.toLowerCase().includes(q)) }, 160 / q.length)
  }
  return reply(404, { error: 'Not found' })
}`

export default {
  'js-event-loop': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-micro',
      run: true,
      hard: true,
      wait: 50,
      q: 'В каком порядке появятся числа?',
      code: `console.log(1)
setTimeout(() => console.log(2), 0)
Promise.resolve().then(() => {
  console.log(3)
  setTimeout(() => console.log(4), 0)
})
queueMicrotask(() => console.log(5))
console.log(6)`,
      options: [
        { t: '1 6 3 5 2 4', ok: true, why: 'Сначала весь синхронный код: 1 и 6. Потом все микрозадачи по очереди: then (3) и queueMicrotask (5). Только потом таймеры: 2 был поставлен раньше, 4 — позже, изнутри then.' },
        { t: '1 6 2 3 5 4', why: 'Микрозадачи (промисы, queueMicrotask) выполняются раньше любого таймера, даже с задержкой 0.' },
        { t: '1 2 3 4 5 6', why: 'setTimeout и then не выполняются сразу: они ставят функцию в очередь. Синхронный код идёт первым до конца.' },
        { t: '1 6 3 4 5 2', why: 'setTimeout внутри then ставит 4 в конец очереди таймеров, после уже ждущего 2. А 5 — микрозадача, она идёт сразу после 3.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-loop',
      wait: 400,
      code: `const start = Date.now()
const t = () => (Date.now() - start) + ' мс'

setTimeout(() => console.log('таймер 0 мс сработал через', t()), 0)
setTimeout(() => console.log('таймер 100 мс сработал через', t()), 100)

// Тяжёлый синхронный цикл на ~200 мс: пока он идёт, никто не может вмешаться
while (Date.now() - start < 200) {}
console.log('цикл закончился через', t())

Promise.resolve().then(() => console.log('промис через', t()))
// Уменьши цикл до 20 мс и сравни время таймеров`,
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Один поток и очередь

JS в браузере выполняет одну задачу за раз. Клик, ответ сервера, таймер — всё это встаёт в очередь. Пока выполняется текущий код, очередь ждёт. И экран тоже: перерисовка — одна из задач.

Порядок за один «оборот» цикла событий:

1. Синхронный код до конца.
2. **Все** микрозадачи: \`.then\`, \`await\`, \`queueMicrotask\`. Новые микрозадачи, добавленные по ходу, тоже выполняются сейчас.
3. Перерисовка, если нужна.
4. Одна задача из очереди: таймер, событие, сообщение. Потом снова шаг 2.

### Что из этого следует

- \`setTimeout(fn, 0)\` — «не раньше, чем через 0 мс». Сначала досчитается текущий код и все промисы.
- Задержка таймера — минимальная, а не точная. Если поток занят, таймер опоздает.
- Тяжёлый цикл замораживает страницу: клики не обрабатываются, анимации стоят.

### Таймеры надо останавливать

\`setTimeout\` и \`setInterval\` возвращают id. \`clearTimeout(id)\` / \`clearInterval(id)\` отменяют их. Таймер, который никто не остановил, работает вечно, даже если экран уже закрыли.

> В React каждый setInterval в useEffect должен иметь clearInterval в функции очистки. Если Claude забыл её, таймеры будут множиться при каждом заходе на экран.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-countdown',
      wait: 0,
      task: 'Обратный отсчёт срабатывает мгновенно. Переделай: `onTick` вызывается с n, n−1, … 1 **каждые 50 мс**, после последнего тика — `onDone()`. Синхронно не должно вызываться ничего.',
      starter: `function countdown(n, onTick, onDone) {
  for (let i = n; i >= 1; i--) {
    onTick(i)
  }
  onDone()
}

countdown(3, (i) => console.log(i), () => console.log('Старт!'))`,
      tests: [
        { name: 'синхронно ничего не вызывается', code: "const log = []; countdown(3, (i) => log.push(i), () => log.push('go')); eq(log, [])" },
        { name: 'через ~110 мс прошло два тика', code: "const log = []; countdown(3, (i) => log.push(i), () => log.push('go')); await new Promise((r) => setTimeout(r, 120)); eq(log, [3, 2])" },
        { name: 'через ~250 мс: 3, 2, 1, go', code: "const log = []; countdown(3, (i) => log.push(i), () => log.push('go')); await new Promise((r) => setTimeout(r, 270)); eq(log, [3, 2, 1, 'go'])" },
      ],
      hint: 'Подойдёт setInterval с шагом 50: внутри вызывай onTick(n) и уменьшай n. Когда n дошло до 0 — clearInterval и onDone(). Первый тик тогда будет через 50 мс.',
      solution: `function countdown(n, onTick, onDone) {
  const id = setInterval(() => {
    onTick(n)
    n--
    if (n === 0) {
      clearInterval(id)
      setTimeout(onDone, 50)
    }
  }, 50)
}`,
    },
    {
      stage: 'make',
      type: 'code',
      id: 'k-debounce',
      hard: true,
      wait: 0,
      task: 'Напиши `debounce(fn, ms)`. Она возвращает функцию, которая откладывает вызов fn на ms. Если её вызвали снова раньше срока, отсчёт начинается заново. В итоге fn вызывается один раз — с аргументами **последнего** вызова. Так делают поиск «по мере ввода».',
      starter: `function debounce(fn, ms) {
  // твой код
}

const search = debounce((q) => console.log('ищем', q), 100)
search('j')
search('js')
search('js ')`,
      tests: [
        { name: 'серия вызовов → один вызов fn', code: 'let calls = 0; const f = debounce(() => calls++, 50); f(); f(); f(); await new Promise((r) => setTimeout(r, 90)); eq(calls, 1)' },
        { name: 'fn получает аргументы последнего вызова', code: "let got; const f = debounce((x) => { got = x }, 50); f('a'); f('ab'); await new Promise((r) => setTimeout(r, 90)); eq(got, 'ab')" },
        { name: 'до истечения срока fn не вызвана', code: 'let calls = 0; const f = debounce(() => calls++, 80); f(); await new Promise((r) => setTimeout(r, 30)); eq(calls, 0)' },
        { name: 'пауза между сериями → два вызова', code: 'let calls = 0; const f = debounce(() => calls++, 40); f(); await new Promise((r) => setTimeout(r, 70)); f(); await new Promise((r) => setTimeout(r, 70)); eq(calls, 2)' },
      ],
      hint: 'Храни id таймера в замыкании: `let timer`. При каждом вызове — `clearTimeout(timer)` и новый `timer = setTimeout(() => fn(...args), ms)`.',
      solution: `function debounce(fn, ms) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), ms)
  }
}`,
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-interval',
      wait: 0,
      symptom: 'После нуля таймер уходит в минус: −1, −2, −3… и «Время вышло» показывается снова и снова.',
      task: 'Таймер должен вызвать onTick для каждого оставшегося значения до 0 включительно, один раз вызвать onEnd и остановиться.',
      starter: `function startTimer(seconds, onTick, onEnd) {
  let left = seconds
  setInterval(() => {
    left--
    onTick(left)
    if (left === 0) onEnd()
  }, 30)
}

startTimer(3, (s) => console.log(s), () => console.log('Время вышло'))`,
      tests: [
        { name: 'тики 2, 1, 0 и больше ничего', code: 'const ticks = []; startTimer(3, (s) => ticks.push(s), () => {}); await new Promise((r) => setTimeout(r, 250)); eq(ticks, [2, 1, 0])' },
        { name: 'onEnd вызван ровно один раз', code: 'let ends = 0; startTimer(2, () => {}, () => ends++); await new Promise((r) => setTimeout(r, 200)); eq(ends, 1)' },
      ],
      hint: 'setInterval возвращает id. Сохрани его и вызови `clearInterval(id)`, когда дошли до нуля.',
      solution: `function startTimer(seconds, onTick, onEnd) {
  let left = seconds
  const id = setInterval(() => {
    left--
    onTick(left)
    if (left === 0) {
      clearInterval(id)
      onEnd()
    }
  }, 30)
}`,
    },
  ],

  'm5-async': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-foreach',
      run: true,
      wait: 80,
      setup: WAIT,
      q: 'wait(ms) — промис, который выполнится через ms миллисекунд. Что выведет код?',
      code: `async function main() {
  const ids = [1, 2, 3]
  ids.forEach(async (id) => {
    await wait(10)
    console.log('готов', id)
  })
  console.log('всё')
}
main()`,
      options: [
        { t: 'всё, потом готов 1, готов 2, готов 3', ok: true, why: 'forEach не ждёт async-колбэки: он запускает три функции и сразу идёт дальше. Каждая встала на await, поэтому «всё» печатается первым. Чтобы дождаться, нужен `for...of` с await или `Promise.all`.' },
        { t: 'готов 1, готов 2, готов 3, потом всё', why: 'Так было бы с `for (const id of ids) { await ... }`. forEach возвращает undefined и не знает о промисах колбэков.' },
        { t: 'всё', why: 'Колбэки запущены и выполнятся, просто позже. Их вывод появится после «всё».' },
        { t: 'Ошибка: await нельзя внутри forEach', why: 'Колбэк сам помечен async, поэтому await в нём разрешён. Просто forEach его не ждёт.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-async',
      wait: 50,
      setup: WAIT,
      code: `const load = async (name, ms) => {
  await wait(ms)
  return name
}

const start = Date.now()
const a = await load('уроки', 100)
const b = await load('профиль', 100)
console.log('по очереди:', a, b, Date.now() - start, 'мс')

const start2 = Date.now()
const [c, d] = await Promise.all([load('уроки', 100), load('профиль', 100)])
console.log('параллельно:', c, d, Date.now() - start2, 'мс')

const p = load('что-то', 10)
console.log(p instanceof Promise, await p)

try {
  await Promise.all([load('ok', 10), Promise.reject(new Error('сервер упал'))])
} catch (e) {
  console.log('Promise.all упал целиком:', e.message)
}`,
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### Промис — обещание результата

Промис — объект, который сейчас «в ожидании», а потом станет выполненным (со значением) или отклонённым (с ошибкой). fetch, чтение файла, таймер-обёртка возвращают промисы.

### async / await

- \`async function\` **всегда** возвращает промис, даже если внутри \`return 5\`.
- \`await promise\` приостанавливает эту функцию до результата. Остальная программа продолжает работать.
- Ошибка в await ловится обычным try/catch.

\`\`\`
async function load() {
  try {
    const user = await getUser()
    return user.name
  } catch (e) {
    return 'Гость'
  }
}
\`\`\`

### Последовательно или параллельно

Два \`await\` подряд — запросы идут друг за другом, время складывается. Если запросы не зависят друг от друга, запускай вместе: \`await Promise.all([a(), b()])\`. Время — как у самого долгого. Но если упадёт один, упадёт весь Promise.all.

### Три частые ошибки

1. Забыли await — вместо данных лежит промис: \`[object Promise]\`, \`undefined\` у полей.
2. \`forEach(async ...)\` не ждёт колбэки. Нужен \`for...of\` или \`Promise.all(list.map(...))\`.
3. Нет try/catch — ошибка превращается в «Uncaught (in promise)», а экран застревает в загрузке.

> Увидел в ответе Claude async-функцию — проверь каждое место, где её вызывают: стоит ли там await, и что будет при ошибке.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-parallel',
      wait: 0,
      setup: `${WAIT}
const loadUser = async () => { await wait(100); return { name: 'Аня' } }
const loadLessons = async () => { await wait(100); return ['Переменные', 'Циклы'] }`,
      task: 'Экран загружается 200 мс, потому что запросы идут друг за другом. Они не зависят друг от друга: запусти их параллельно, чтобы `loadScreen` укладывалась примерно в 100 мс. Результат не меняется.',
      starter: `async function loadScreen() {
  const user = await loadUser()
  const lessons = await loadLessons()
  return { name: user.name, count: lessons.length }
}

const start = Date.now()
console.log(await loadScreen(), Date.now() - start, 'мс')`,
      tests: [
        { name: 'результат прежний', code: "eq(await loadScreen(), { name: 'Аня', count: 2 })" },
        { name: 'быстрее 160 мс', code: "const t = Date.now(); await loadScreen(); const ms = Date.now() - t; ok(ms < 160, 'заняло ' + ms + ' мс')" },
      ],
      hint: 'Запусти оба промиса сразу и дождись вместе: `const [user, lessons] = await Promise.all([loadUser(), loadLessons()])`.',
      solution: `async function loadScreen() {
  const [user, lessons] = await Promise.all([loadUser(), loadLessons()])
  return { name: user.name, count: lessons.length }
}`,
    },
    {
      stage: 'make',
      type: 'code',
      id: 'k-retry',
      hard: true,
      wait: 0,
      setup: WAIT,
      task: 'Напиши `retry(fn, times)`. Она вызывает асинхронную `fn` и возвращает её результат. Если fn бросила ошибку, пробует снова, всего не больше `times` попыток. Если все попытки неудачны, бросает **последнюю** ошибку.',
      starter: `async function retry(fn, times) {
  // твой код
}

let attempt = 0
const flaky = async () => {
  attempt++
  if (attempt < 3) throw new Error('сеть моргнула ' + attempt)
  return 'данные'
}
console.log(await retry(flaky, 5), 'с попытки', attempt)`,
      tests: [
        { name: 'успех с первой попытки', code: "eq(await retry(async () => 'ok', 3), 'ok')" },
        { name: 'успех с третьей попытки', code: "let n = 0; const f = async () => { n++; if (n < 3) throw new Error('x'); return n }; eq(await retry(f, 3), 3)" },
        { name: 'не больше times попыток', code: "let n = 0; try { await retry(async () => { n++; throw new Error('x') }, 4) } catch {} eq(n, 4)" },
        { name: 'наружу уходит последняя ошибка', code: "let n = 0; let err; try { await retry(async () => { n++; throw new Error('ошибка ' + n) }, 2) } catch (e) { err = e } eq(err && err.message, 'ошибка 2')" },
      ],
      hint: 'Цикл `for (let i = 1; i <= times; i++)`, внутри try: `return await fn()`. В catch запоминай ошибку. После цикла — `throw lastError`. Без await внутри try ошибка промиса не попадёт в catch.',
      solution: `async function retry(fn, times) {
  let lastError
  for (let i = 1; i <= times; i++) {
    try {
      return await fn()
    } catch (e) {
      lastError = e
    }
  }
  throw lastError
}`,
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-await',
      wait: 0,
      setup: `${WAIT}
const getUser = async (id) => { await wait(10); return id === 1 ? { name: 'Аня' } : null }`,
      symptom: 'На экране «Привет, undefined», а для несуществующего пользователя код не доходит до «Привет, гость».',
      task: '`greet(id)` возвращает «Привет, Аня» для пользователя 1 и «Привет, гость», если getUser вернул null.',
      starter: `async function greet(id) {
  const user = getUser(id)
  if (!user) return 'Привет, гость'
  return 'Привет, ' + user.name
}

console.log(await greet(1))
console.log(await greet(2))`,
      tests: [
        { name: "greet(1) → 'Привет, Аня'", code: "eq(await greet(1), 'Привет, Аня')" },
        { name: "greet(2) → 'Привет, гость'", code: "eq(await greet(2), 'Привет, гость')" },
      ],
      hint: 'getUser — async, значит возвращает промис. Промис — объект, он truthy, поэтому проверка на null его пропускает, а у промиса нет поля name. Дождись результата через await.',
      solution: `async function greet(id) {
  const user = await getUser(id)
  if (!user) return 'Привет, гость'
  return 'Привет, ' + user.name
}`,
    },
    {
      stage: 'challenge',
      type: 'review',
      id: 'r-async',
      hard: true,
      q: 'Claude написал загрузку профилей по кнопке. Найди строки с багами.',
      code: `async function loadProfile(id) {
  const res = await fetch('/api/users/' + id)
  const user = res.json()
  return user.name
}

function loadAll(ids) {
  return Promise.all(ids.map(loadProfile))
}

button.addEventListener('click', () => {
  loadAll([1, 2, 3])
  showDone()
})`,
      issues: [
        { lines: [3], title: 'нет await у res.json()', why: 'json() тоже асинхронный и возвращает промис. У промиса нет name, поэтому функция вернёт undefined.' },
        { lines: [12, 13], title: 'результат не дождались', why: 'loadAll запускается, но обработчик не ждёт её: «готово» покажется до загрузки, а ошибка останется необработанной. Нужен async-обработчик, await и try/catch.' },
      ],
      fine: {
        8: 'Promise.all с map — правильный способ запустить загрузки параллельно.',
        2: 'Здесь await на месте: fetch возвращает промис ответа.',
      },
    },
  ],

  'm5-fetch': [
    {
      stage: 'predict',
      type: 'concept',
      id: 'p-promise',
      run: true,
      setup: FETCH_MOCK,
      q: 'fetch здесь учебный, но ведёт себя как настоящий. Что выведет код?',
      code: `const res = fetch('/api/lessons')
console.log(typeof res.then, res.ok)

const real = await fetch('/api/lessons')
console.log(real.ok, real.status)
const data = await real.json()
console.log(data.length)`,
      options: [
        { t: 'function undefined, потом true 200, потом 3', ok: true, why: 'Без await fetch отдаёт промис: у него есть then, но нет ok. С await получаем объект ответа. Тело ответа читается отдельно — ещё одним await res.json().' },
        { t: 'function true, потом true 200, потом 3', why: 'Первый fetch вызван без await. Пока это промис ответа, а у промиса нет поля ok.' },
        { t: 'undefined undefined, потом true 200, потом 3', why: 'Промис — объект с методом then, поэтому typeof res.then — function.' },
        { t: 'function undefined, потом true 200, потом undefined', why: 'await real.json() разбирает тело ответа. Там массив из трёх уроков.' },
      ],
    },
    {
      stage: 'run',
      type: 'playground',
      id: 'pg-fetch',
      setup: FETCH_MOCK,
      code: `// Учебный сервер: /api/lessons, /api/users/1, /api/broken (500), /api/offline (нет сети), остальное — 404
for (const url of ['/api/users/1', '/api/nope', '/api/broken', '/api/offline']) {
  try {
    const res = await fetch(url)
    const body = await res.json()
    console.log(url, '→', res.status, res.ok, body)
  } catch (e) {
    console.log(url, '→ fetch бросил', e.name + ': ' + e.message)
  }
}
// Заметь: 404 и 500 — не исключения. fetch бросает, только когда ответа нет совсем.`,
    },
    {
      stage: 'investigate',
      type: 'text',
      md: `### fetch в два шага

\`\`\`
const res = await fetch('/api/lessons')     // 1. дождаться ответа (заголовки, статус)
if (!res.ok) throw new Error('HTTP ' + res.status)
const lessons = await res.json()            // 2. прочитать и разобрать тело
\`\`\`

### Когда fetch бросает ошибку, а когда нет

- Сервер ответил 404 или 500 — это **ответ**, fetch не бросает. \`res.ok\` будет false. Проверять обязан ты.
- Сети нет, сервер недоступен, CORS — ответа нет, fetch бросает TypeError.

Поэтому полноценная загрузка ловит оба случая: проверка \`res.ok\` + try/catch.

### Состояния экрана

Пользователь видит не данные, а состояние загрузки:

- **loading** — показываем скелетон или спиннер;
- **success** — данные; отдельно продумай пустой список;
- **error** — понятное сообщение и кнопка «Повторить».

Индикатор загрузки сбрасывают в \`finally\`, иначе при ошибке он будет крутиться вечно.

### Гонка запросов

Пользователь быстро печатает «j», «js». Запрос «j» может ответить **позже**, чем «js», и затереть свежий результат. Решение: помнить, какой запрос последний, и игнорировать устаревшие ответы (или отменять их через AbortController).

> Попроси Claude показать все три состояния экрана, а не только «успех». Это главное отличие учебного кода от рабочего.`,
    },
    {
      stage: 'modify',
      type: 'code',
      id: 'm-status',
      setup: FETCH_MOCK,
      task: 'Сейчас при 404 функция «успешно» возвращает `{ error: \'Not found\' }`, будто это данные. Добавь проверку: если ответ не ok, брось `new Error(\'HTTP \' + res.status)`.',
      starter: `async function loadJSON(url) {
  const res = await fetch(url)
  return res.json()
}

console.log(await loadJSON('/api/lessons'))
console.log(await loadJSON('/api/nope'))`,
      tests: [
        { name: 'успешный ответ возвращает данные', code: "eq((await loadJSON('/api/lessons')).length, 3)" },
        { name: "404 → Error('HTTP 404')", code: "let err; try { await loadJSON('/api/nope') } catch (e) { err = e } ok(err instanceof Error, 'ошибка не брошена'); eq(err.message, 'HTTP 404')" },
        { name: "500 → Error('HTTP 500')", code: "let err; try { await loadJSON('/api/broken') } catch (e) { err = e } eq(err && err.message, 'HTTP 500')" },
      ],
      hint: "Между fetch и json: `if (!res.ok) throw new Error('HTTP ' + res.status)`.",
      solution: `async function loadJSON(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error('HTTP ' + res.status)
  return res.json()
}`,
    },
    {
      stage: 'make',
      type: 'code',
      id: 'k-states',
      hard: true,
      setup: FETCH_MOCK,
      task: 'Напиши `loadWithState(url, setState)`. Сразу вызови `setState({ status: \'loading\' })`. При успехе — `{ status: \'success\', data }`. Если ответ не ok или fetch бросил ошибку — `{ status: \'error\', message }`, где message — текст ошибки (`HTTP 404` для плохого статуса).',
      starter: `async function loadWithState(url, setState) {
  // твой код
}

await loadWithState('/api/users/1', (s) => console.log(s))
await loadWithState('/api/nope', (s) => console.log(s))
await loadWithState('/api/offline', (s) => console.log(s))`,
      tests: [
        { name: 'успех: loading → success', code: "const states = []; await loadWithState('/api/users/1', (s) => states.push(s)); eq(states, [{ status: 'loading' }, { status: 'success', data: { id: 1, name: 'Аня' } }])" },
        { name: 'loading выставляется сразу', code: "const states = []; const p = loadWithState('/api/users/1', (s) => states.push(s)); eq(states, [{ status: 'loading' }]); await p" },
        { name: '404: loading → error HTTP 404', code: "const states = []; await loadWithState('/api/nope', (s) => states.push(s)); eq(states, [{ status: 'loading' }, { status: 'error', message: 'HTTP 404' }])" },
        { name: 'нет сети: loading → error', code: "const states = []; await loadWithState('/api/offline', (s) => states.push(s)); eq(states, [{ status: 'loading' }, { status: 'error', message: 'Failed to fetch' }])" },
      ],
      hint: "setState loading — до первого await. Дальше try: fetch, проверка res.ok (бросай Error), json, setState success. catch (e): setState error с e.message.",
      solution: `async function loadWithState(url, setState) {
  setState({ status: 'loading' })
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error('HTTP ' + res.status)
    const data = await res.json()
    setState({ status: 'success', data })
  } catch (e) {
    setState({ status: 'error', message: e.message })
  }
}`,
    },
    {
      stage: 'challenge',
      type: 'bugfix',
      id: 'b-race',
      hard: true,
      wait: 250,
      setup: FETCH_MOCK,
      symptom: 'Пользователь быстро набрал «ц», потом «цикл». На экране остались результаты для «ц», хотя в поле — «цикл».',
      task: 'Ответы сервера приходят не по порядку: короткий запрос ищется дольше. На экране (`shown`) всегда должен оказаться результат **последнего** вызова search, даже если старый ответ пришёл позже.',
      starter: `let shown = null

async function search(q) {
  const res = await fetch('/api/search?q=' + encodeURIComponent(q))
  shown = await res.json()
}

search('ц')
search('цикл')`,
      tests: [
        { name: 'после «ц» и «цикл» показан «цикл»', code: "search('ц'); search('цикл'); await new Promise((r) => setTimeout(r, 250)); eq(shown.query, 'цикл')" },
        { name: 'одиночный запрос показывается', code: "search('пер'); await new Promise((r) => setTimeout(r, 120)); eq(shown.query, 'пер')" },
        { name: 'три запроса подряд → последний', code: "search('ф'); search('фу'); search('функ'); await new Promise((r) => setTimeout(r, 250)); eq(shown.query, 'функ')" },
      ],
      hint: 'Заведи счётчик запросов снаружи функции. В начале search запомни свой номер: `const id = ++lastId`. После ответа, если `id !== lastId`, значит пришёл устаревший ответ — ничего не делай.',
      solution: `let shown = null
let lastId = 0

async function search(q) {
  const id = ++lastId
  const res = await fetch('/api/search?q=' + encodeURIComponent(q))
  const data = await res.json()
  if (id !== lastId) return
  shown = data
}`,
    },
    {
      stage: 'challenge',
      type: 'review',
      id: 'r-fetch',
      q: 'Claude написал загрузку уроков для экрана. Найди строки, из-за которых экран сломается при ошибке.',
      code: `async function loadLessons() {
  setLoading(true)
  const res = await fetch('/api/lessons')
  const data = await res.json()
  setLessons(data)
  setLoading(false)
}`,
      issues: [
        { lines: [4], title: 'нет проверки res.ok', why: 'При 404 или 500 в data придёт объект ошибки, например `{ error: ... }`, и он попадёт в список уроков. Перед json нужна проверка `if (!res.ok) throw ...`.' },
        { lines: [6], title: 'loading не сбросится при ошибке', why: 'Если fetch или json бросят исключение, до этой строки код не дойдёт, и загрузка будет крутиться вечно. Нужны try/catch для показа ошибки и finally для setLoading(false).' },
      ],
      fine: {
        2: 'Включить загрузку до запроса — правильно.',
        3: 'await у fetch на месте.',
      },
    },
  ],
}

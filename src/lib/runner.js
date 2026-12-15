// Песочница для кода из уроков. Работает офлайн и не видит данные приложения.
//
// env 'js'  — Web Worker: отдельный поток. Бесконечный цикл не замораживает
//             страницу, а через несколько секунд воркер просто убивается.
// env 'dom' — iframe с sandbox="allow-scripts" (чужой origin, без доступа к
//             localStorage приложения). Нужен для задач про DOM и события.
//
// Протокол: программа шлёт сообщения { type: 'log' } по ходу работы
// и одно { type: 'done', results?, error? } в конце.

// Код, который выполняется перед кодом ученика: перехват console, помощники для тестов.
const PRELUDE = String.raw`
const __fmt = (v, nested = false, depth = 0) => {
  if (typeof v === 'string') return nested ? JSON.stringify(v) : v
  if (v === undefined) return 'undefined'
  if (v === null) return 'null'
  if (typeof v === 'number') return Object.is(v, -0) ? '-0' : String(v)
  if (typeof v === 'bigint') return v + 'n'
  if (typeof v === 'boolean' || typeof v === 'symbol') return String(v)
  if (typeof v === 'function') return /^class\b/.test(Function.prototype.toString.call(v)) ? 'class ' + v.name : 'ƒ ' + (v.name || 'anonymous') + '()'
  if (v instanceof Error) return v.name + ': ' + v.message
  if (typeof Element !== 'undefined' && v instanceof Element) {
    const cls = v.className ? ' class="' + v.className + '"' : ''
    return '<' + v.tagName.toLowerCase() + (v.id ? ' id="' + v.id + '"' : '') + cls + '>'
  }
  if (v instanceof Promise) return 'Promise {…}'
  if (depth > 3) return Array.isArray(v) ? '[…]' : '{…}'
  if (Array.isArray(v)) return '[' + v.map((x) => __fmt(x, true, depth + 1)).join(', ') + ']'
  if (v instanceof Map) return 'Map(' + v.size + ') {' + [...v].map(([k, x]) => __fmt(k, true, depth + 1) + ' => ' + __fmt(x, true, depth + 1)).join(', ') + '}'
  if (v instanceof Set) return 'Set(' + v.size + ') {' + [...v].map((x) => __fmt(x, true, depth + 1)).join(', ') + '}'
  const keys = Object.keys(v)
  const name = v.constructor && v.constructor !== Object ? v.constructor.name + ' ' : ''
  if (keys.length === 0) return name + '{}'
  return name + '{ ' + keys.map((k) => (/^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)) + ': ' + __fmt(v[k], true, depth + 1)).join(', ') + ' }'
}
const __log = (level) => (...args) => __post({ type: 'log', level, text: args.map((a) => __fmt(a)).join(' ') })
console.log = __log('log')
console.info = __log('log')
console.warn = __log('warn')
console.error = __log('error')
const __eq = (a, b) => {
  if (Object.is(a, b) || (a === 0 && b === 0)) return true
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false
  if (Array.isArray(a) !== Array.isArray(b)) return false
  if (a instanceof Map && b instanceof Map) return a.size === b.size && [...a].every(([k, x]) => b.has(k) && __eq(x, b.get(k)))
  if (a instanceof Set && b instanceof Set) return a.size === b.size && [...a].every((x) => b.has(x))
  const ka = Object.keys(a), kb = Object.keys(b)
  return ka.length === kb.length && ka.every((k) => Object.prototype.hasOwnProperty.call(b, k) && __eq(a[k], b[k]))
}
// Помощники для тестов: eq — равенство по значению, ok — условие.
const eq = (actual, expected, msg) => {
  if (!__eq(actual, expected)) throw new Error((msg ? msg + '\n' : '') + 'Ожидалось: ' + __fmt(expected, true) + '\nПолучено: ' + __fmt(actual, true))
}
const ok = (cond, msg) => { if (!cond) throw new Error(msg || 'Условие не выполнено') }
const __logs = []
const __results = []
const __t = async (name, fn) => {
  try { await fn(); __results.push({ name, ok: true }) }
  catch (e) { __results.push({ name, ok: false, message: e && e.message ? e.message : String(e) }) }
}
const __sleep = (ms) => new Promise((r) => setTimeout(r, ms))
`

// iOS подменяет прямые кавычки «умными» — в коде они ломают строки.
export function normalizeQuotes(code) {
  return code.replace(/[“”„]/g, '"').replace(/[‘’]/g, "'")
}

// Собирает программу: прелюдия, код ученика, тесты. Всё в одной функции,
// чтобы тесты видели функции и переменные из кода ученика.
// setup — скрытый код перед кодом ученика: заглушки вроде fetch, тестовые данные.
export function buildProgram(code, tests = [], wait = 150, setup = '') {
  const testCalls = tests
    .map((t) => `await __t(${JSON.stringify(t.name)}, async () => {\n${t.code}\n})`)
    .join('\n')
  return `${PRELUDE}
return (async () => {
  try {
${setup}
${normalizeQuotes(code)}
;
${testCalls}
  } catch (e) {
    await __sleep(${wait})
    __post({ type: 'done', results: __results, error: { kind: 'runtime', message: (e && e.name ? e.name + ': ' : '') + (e && e.message ? e.message : String(e)) } })
    return
  }
  await __sleep(${wait})
  __post({ type: 'done', results: __results })
})()`
}

const WORKER_SRC = `
self.onmessage = (e) => {
  const __post = (m) => self.postMessage(m)
  try {
    new Function('__post', e.data.program)(__post)
  } catch (err) {
    __post({ type: 'done', error: { kind: err instanceof SyntaxError ? 'syntax' : 'runtime', message: err.name + ': ' + err.message } })
  }
}`

let workerUrl = null

function runInWorker(program, onMessage, timeout) {
  workerUrl ??= URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' }))
  const worker = new Worker(workerUrl)
  return new Promise((resolve) => {
    const timer = setTimeout(() => {
      worker.terminate()
      resolve({ error: { kind: 'timeout' } })
    }, timeout)
    worker.onmessage = (e) => {
      if (e.data.type === 'done') {
        clearTimeout(timer)
        worker.terminate()
        resolve(e.data)
      } else onMessage(e.data)
    }
    worker.onerror = (e) => {
      e.preventDefault()
      clearTimeout(timer)
      worker.terminate()
      resolve({ error: { kind: 'runtime', message: e.message } })
    }
    worker.postMessage({ program })
  })
}

let runCounter = 0

// iframe-песочница. host — элемент, куда вставить iframe (он же превью страницы).
function runInFrame(program, html, host, onMessage, timeout) {
  const id = `run-${++runCounter}`
  const frame = document.createElement('iframe')
  frame.setAttribute('sandbox', 'allow-scripts')
  frame.setAttribute('title', 'Результат')
  frame.className = 'sandbox-frame'
  // JSON.stringify + замена «<», чтобы код ученика не закрыл тег </script>.
  const payload = JSON.stringify(program).replace(/</g, '\\u003c')
  // Тема песочницы — как у приложения (а не системная), иначе в светлой теме будет белый текст.
  const dark = document.documentElement.dataset.theme === 'dark'
  frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><style>
:root{color-scheme:${dark ? 'dark' : 'light'}}
body{font:15px/1.4 -apple-system,system-ui,sans-serif;margin:12px;color:${dark ? '#eef1f8' : '#111a2e'}}
</style></head><body>${html}<script>
const __post = (m) => parent.postMessage(Object.assign({ __run: ${JSON.stringify(id)} }, m), '*')
try { new Function('__post', ${payload})(__post) }
catch (err) { __post({ type: 'done', error: { kind: err instanceof SyntaxError ? 'syntax' : 'runtime', message: err.name + ': ' + err.message } }) }
</${'script'}></body></html>`
  host.replaceChildren(frame)
  return new Promise((resolve) => {
    function listener(e) {
      if (e.source !== frame.contentWindow || e.data?.__run !== id) return
      if (e.data.type === 'done') {
        finish(e.data)
      } else onMessage(e.data)
    }
    function finish(data) {
      clearTimeout(timer)
      window.removeEventListener('message', listener)
      resolve(data)
    }
    // Если поток занят бесконечным циклом, этот таймер может сработать поздно:
    // iframe живёт в том же потоке, что и страница. Поэтому DOM-задачи короткие.
    const timer = setTimeout(() => finish({ error: { kind: 'timeout' } }), timeout)
    window.addEventListener('message', listener)
  })
}

// Запуск: возвращает { logs, results, error }. onLog — для живого вывода.
export async function runCode({ code, tests = [], env = 'js', html = '', host, wait = 150, setup = '' }, onLog = () => {}) {
  const logs = []
  const push = (m) => {
    logs.push(m)
    onLog([...logs])
  }
  const program = buildProgram(code, tests, wait, setup)
  const timeout = 3000 + wait
  const out = env === 'dom' ? await runInFrame(program, html, host, push, timeout) : await runInWorker(program, push, timeout)
  return { logs, results: out.results ?? [], error: out.error ?? null }
}

// Текст ошибки для человека.
export function errorText(error) {
  if (!error) return ''
  if (error.kind === 'timeout') return 'Код выполняется дольше 3 секунд и остановлен. Похоже на бесконечный цикл: проверь условие выхода.'
  if (error.kind === 'syntax') return `Синтаксическая ошибка — код даже не запустился. ${error.message}`
  return `Ошибка при выполнении: ${error.message}`
}

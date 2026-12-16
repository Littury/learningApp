// Проверка задач с кодом: эталонное решение проходит все тесты,
// а стартовый код — нет (иначе задача решается без единой правки).
// С флагом --show печатает реальный вывод «Предскажи» и песочниц, чтобы сверить с верным вариантом.
// DOM-задачи (env: 'dom') здесь пропускаются: их проверяет браузер.
import vm from 'node:vm'
import { allLessons } from '../src/data/program.js'
import { glossary } from '../src/data/glossary.js'
import { buildProgram } from '../src/lib/runner.js'

const show = process.argv.includes('--show')

function run(code, tests = [], setup = '', wait = 50) {
  return new Promise((resolve) => {
    const logs = []
    let finished = false
    const finish = (r) => {
      if (finished) return
      finished = true
      clearTimeout(timer)
      for (const [id, clear] of timers) clear(id)
      resolve(r)
    }
    const post = (m) => (m.type === 'done' ? finish({ ...m, logs }) : logs.push(m.text ?? m.args?.join(' ') ?? JSON.stringify(m)))
    // Таймеры программы учитываем, чтобы после прогона остановить «вечные» setInterval.
    const timers = new Set()
    const track = (fn, clear) => (...args) => { const id = fn(...args); timers.add([id, clear]); return id }
    const timer = setTimeout(() => finish({ error: { kind: 'timeout' }, logs, results: [] }), 4000)
    const context = vm.createContext({
      __hostPost: post,
      setTimeout: track(setTimeout, clearTimeout),
      setInterval: track(setInterval, clearInterval),
      clearTimeout,
      clearInterval,
      queueMicrotask,
      structuredClone,
      URL,
    })
    try {
      // Синхронная часть программы выполняется внутри runInContext, поэтому вечный цикл обрывает timeout.
      vm.runInContext(`(function (__post) {${buildProgram(code, tests, wait, setup ?? '')}\n})(__hostPost)`, context, { timeout: 2000 })
    } catch (e) {
      finish({ error: { kind: 'syntax', message: e.message }, logs, results: [] })
    }
  })
}

let errs = 0
let checked = 0

// Структура шагов: id, обязательные поля, размеры таблиц трассировки и номера строк в ревью.
const STAGES = new Set(['predict', 'run', 'investigate', 'modify', 'make', 'challenge'])
const REQUIRED = {
  text: ['md'],
  playground: ['id', 'code'],
  concept: ['id', 'q', 'options'],
  parsons: ['id', 'q', 'lines'],
  code: ['id', 'task', 'starter', 'tests', 'solution'],
  bugfix: ['id', 'task', 'symptom', 'starter', 'tests', 'solution'],
  trace: ['id', 'q', 'code', 'columns', 'rows'],
  review: ['id', 'q', 'code', 'issues'],
  walk: ['code', 'steps'],
}
function problem(where, text) {
  errs++
  console.log('✗', where, text)
}
for (const lesson of allLessons) {
  const ids = new Set()
  for (const step of lesson.steps ?? []) {
    const where = `${lesson.id}:${step.id ?? step.type}`
    if (!STAGES.has(step.stage)) problem(where, `неизвестный этап ${step.stage}`)
    const need = REQUIRED[step.type]
    if (!need) problem(where, `неизвестный тип ${step.type}`)
    for (const f of need ?? []) if (step[f] == null) problem(where, `нет поля ${f}`)
    if (step.id) {
      if (ids.has(step.id)) problem(where, 'повторяется id')
      ids.add(step.id)
    }
    if (step.type === 'concept' && step.options.filter((o) => o.ok).length !== 1) problem(where, 'верных вариантов должно быть ровно 1')
    if (step.type === 'trace') {
      for (const r of step.rows) if (r.cells.length !== step.columns.length) problem(where, `в строке «${r.label}» ${r.cells.length} ячеек вместо ${step.columns.length}`)
    }
    if (step.type === 'walk') {
      const lines = step.code.split('\n')
      for (const [n, st] of step.steps.entries()) {
        if (!st.note) problem(where, `шаг ${n + 1} без пояснения`)
        if (st.line < 1 || st.line > lines.length || !lines[st.line - 1].trim()) problem(where, `шаг ${n + 1}: строки ${st.line} нет в коде`)
      }
    }
    if (step.type === 'review') {
      const count = step.code.split('\n').length
      const bad = [...step.issues.flatMap((i) => i.lines), ...Object.keys(step.fine ?? {}).map(Number)].filter((n) => n < 1 || n > count || !step.code.split('\n')[n - 1].trim())
      if (bad.length) problem(where, `строки ${bad} вне кода или пустые`)
      const issueLines = new Set(step.issues.flatMap((i) => i.lines))
      for (const n of Object.keys(step.fine ?? {})) if (issueLines.has(Number(n))) problem(where, `строка ${n} одновременно и проблема, и «нормально»`)
    }
  }
}

// Практика: id уникальны в уроке, у вопроса ровно один верный вариант, у статьи разделы с текстом.
for (const lesson of allLessons) {
  const ids = new Set((lesson.steps ?? []).map((s) => s.id).filter(Boolean))
  for (const [i, ex] of lesson.practice.entries()) {
    const where = `${lesson.id}:${ex.id ?? i}`
    if (ex.id) {
      if (ids.has(ex.id)) problem(where, 'повторяется id')
      ids.add(ex.id)
    }
    if (ex.type === 'concept' && ex.options.filter((o) => o.ok).length !== 1) problem(where, 'верных вариантов должно быть ровно 1')
    if (ex.type === 'concept' && ex.options.some((o) => !o.why)) problem(where, 'у варианта нет why')
  }
  for (const s of lesson.article?.sections ?? []) if (!s.title || !s.md?.trim()) problem(lesson.id, 'раздел статьи без заголовка или текста')
  const links = [...lesson.learn, ...(lesson.article?.sections ?? []).flatMap((s) => s.more ?? [])]
  for (const l of links) if (!l.title || !/^https:\/\//.test(l.url)) problem(lesson.id, `ссылка без названия или не https: ${l.url}`)
  if (lesson.article && new Set(links.map((l) => l.url)).size !== links.length) problem(lesson.id, 'одна ссылка дважды')
}

// Словарь: у аналогии обязательно «где не работает», ссылки [[текст|id]] ведут на существующие термины.
for (const [id, t] of Object.entries(glossary)) {
  if (!t.term || !t.def) problem(`словарь:${id}`, 'нет term или def')
  if (t.analogy && (!t.analogy.text || !t.analogy.breaks)) problem(`словарь:${id}`, 'у аналогии нет text или breaks')
  if (t.lesson && !allLessons.some((l) => l.id === t.lesson)) problem(`словарь:${id}`, `нет урока ${t.lesson}`)
}
const termRefs = JSON.stringify([allLessons, glossary]).matchAll(/\[\[[^\]|]+\|([^\]]+)\]\]/g)
for (const [, id] of termRefs) if (!glossary[id]) problem('словарь', `ссылка на несуществующий термин ${id}`)
for (const lesson of allLessons) {
  const t = lesson.theory
  if (t && (!t.short || (t.term && !glossary[t.term]?.analogy))) problem(`${lesson.id}:theory`, 'нет short или у термина нет аналогии')
}

for (const lesson of allLessons) {
  for (const step of lesson.steps ?? []) {
    const where = `${lesson.id}:${step.id ?? step.type}`
    // Пошаговый разбор: вывод в консоль по шагам должен совпасть с настоящим.
    if (step.type === 'walk') {
      checked++
      const real = await run(step.code)
      const expected = step.steps.map((s) => s.out).filter((o) => o !== undefined)
      if (real.error) problem(where, `код падает: ${real.error.message ?? real.error.kind}`)
      else if (JSON.stringify(real.logs) !== JSON.stringify(expected)) problem(where, `вывод ${JSON.stringify(real.logs)}, а в шагах ${JSON.stringify(expected)}`)
    }
    if ((step.type === 'code' || step.type === 'bugfix') && step.env !== 'dom') {
      checked++
      const good = await run(step.solution, step.tests, step.setup, step.wait)
      const failed = good.error || good.results.length !== step.tests.length || good.results.some((r) => !r.ok)
      if (failed) {
        errs++
        console.log('✗ решение не проходит', where, good.error ?? good.results.filter((r) => !r.ok))
      }
      const bad = await run(step.starter, step.tests, step.setup, step.wait)
      if (!bad.error && bad.results.length && bad.results.every((r) => r.ok)) {
        errs++
        console.log('✗ стартовый код уже проходит тесты', where)
      }
    }
    if (show && ((step.type === 'concept' && step.run) || step.type === 'playground') && step.env !== 'dom') {
      const out = await run(step.code, [], step.setup, step.wait ?? 50)
      console.log(`\n— ${where}`)
      if (step.type === 'concept') console.log('  верный вариант:', step.options.find((o) => o.ok).t)
      for (const l of out.logs) console.log('  |', l)
      if (out.error) console.log('  ! ', out.error.message ?? out.error.kind)
    }
  }
}
console.log(`\nзадач с кодом проверено: ${checked}, ошибок: ${errs}`)
if (errs > 0) process.exit(1)

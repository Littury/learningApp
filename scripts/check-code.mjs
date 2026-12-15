// Проверка задач с кодом: эталонное решение проходит все тесты,
// а стартовый код — нет (иначе задача решается без единой правки).
// С флагом --show печатает реальный вывод «Предскажи» и песочниц, чтобы сверить с верным вариантом.
// DOM-задачи (env: 'dom') здесь пропускаются: их проверяет браузер.
import vm from 'node:vm'
import { allLessons } from '../src/data/program.js'
import { buildProgram } from '../src/lib/runner.js'

const show = process.argv.includes('--show')

function run(code, tests = [], setup = '', wait = 50) {
  return new Promise((resolve) => {
    const logs = []
    let finished = false
    const finish = (r) => { if (!finished) { finished = true; clearTimeout(timer); resolve(r) } }
    const post = (m) => (m.type === 'done' ? finish({ ...m, logs }) : logs.push(m.text ?? m.args?.join(' ') ?? JSON.stringify(m)))
    const timer = setTimeout(() => finish({ error: { kind: 'timeout' }, logs, results: [] }), 4000)
    const context = vm.createContext({ __hostPost: post, setTimeout, clearTimeout, setInterval, clearInterval, queueMicrotask, structuredClone, URL })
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
for (const lesson of allLessons) {
  for (const step of lesson.steps ?? []) {
    const where = `${lesson.id}:${step.id ?? step.type}`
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

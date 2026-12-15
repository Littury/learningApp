// Проверка DOM-задач (env: 'dom') в настоящем браузере через Playwright и тот же runner.js.
// Эталон должен проходить тесты, стартовый код — нет. С --show печатает вывод «Предскажи» и песочниц.
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { allLessons } from '../src/data/program.js'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')
const show = process.argv.includes('--show')
const runner = await readFile(new URL('../src/lib/runner.js', import.meta.url), 'utf8')

const browser = await chromium.launch()
const page = await browser.newPage()
await page.setContent('<div id="host"></div>')
await page.addScriptTag({ type: 'module', content: runner + '\nwindow.__runCode = runCode' })
await page.waitForFunction(() => window.__runCode)

const run = (opts) =>
  page.evaluate(async (o) => {
    const out = await window.__runCode({ ...o, env: 'dom', host: document.querySelector('#host') })
    return { ...out, logs: out.logs.map((l) => l.text) }
  }, opts)

let errs = 0
let checked = 0
for (const lesson of allLessons) {
  for (const step of lesson.steps ?? []) {
    if (step.env !== 'dom') continue
    const where = `${lesson.id}:${step.id}`
    const base = { html: step.html ?? '', setup: step.setup ?? '', wait: step.wait ?? 150 }
    if (step.type === 'code' || step.type === 'bugfix') {
      checked++
      const good = await run({ ...base, code: step.solution, tests: step.tests })
      if (good.error || good.results.length !== step.tests.length || good.results.some((r) => !r.ok)) {
        errs++
        console.log('✗ решение не проходит', where, good.error ?? good.results.filter((r) => !r.ok))
      }
      const bad = await run({ ...base, code: step.starter, tests: step.tests })
      if (!bad.error && bad.results.length && bad.results.every((r) => r.ok)) {
        errs++
        console.log('✗ стартовый код уже проходит тесты', where)
      }
    } else if (show && (step.type === 'playground' || (step.type === 'concept' && step.run))) {
      const out = await run({ ...base, code: step.code, tests: [] })
      console.log(`\n— ${where}`)
      if (step.type === 'concept') console.log('  верный вариант:', step.options.find((o) => o.ok).t)
      for (const l of out.logs) console.log('  |', l)
      if (out.error) console.log('  ! ', out.error.message ?? out.error.kind)
    }
  }
}
await browser.close()
console.log(`\nDOM-задач проверено: ${checked}, ошибок: ${errs}`)
if (errs > 0) process.exit(1)

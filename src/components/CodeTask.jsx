import { useRef, useState } from 'react'
import { useProgress } from '../hooks/useProgress.jsx'
import { runCode } from '../lib/runner.js'
import { loadDraft, saveDraft } from '../lib/drafts.js'
import { CodeEditor } from './CodeEditor.jsx'
import { Console } from './Console.jsx'
import { Md, Inline } from './Md.jsx'
import { Feedback } from './Feedback.jsx'
import { Code } from './Code.jsx'

// Задача с кодом. Три режима:
//   code       — написать по условию, проверка тестами
//   bugfix     — код с багом и симптомом: найти причину и исправить
//   playground — песочница без оценки: запусти, поменяй, посмотри (Run / Investigate)
//
// Тесты видны до проверки: это не экзамен, а спецификация. Подсказка — после
// первой неудачи, решение — после двух (как в задачах Парсонса).
export function CodeTask({ exKey, exercise, initiallySolved = false, draftKey = exKey }) {
  const { recordFirstTry, markSolved } = useProgress()
  const graded = exercise.type !== 'playground'
  const editor = useRef(null)
  const frameHost = useRef(null)
  const [code, setCode] = useState(() => loadDraft(draftKey) ?? exercise.starter)
  const [run, setRun] = useState(null)
  const [checks, setChecks] = useState(0) // число неудачных проверок
  const [tried, setTried] = useState(false) // была ли первая проверка
  const [solved, setSolved] = useState(initiallySolved)
  const [showSolution, setShowSolution] = useState(false)
  const busy = run?.running

  function change(next) {
    setCode(next)
    saveDraft(draftKey, next === exercise.starter ? null : next)
  }

  async function execute(withTests) {
    setRun({ logs: [], results: [], error: null, running: true })
    const out = await runCode(
      {
        code,
        tests: withTests ? exercise.tests : [],
        env: exercise.env,
        html: exercise.html,
        host: frameHost.current,
        wait: exercise.wait,
        setup: exercise.setup,
      },
      (logs) => setRun((r) => ({ ...r, logs })),
    )
    setRun({ ...out, running: false, tested: withTests })
    return out
  }

  async function check() {
    const out = await execute(true)
    const ok = !out.error && out.results.length === exercise.tests.length && out.results.every((r) => r.ok)
    if (!tried) {
      setTried(true)
      if (!solved) recordFirstTry(exKey, ok)
    } else if (ok) markSolved(exKey)
    if (ok) setSolved(true)
    else setChecks((n) => n + 1)
  }

  function reset() {
    editor.current?.setValue(exercise.starter)
    setRun(null)
  }

  function pasteSolution() {
    editor.current?.setValue(exercise.solution)
  }

  const passed = run && !run.running && run.results.length > 0 && run.results.every((r) => r.ok) && !run.error
  // Неудачная проверка: показываем итог и подсказку. Простой запуск без тестов — не проверка.
  const failed = run && !run.running && !passed && checks >= 1 && run.tested
  const failTitle = run?.error
    ? run.error.kind === 'timeout'
      ? 'Код не успел завершиться'
      : 'Код упал с ошибкой'
    : `Прошло ${run?.results.filter((r) => r.ok).length ?? 0} из ${exercise.tests?.length ?? 0} тестов`

  return (
    <div className="exercise code-task">
      {exercise.task && <Md className="exercise-q">{exercise.task}</Md>}
      {exercise.symptom && (
        <p className="symptom">
          <span className="tag tag-pink">Симптом</span> {exercise.symptom}
        </p>
      )}

      {graded && exercise.tests.length > 0 && (
        <details className="tests-spec">
          <summary>Что проверят тесты ({exercise.tests.length})</summary>
          <ul>
            {exercise.tests.map((t) => (
              <li key={t.name}>{t.name}</li>
            ))}
          </ul>
        </details>
      )}

      <CodeEditor ref={editor} value={code} onChange={change} label={graded ? 'Твой код' : 'Код примера'} />

      <div className="actions">
        {graded ? (
          <>
            <button type="button" className="btn btn-small" disabled={busy} onClick={check}>
              Проверить
            </button>
            <button type="button" className="btn btn-secondary btn-small" disabled={busy} onClick={() => execute(false)}>
              Запустить
            </button>
          </>
        ) : (
          <button type="button" className="btn btn-small" disabled={busy} onClick={() => execute(false)}>
            ▶ Запустить
          </button>
        )}
        <button type="button" className="btn btn-ghost btn-small" disabled={busy} onClick={reset}>
          Сбросить
        </button>
      </div>

      {exercise.env === 'dom' && (
        <div className="sandbox">
          <span className="sandbox-label">Страница</span>
          <div ref={frameHost} className="sandbox-host" />
        </div>
      )}

      <Console run={run} />

      {graded && passed && (
        <Feedback tone="right" title={checks === 0 ? 'Все тесты прошли с первой попытки' : 'Все тесты прошли'}>
          {exercise.why && <Inline>{exercise.why}</Inline>}
        </Feedback>
      )}

      {graded && solved && !run && (
        <Feedback tone="right" title="Задача решена">
          В редакторе — твой последний вариант кода.
        </Feedback>
      )}

      {graded && failed && (
        <Feedback tone="wrong" title={failTitle}>
          {exercise.hint ? (
            <>
              <strong>Подсказка.</strong> <Inline>{exercise.hint}</Inline>
            </>
          ) : (
            'Посмотри, какие тесты не прошли, и сравни «ожидалось» с «получено».'
          )}
        </Feedback>
      )}

      {graded && (checks >= 2 || solved) && exercise.solution && (
        <div className="solution">
          <button type="button" className="btn btn-ghost btn-small" onClick={() => setShowSolution((v) => !v)}>
            {showSolution ? 'Скрыть решение' : solved ? 'Сравнить с эталоном' : 'Показать решение'}
          </button>
          {showSolution && (
            <>
              <Code code={exercise.solution} />
              {!solved && (
                <button type="button" className="btn btn-secondary btn-small" onClick={pasteSolution}>
                  Вставить в редактор
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}

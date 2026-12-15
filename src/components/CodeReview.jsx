import { useState } from 'react'
import { useProgress } from '../hooks/useProgress.jsx'
import { Inline } from './Md.jsx'
import { Feedback } from './Feedback.jsx'

// Ревью кода от Claude: код выглядит рабочим, но в нём спрятаны проблемы.
// Отметь строки, где что-то не так. Это главный навык при работе с AI:
// не писать за него, а замечать, где он ошибся.
//
// issues: [{ lines: [3], title, why }] — проблема засчитана, если отмечена хоть одна её строка.
// fine: { 5: 'почему эта строка в порядке' } — разбор для частых ложных тревог.

export function CodeReview({ exKey, exercise, initiallySolved }) {
  const { recordFirstTry, markSolved } = useProgress()
  const lines = exercise.code.split('\n')
  const [marked, setMarked] = useState([])
  const [result, setResult] = useState(null) // { found: [bool], extra: [line] }
  const [fails, setFails] = useState(0)
  const [tried, setTried] = useState(false)
  const [solved, setSolved] = useState(initiallySolved)
  const reveal = solved || fails >= 2
  const issueLines = new Set(exercise.issues.flatMap((i) => i.lines))

  function toggle(n) {
    if (solved) return
    setMarked((m) => (m.includes(n) ? m.filter((x) => x !== n) : [...m, n]))
    setResult(null)
  }

  function check() {
    const found = exercise.issues.map((issue) => issue.lines.some((l) => marked.includes(l)))
    const extra = marked.filter((l) => !issueLines.has(l))
    const ok = found.every(Boolean) && extra.length === 0
    setResult({ found, extra })
    if (!tried) {
      setTried(true)
      if (!solved) recordFirstTry(exKey, ok)
    } else if (ok) markSolved(exKey)
    if (ok) setSolved(true)
    else setFails((n) => n + 1)
  }

  function restart() {
    setMarked([])
    setResult(null)
    setSolved(false)
    setTried(false)
    setFails(0)
  }

  const foundCount = result ? result.found.filter(Boolean).length : 0

  return (
    <div className="exercise">
      <p className="exercise-q">{exercise.q}</p>
      <p className="muted review-hint">
        Нажми на строки с проблемами. Проблем: {exercise.issues.length}.
      </p>
      <ol className="review-code" aria-label="Код для ревью">
        {lines.map((text, i) => {
          const n = i + 1
          const isMarked = marked.includes(n)
          let state = ''
          if (reveal && issueLines.has(n)) state = ' is-issue'
          else if (result?.extra.includes(n)) state = ' is-extra'
          return (
            <li key={n}>
              <button
                type="button"
                className={`review-line${isMarked ? ' is-marked' : ''}${state}`}
                aria-pressed={isMarked}
                onClick={() => toggle(n)}
              >
                <span className="review-num">{n}</span>
                <span className="review-text">{text || ' '}</span>
              </button>
            </li>
          )
        })}
      </ol>

      {result && !solved && (
        <Feedback tone="wrong" title={`Найдено ${foundCount} из ${exercise.issues.length}`}>
          {result.extra.length > 0
            ? `Лишние отметки: ${result.extra.length > 1 ? 'строки' : 'строка'} ${[...result.extra].sort((a, b) => a - b).join(', ')} — там всё в порядке.`
            : 'Перечитай код ещё раз: что будет при пустых данных, при повторном вызове, при ошибке?'}
        </Feedback>
      )}

      {result?.extra.some((n) => exercise.fine?.[n]) && (
        <ul className="review-issues">
          {result.extra
            .filter((n) => exercise.fine?.[n])
            .map((n) => (
              <li key={n}>
                <strong>Строка {n} в порядке.</strong> {exercise.fine[n]}
              </li>
            ))}
        </ul>
      )}

      {reveal && (
        <ul className="review-issues">
          {exercise.issues.map((issue, i) => (
            <li key={i} className={result && !result.found[i] && !solved ? 'is-missed' : ''}>
              <strong>
                {issue.lines.length > 1 ? 'Строки' : 'Строка'} {issue.lines.join(', ')}: {issue.title}.
              </strong>{' '}
              <Inline>{issue.why}</Inline>
            </li>
          ))}
        </ul>
      )}

      {solved ? (
        <>
          <Feedback tone="right" title="Все проблемы найдены" />
          <button type="button" className="btn btn-ghost btn-small" onClick={restart}>
            Решить заново
          </button>
        </>
      ) : (
        <div className="actions">
          <button type="button" className="btn btn-small" disabled={marked.length === 0} onClick={check}>
            Проверить
          </button>
        </div>
      )}
    </div>
  )
}

import { errorText } from '../lib/runner.js'

// Вывод запуска: console.log, ошибка, результаты тестов.
export function Console({ run }) {
  if (!run) return null
  const { logs, results, error, running } = run
  const empty = !running && logs.length === 0 && !error && results.length === 0
  return (
    <div className="console" role="status" aria-live="polite">
      {running && <p className="console-muted">Выполняется…</p>}
      {logs.length > 0 && (
        <ol className="console-logs">
          {logs.map((l, i) => (
            <li key={i} className={`console-line is-${l.level}`}>
              {l.text}
            </li>
          ))}
        </ol>
      )}
      {error && <p className="console-error">{errorText(error)}</p>}
      {results.length > 0 && (
        <ul className="test-results">
          {results.map((r, i) => (
            <li key={i} className={r.ok ? 'is-pass' : 'is-fail'}>
              <span className="test-mark" aria-hidden="true">
                {r.ok ? '✓' : '✗'}
              </span>
              <span>
                <span className="test-name">{r.name}</span>
                {!r.ok && r.message && <span className="test-message">{r.message}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
      {empty && <p className="console-muted">Код выполнился, но ничего не вывел. Добавь console.log(…), чтобы увидеть значения.</p>}
    </div>
  )
}

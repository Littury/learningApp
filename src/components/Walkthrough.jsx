import { useState } from 'react'
import { Inline } from './Md.jsx'
import { Tokens } from './Code.jsx'
import { useHighlight } from '../hooks/useHighlight.js'

// Пошаговое выполнение: что делает машина на каждой строке и что лежит в памяти.
// Это «модель исполнения» (notional machine, du Boulay; Sorva): ученик видит,
// как код работает, а не только что он выводит.
//   steps: [{ line, note, state: { имя: 'значение' }, out?: 'вывод' }]
export function Walkthrough({ code, steps, title = 'Как это работает' }) {
  const [i, setI] = useState(0)
  const step = steps[i]
  const prev = steps[i - 1]
  const lines = code.split('\n')
  const tokens = useHighlight(code)
  const names = Object.keys(step.state ?? {})
  const output = steps
    .slice(0, i + 1)
    .map((s) => s.out)
    .filter((o) => o !== undefined)

  return (
    <section className="card walk" aria-label={title}>
      <div className="exercise-head">
        <span className="tag">{title}</span>
        <span className="walk-count">
          Шаг {i + 1} из {steps.length}
        </span>
      </div>

      <pre className="code walk-code">
        {lines.map((l, n) => (
          <span key={n} className={`walk-line${n + 1 === step.line ? ' is-current' : ''}`}>
            <span className="walk-num" aria-hidden="true">
              {n + 1}
            </span>
            <span className="walk-text">{tokens?.[n]?.length ? <Tokens line={tokens[n]} /> : l || ' '}</span>
          </span>
        ))}
      </pre>

      <p className="walk-note" aria-live="polite">
        <Inline>{step.note}</Inline>
      </p>

      {names.length > 0 && (
        <dl className="walk-state">
          {names.map((name) => {
            const changed = !prev || prev.state?.[name] !== step.state[name]
            return (
              <div key={name} className={changed ? 'is-changed' : ''}>
                <dt>{name}</dt>
                <dd>{step.state[name]}</dd>
              </div>
            )
          })}
        </dl>
      )}

      {output.length > 0 && (
        <div className="walk-out">
          <span className="walk-out-label">Консоль</span>
          {output.map((o, n) => (
            <code key={n}>{o}</code>
          ))}
        </div>
      )}

      <div className="walk-nav">
        <button type="button" className="btn btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}>
          ‹ Назад
        </button>
        {i < steps.length - 1 ? (
          <button type="button" className="btn" onClick={() => setI(i + 1)}>
            Дальше ›
          </button>
        ) : (
          <button type="button" className="btn btn-ghost" onClick={() => setI(0)}>
            Сначала
          </button>
        )}
      </div>
    </section>
  )
}

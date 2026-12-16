import { useState } from 'react'
import { useProgress } from '../hooks/useProgress.jsx'
import { Inline } from './Md.jsx'
import { Feedback } from './Feedback.jsx'
import { Code } from './Code.jsx'

// Трассировка: пройти код «как компьютер» и записать значения переменных на каждом шаге.
// По исследованиям R. Lister и коллег, умение читать и трассировать код идёт раньше
// умения его писать: кто не может предсказать цикл, тот пишет его наугад.
//
// rows: [{ label, cells: ['0', { v: '1', given: true }] }] — given показываются сразу.

const cellValue = (c) => (typeof c === 'string' ? c : c.v)
const isGiven = (c) => typeof c === 'object' && c.given
// Пробелы и кавычки не важны: string, 'string', «string» — один ответ.
const norm = (s) => s.replace(/\s+/g, '').replace(/[“”«»'‘’`"]/g, '')

export function TraceTable({ exKey, exercise, initiallySolved }) {
  const { recordFirstTry, markSolved } = useProgress()
  const blank = () => exercise.rows.map((r) => r.cells.map((c) => (isGiven(c) ? cellValue(c) : '')))
  const [values, setValues] = useState(() => (initiallySolved ? exercise.rows.map((r) => r.cells.map(cellValue)) : blank()))
  const [marks, setMarks] = useState(null) // true/false по ячейкам после проверки
  const [fails, setFails] = useState(0)
  const [tried, setTried] = useState(false)
  const [solved, setSolved] = useState(initiallySolved)

  function set(r, c, v) {
    setValues((all) => all.map((row, i) => (i === r ? row.map((x, j) => (j === c ? v : x)) : row)))
    setMarks(null)
  }

  function check() {
    const m = exercise.rows.map((row, r) => row.cells.map((cell, c) => norm(values[r][c]) === norm(cellValue(cell))))
    const ok = m.every((row) => row.every(Boolean))
    setMarks(m)
    if (!tried) {
      setTried(true)
      if (!solved) recordFirstTry(exKey, ok)
    } else if (ok) markSolved(exKey)
    if (ok) setSolved(true)
    else setFails((n) => n + 1)
  }

  function reveal() {
    setValues(exercise.rows.map((r) => r.cells.map(cellValue)))
    setMarks(null)
  }

  function restart() {
    setValues(blank())
    setMarks(null)
    setSolved(false)
    setTried(false)
    setFails(0)
  }

  const filled = values.every((row) => row.every((v) => v.trim() !== ''))

  return (
    <div className="exercise">
      <p className="exercise-q">{exercise.q}</p>
      <Code code={exercise.code} />
      <div className="trace-wrap">
        <table className="trace">
          <thead>
            <tr>
              <th scope="col">{exercise.stepLabel ?? 'Момент'}</th>
              {exercise.columns.map((c) => (
                <th key={c} scope="col">
                  <code>{c}</code>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {exercise.rows.map((row, r) => (
              <tr key={r}>
                <th scope="row">{row.label}</th>
                {row.cells.map((cell, c) => {
                  const state = marks ? (marks[r][c] ? ' is-right' : ' is-wrong') : solved ? ' is-right' : ''
                  return (
                    <td key={c}>
                      {isGiven(cell) ? (
                        <span className="trace-given">{cellValue(cell)}</span>
                      ) : (
                        <input
                          className={`trace-input${state}`}
                          value={values[r][c]}
                          readOnly={solved}
                          onChange={(e) => set(r, c, e.target.value)}
                          aria-label={`${row.label}, ${exercise.columns[c]}`}
                          autoCapitalize="off"
                          autoCorrect="off"
                          autoComplete="off"
                          spellCheck={false}
                        />
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {solved ? (
        <>
          <Feedback tone="right" title="Верно">
            {exercise.why ? <Inline>{exercise.why}</Inline> : 'Ты прошёл код так же, как его выполняет компьютер.'}
          </Feedback>
          <button type="button" className="btn btn-ghost btn-small" onClick={restart}>
            Решить заново
          </button>
        </>
      ) : (
        <>
          {marks && (
            <Feedback tone="wrong" title="Есть неверные значения">
              Они отмечены в таблице. Вернись к строке кода, где значение меняется, и пройди её ещё раз.
            </Feedback>
          )}
          <div className="actions">
            <button type="button" className="btn btn-small" disabled={!filled} onClick={check}>
              Проверить
            </button>
            {fails >= 2 && (
              <button type="button" className="btn btn-ghost btn-small" onClick={reveal}>
                Показать ответ
              </button>
            )}
          </div>
        </>
      )}
    </div>
  )
}

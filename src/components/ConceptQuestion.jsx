import { useState } from 'react'
import { useProgress } from '../hooks/useProgress.jsx'
import { seededShuffle } from '../lib/shuffle.js'
import { RunBlock } from './RunBlock.jsx'
import { Inline } from './Md.jsx'

// Концептуальный вопрос в духе Peer Instruction (Mazur, Гарвард).
// Неверные варианты — не случайные, а типичные заблуждения. Поэтому у каждого
// варианта своё объяснение: важно понять не только «что верно», но и «почему
// мой вариант казался верным».
//
// Перед проверкой отмечаешь уверенность. Уверенная ошибка — сигнал заблуждения,
// такие вопросы первыми попадают в «Работу над ошибками».
// Вариант без кириллицы — это код или значение: показываем моноширинным.
const isCode = (text) => !/[а-яё]/i.test(text)

export function ConceptQuestion({ exKey, exercise, initiallySolved }) {
  const { recordFirstTry, markSolved } = useProgress()
  // Варианты перемешаны, но одинаково при каждом открытии.
  const [options] = useState(() => seededShuffle(exercise.options, exKey))
  const [selected, setSelected] = useState(null)
  const [eliminated, setEliminated] = useState([]) // неверные попытки
  const [checked, setChecked] = useState(false)
  const [solved, setSolved] = useState(initiallySolved)

  const name = `opt-${exKey}`
  const correct = checked && options[selected]?.ok

  function check(sure) {
    const ok = Boolean(options[selected].ok)
    if (eliminated.length === 0) recordFirstTry(exKey, ok, sure)
    else if (ok) markSolved(exKey)
    setChecked(true)
    if (ok) setSolved(true)
    else setEliminated((e) => [...e, selected])
  }

  function retry() {
    setChecked(false)
    setSelected(null)
  }

  function restart() {
    setSolved(false)
    setChecked(false)
    setSelected(null)
    setEliminated([])
  }

  // Режим «уже решено»: показываем ответ и разбор всех вариантов.
  if (solved) {
    return (
      <fieldset className="exercise">
        <legend>{exercise.q}</legend>
        {exercise.code && <pre className="code">{exercise.code}</pre>}
        <ul className="options">
          {options.map((o, i) => (
            <li key={i} className={`option ${o.ok ? 'is-right' : 'is-faded'}`}>
              <span className="option-mark" aria-hidden="true">
                {o.ok ? '✓' : '·'}
              </span>
              <span>
                <span className={`option-text${isCode(o.t) ? ' is-code' : ''}`}>{o.t}</span>
                <span className="option-why"><Inline>{o.why}</Inline></span>
              </span>
            </li>
          ))}
        </ul>
        {exercise.run && <RunBlock code={exercise.code} env={exercise.env} html={exercise.html} wait={exercise.wait} setup={exercise.setup} />}
        {correct && (
          <p className="feedback is-right" role="status">
            {eliminated.length === 0 ? 'Верно с первой попытки.' : 'Верно. Ниже разбор всех вариантов.'}
          </p>
        )}
        <button type="button" className="btn btn-ghost btn-small" onClick={restart}>
          Решить заново
        </button>
      </fieldset>
    )
  }

  return (
    <fieldset className="exercise">
      <legend>{exercise.q}</legend>
      {exercise.code && <pre className="code">{exercise.code}</pre>}

      <div className="options">
        {options.map((o, i) => {
          const out = eliminated.includes(i)
          return (
            <label key={i} className={`option${selected === i ? ' is-selected' : ''}${out ? ' is-wrong' : ''}`}>
              <input
                type="radio"
                name={name}
                checked={selected === i}
                disabled={out || checked}
                onChange={() => setSelected(i)}
              />
              <span>
                <span className={`option-text${isCode(o.t) ? ' is-code' : ''}`}>{o.t}</span>
                {out && <span className="option-why"><Inline>{o.why}</Inline></span>}
              </span>
            </label>
          )
        })}
      </div>

      {checked && !correct ? (
        <div className="feedback is-wrong" role="status">
          <p>Не то. Разбор твоего варианта выше. Подумай ещё.</p>
          <button type="button" className="btn btn-small" onClick={retry}>
            Попробовать ещё
          </button>
        </div>
      ) : (
        <div className="confidence">
          <p className="confidence-label">Насколько уверен в ответе?</p>
          <div className="actions">
            <button type="button" className="btn btn-small" disabled={selected === null} onClick={() => check(true)}>
              Уверен
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-small"
              disabled={selected === null}
              onClick={() => check(false)}
            >
              Сомневаюсь
            </button>
          </div>
        </div>
      )}
    </fieldset>
  )
}

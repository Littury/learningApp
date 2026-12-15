import { useState } from 'react'
import { useProgress } from '../hooks/useProgress.jsx'
import { seededShuffle } from '../lib/shuffle.js'
import { RunBlock } from './RunBlock.jsx'
import { Inline } from './Md.jsx'
import { Feedback, StatusIcon } from './Feedback.jsx'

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

  // Режим «уже решено»: верный вариант отмечен, у остальных — разбор, почему не подходят.
  if (solved) {
    return (
      <fieldset className="exercise">
        <legend>{exercise.q}</legend>
        {exercise.code && <pre className="code">{exercise.code}</pre>}
        <ul className="options">
          {options.map((o, i) => (
            <li key={i} className={`option is-static${o.ok ? ' is-right' : ''}`}>
              {o.ok ? <StatusIcon tone="right" className="option-icon" /> : <span className="option-icon" aria-hidden="true" />}
              <span>
                <span className={`option-text${isCode(o.t) ? ' is-code' : ''}`}>{o.t}</span>
                <span className="option-why">
                  <Inline>{o.why}</Inline>
                </span>
              </span>
            </li>
          ))}
        </ul>
        {correct && (
          <Feedback tone="right" title={eliminated.length === 0 ? 'Верно с первой попытки' : 'Верно'}>
            Под каждым вариантом — почему он подходит или нет.
          </Feedback>
        )}
        {exercise.run && <RunBlock code={exercise.code} env={exercise.env} html={exercise.html} wait={exercise.wait} setup={exercise.setup} />}
        <button type="button" className="btn btn-ghost btn-small" onClick={restart}>
          Решить заново
        </button>
      </fieldset>
    )
  }

  const wrong = checked && !correct

  return (
    <fieldset className="exercise">
      <legend>{exercise.q}</legend>
      {exercise.code && <pre className="code">{exercise.code}</pre>}

      <div className="options">
        {options.map((o, i) => {
          const isWrong = wrong && selected === i
          return (
            <label key={i} className={`option${selected === i ? ' is-selected' : ''}${isWrong ? ' is-wrong' : ''}`}>
              {isWrong ? (
                <StatusIcon tone="wrong" className="option-icon" />
              ) : (
                <input type="radio" name={name} checked={selected === i} disabled={checked} onChange={() => setSelected(i)} />
              )}
              <span className={`option-text${isCode(o.t) ? ' is-code' : ''}`}>{o.t}</span>
            </label>
          )
        })}
      </div>

      {wrong ? (
        <Feedback
          tone="wrong"
          title="Не совсем"
          action={
            <button type="button" className="btn btn-small" onClick={retry}>
              Попробовать ещё
            </button>
          }
        >
          <Inline>{options[selected].why}</Inline>
        </Feedback>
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

import { useProgress } from '../hooks/useProgress.jsx'
import { getResult } from '../lib/progress.js'
import { ConceptQuestion } from './ConceptQuestion.jsx'
import { ParsonsProblem } from './ParsonsProblem.jsx'

const KINDS = {
  concept: { label: 'Концептуальный вопрос', Component: ConceptQuestion },
  parsons: { label: 'Собери по порядку', Component: ParsonsProblem },
}

// Обёртка: выбирает компонент по типу и показывает метку и результат.
// fresh — начать с чистого листа, даже если задача уже решена (для повторения).
export function Exercise({ exKey, exercise, number, fresh = false }) {
  const { state } = useProgress()
  const kind = KINDS[exercise.type]
  if (!kind) return null

  const result = getResult(state, exKey)
  const { Component } = kind
  let badge = null
  if (result?.ok) badge = <span className="badge is-right">с первой попытки</span>
  else if (result?.ok === false) badge = <span className="badge is-wrong">в работе над ошибками</span>

  return (
    <section className="card exercise-card">
      <p className="eyebrow exercise-head">
        <span>
          {number != null && `${number}. `}
          {kind.label}
        </span>
        {badge}
      </p>
      <Component exKey={exKey} exercise={exercise} initiallySolved={!fresh && Boolean(result?.solved)} />
    </section>
  )
}

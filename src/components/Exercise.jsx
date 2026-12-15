import { useProgress } from '../hooks/useProgress.jsx'
import { getResult } from '../lib/progress.js'
import { ConceptQuestion } from './ConceptQuestion.jsx'
import { ParsonsProblem } from './ParsonsProblem.jsx'

const KINDS = {
  concept: { label: 'Вопрос', Component: ConceptQuestion },
  parsons: { label: 'Собери код', Component: ParsonsProblem },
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
  if (result?.ok) badge = <span className="tag tag-green">С первой попытки</span>
  else if (result?.ok === false) badge = <span className="tag tag-pink">На повторение</span>

  return (
    <section className="card exercise-card">
      <div className="exercise-head">
        <span className="tag">
          {number != null && `${number} · `}
          {exercise.type === 'parsons' && exercise.code === false ? 'Порядок шагов' : kind.label}
        </span>
        {badge}
      </div>
      <Component exKey={exKey} exercise={exercise} initiallySolved={!fresh && Boolean(result?.solved)} />
    </section>
  )
}

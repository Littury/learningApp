import { useProgress } from '../hooks/useProgress.jsx'
import { getResult } from '../lib/progress.js'
import { ConceptQuestion } from './ConceptQuestion.jsx'
import { ParsonsProblem } from './ParsonsProblem.jsx'
import { CodeTask } from './CodeTask.jsx'
import { TraceTable } from './TraceTable.jsx'
import { CodeReview } from './CodeReview.jsx'

const KINDS = {
  concept: { label: 'Вопрос', Component: ConceptQuestion },
  parsons: { label: 'Собери код', Component: ParsonsProblem },
  code: { label: 'Напиши код', Component: CodeTask },
  bugfix: { label: 'Почини баг', Component: CodeTask },
  trace: { label: 'Трассировка', Component: TraceTable },
  review: { label: 'Ревью кода от Claude', Component: CodeReview },
}

function labelFor(exercise, kind) {
  if (exercise.type === 'parsons' && exercise.code === false) return 'Порядок шагов'
  if (exercise.type === 'concept' && exercise.run) return 'Предскажи'
  return kind.label
}

// Обёртка: выбирает компонент по типу и показывает метку и результат.
// fresh — начать с чистого листа, даже если задача уже решена (для повторения).
export function Exercise({ exKey, exercise, number, fresh = false, showKind = true }) {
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
      {(showKind || exercise.hard || badge) && (
        <div className="exercise-head">
          {showKind && (
            <span className="tag">
              {number != null && `${number} · `}
              {labelFor(exercise, kind)}
            </span>
          )}
          {exercise.hard && <span className="tag tag-dark">Сложная</span>}
          {badge}
        </div>
      )}
      <Component exKey={exKey} exercise={exercise} initiallySolved={!fresh && Boolean(result?.solved)} />
    </section>
  )
}

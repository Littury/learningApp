import { useState } from 'react'
import { findExercise } from '../data/practice.js'
import { findLesson } from '../data/modules.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { findMistakes } from '../lib/progress.js'
import { Exercise } from '../components/Exercise.jsx'
import { TopBar } from '../components/TopBar.jsx'

// Работа над ошибками: всё, что не получилось с первой попытки.
// Это retrieval practice: вернуться к задаче через время полезнее, чем перечитать.
export function ReviewPage() {
  const { state } = useProgress()
  // Список фиксируем при открытии: иначе решённая задача исчезала бы прямо под пальцем.
  const [keys] = useState(() => findMistakes(state).filter((k) => findExercise(k)))
  const left = keys.filter((k) => state.practice[k]?.ok === false).length

  return (
    <main className="page">
      <TopBar backHref="#/" backLabel="Модули" />
      <header className="page-head">
        <span className="tags">
          <span className="tag tag-pink">Повторение</span>
        </span>
        <h1>Работа над ошибками</h1>
        <p className="lead">
          {keys.length === 0
            ? 'Пока пусто: всё, что ты решал, получилось с первой попытки.'
            : `Осталось ${left} из ${keys.length}. Сначала уверенные ошибки: это заблуждения, их важнее разобрать.`}
        </p>
      </header>

      {keys.map((key) => {
        const { lessonId, exercise } = findExercise(key)
        const lesson = findLesson(lessonId)
        return (
          <div key={key} className="review-item">
            <a className="review-source" href={`#/lesson/${lessonId}`}>
              {lesson.title} →
            </a>
            <Exercise exKey={key} exercise={exercise} fresh />
          </div>
        )
      })}
    </main>
  )
}

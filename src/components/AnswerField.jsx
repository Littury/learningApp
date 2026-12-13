import { useProgress } from '../hooks/useProgress.jsx'
import { answerKey } from '../lib/progress.js'

// Управляемое поле: значение живёт в состоянии прогресса, а не в DOM.
export function AnswerField({ lessonId, index, question }) {
  const { state, setAnswer } = useProgress()
  const value = state.answers[answerKey(lessonId, index)] ?? ''
  const fieldId = `q-${lessonId}-${index}`

  return (
    <div className="question">
      <label htmlFor={fieldId}>{question}</label>
      <textarea
        id={fieldId}
        value={value}
        placeholder="Твой ответ своими словами…"
        rows={3}
        onChange={(e) => setAnswer(lessonId, index, e.target.value)}
      />
    </div>
  )
}

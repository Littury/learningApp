import { createContext, useContext, useEffect, useState } from 'react'
import { loadState, saveState, emptyState } from '../lib/storage.js'
import { answerKey } from '../lib/progress.js'

// Прогресс нужен и списку, и уроку, поэтому он живёт выше них, в контексте.
const ProgressContext = createContext(null)

export function ProgressProvider({ children }) {
  // Функция в useState вызывается только при первом рендере.
  const [state, setState] = useState(loadState)

  // Синхронизация с внешней системой (localStorage) — законный повод для useEffect.
  useEffect(() => {
    saveState(state)
  }, [state])

  function toggleDone(lessonId) {
    setState((s) => {
      const done = { ...s.done }
      if (done[lessonId]) delete done[lessonId]
      else done[lessonId] = new Date().toISOString()
      return { ...s, done }
    })
  }

  function setAnswer(lessonId, index, text) {
    setState((s) => ({
      ...s,
      answers: { ...s.answers, [answerKey(lessonId, index)]: text },
    }))
  }

  function replaceAll(next) {
    setState({ done: next.done ?? {}, answers: next.answers ?? {} })
  }

  function reset() {
    setState(emptyState)
  }

  const value = { state, toggleDone, setAnswer, replaceAll, reset }
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress нужно вызывать внутри ProgressProvider')
  return ctx
}

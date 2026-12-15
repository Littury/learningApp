import { createContext, useContext, useEffect, useState } from 'react'
import { loadState, saveState, emptyState, normalize } from '../lib/storage.js'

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

  // Первая проверка в попытке: фиксируем, верно ли с первого раза.
  function recordFirstTry(key, ok, sure = null) {
    setState((s) => ({
      ...s,
      practice: { ...s.practice, [key]: { ok, sure, solved: ok, at: new Date().toISOString() } },
    }))
  }

  // Дошёл до правильного ответа со второй и следующих попыток.
  function markSolved(key) {
    setState((s) => {
      const prev = s.practice[key]
      if (!prev || prev.solved) return s
      return { ...s, practice: { ...s.practice, [key]: { ...prev, solved: true } } }
    })
  }

  function replaceAll(next) {
    setState(normalize(next))
  }

  function reset() {
    setState(emptyState)
  }

  const value = { state, toggleDone, recordFirstTry, markSolved, replaceAll, reset }
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress нужно вызывать внутри ProgressProvider')
  return ctx
}

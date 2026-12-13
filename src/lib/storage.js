// Чтение и запись в localStorage с защитой от ошибок.
// localStorage хранит только строки, поэтому объект превращаем в JSON.

const KEY = 'learn-frontend:v1'

export const emptyState = { done: {}, answers: {} }

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptyState
    const parsed = JSON.parse(raw)
    // Если формат неожиданный, не падаем, а начинаем с чистого листа.
    return {
      done: parsed.done ?? {},
      answers: parsed.answers ?? {},
    }
  } catch {
    return emptyState
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Место кончилось или приватный режим: молча пропускаем.
  }
}

// Чтение и запись в localStorage с защитой от ошибок.
// localStorage хранит только строки, поэтому объект превращаем в JSON.

const KEY = 'learn-frontend:v1'

// answers — письменные ответы из первой версии. В интерфейсе их больше нет,
// но мы их не выбрасываем: они остаются в резервной копии.
export const emptyState = { done: {}, practice: {}, answers: {} }

export function normalize(data) {
  return {
    done: data?.done ?? {},
    practice: data?.practice ?? {},
    answers: data?.answers ?? {},
  }
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return emptyState
    // Если формат неожиданный, не падаем, а берём то, что узнали.
    return normalize(JSON.parse(raw))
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

// Черновики кода в задачах: чтобы не потерять написанное, если ушёл из урока.
// Хранятся отдельно от прогресса и не синхронизируются с облаком: это рабочий мусор.
const KEY = 'learn-frontend:drafts'

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? {}
  } catch {
    return {}
  }
}

export function loadDraft(key) {
  return key ? read()[key] ?? null : null
}

// null — удалить черновик (код вернули к исходному).
export function saveDraft(key, code) {
  if (!key) return
  const all = read()
  if (code == null) delete all[key]
  else all[key] = code
  try {
    localStorage.setItem(KEY, JSON.stringify(all))
  } catch {
    // Переполнено хранилище — черновик не критичен.
  }
}

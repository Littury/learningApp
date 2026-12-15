// Чистые функции прогресса: на вход данные, на выход результат.
// Ничего не читают из localStorage и не меняют, поэтому их легко тестировать.

export function isDone(state, lessonId) {
  return Boolean(state.done[lessonId])
}

export function countDone(lessons, state) {
  return lessons.filter((l) => isDone(state, l.id)).length
}

export function percent(done, total) {
  return total === 0 ? 0 : Math.round((done / total) * 100)
}

export function findNextLesson(lessons, state) {
  return lessons.find((l) => !isDone(state, l.id))
}

// Ключ упражнения: id урока + номер. Поэтому порядок упражнений в уроке
// после старта лучше не менять — сдвинутся результаты.
export function exerciseKey(lessonId, index) {
  return `${lessonId}:${index}`
}

// Результат последней попытки:
//   ok     — верно ли с первого раза
//   sure   — был ли уверен (только у концептуальных вопросов)
//   solved — дошёл ли в итоге до правильного ответа
export function getResult(state, key) {
  return state.practice[key]
}

export function countSolved(keys, state) {
  return keys.filter((k) => state.practice[k]?.solved).length
}

// «Работа над ошибками»: всё, что не вышло с первой попытки.
// Сначала уверенные ошибки: это заблуждения, а не пробелы, и они опаснее.
export function findMistakes(state) {
  return Object.entries(state.practice)
    .filter(([, r]) => r.ok === false)
    .sort(([, a], [, b]) => Number(Boolean(b.sure)) - Number(Boolean(a.sure)))
    .map(([key]) => key)
}

export function practiceStats(state) {
  const results = Object.values(state.practice)
  return {
    tried: results.length,
    firstTry: results.filter((r) => r.ok).length,
    sureWrong: results.filter((r) => r.ok === false && r.sure).length,
  }
}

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

export function answerKey(lessonId, index) {
  return `${lessonId}:${index}`
}

export function countAnswers(state) {
  return Object.values(state.answers).filter((t) => t.trim() !== '').length
}

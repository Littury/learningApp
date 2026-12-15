// Русское склонение по числу: plural(21, ['урок', 'урока', 'уроков']) → '21 урок'.
export function plural(n, [one, few, many]) {
  const mod10 = n % 10
  const mod100 = n % 100
  const word = mod10 === 1 && mod100 !== 11 ? one : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? few : many
  return `${n} ${word}`
}

export const LESSONS = ['урок', 'урока', 'уроков']
export const TASKS = ['задание', 'задания', 'заданий']
export const COURSES = ['курс', 'курса', 'курсов']

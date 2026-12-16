// Чистые функции главной: серия дней и термин дня.

// Локальная дата 'YYYY-MM-DD': серия считается по дням пользователя, а не по UTC.
export function dayKey(date) {
  const d = new Date(date)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

// Дни, когда человек занимался: решал задачи или отмечал урок пройденным.
export function activeDays(state) {
  const stamps = [
    ...Object.values(state.practice).map((r) => r.at),
    ...Object.values(state.done).filter((v) => typeof v === 'string'),
  ]
  return new Set(stamps.filter(Boolean).map(dayKey))
}

// Сколько дней подряд, считая сегодня. Если сегодня ещё не занимался —
// серия со вчера не обрывается: день ещё не кончился.
export function streak(state, now = new Date()) {
  const days = activeDays(state)
  const d = new Date(now)
  if (!days.has(dayKey(d))) d.setDate(d.getDate() - 1)
  let n = 0
  while (days.has(dayKey(d))) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

// Термин дня: один и тот же весь день, на следующий — другой.
export function termOfDay(ids, now = new Date()) {
  const day = Math.floor(new Date(dayKey(now)).getTime() / 86400000)
  return ids[day % ids.length]
}

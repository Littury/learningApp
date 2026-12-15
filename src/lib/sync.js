// Слияние прогресса с устройства и из облака. Чистая функция: легко тестировать.
//
// Правила:
//   done     — объединение: урок пройден, если он пройден хоть где-то;
//   practice — по каждому упражнению берём более свежую попытку (поле at);
//   answers  — объединение, при конфликте побеждает устройство.
export function mergeStates(local, remote) {
  if (!remote) return local
  const practice = { ...remote.practice }
  for (const [key, r] of Object.entries(local.practice ?? {})) {
    const other = practice[key]
    if (!other || (r.at ?? '') >= (other.at ?? '')) practice[key] = r
  }
  return {
    done: { ...remote.done, ...local.done },
    practice,
    answers: { ...remote.answers, ...local.answers },
  }
}

// Перемешивание «с зерном»: один и тот же id даёт один и тот же порядок.
// Обычный Math.random() перемешивал бы варианты при каждом рендере,
// и ответ прыгал бы под пальцем.

function hash(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

// mulberry32: крошечный генератор псевдослучайных чисел.
function random(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Тасование Фишера–Йетса. Не меняет исходный массив.
export function seededShuffle(items, seed) {
  const rnd = random(hash(seed))
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

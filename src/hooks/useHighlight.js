import { useEffect, useState } from 'react'

// Парсер JS разберёт HTML-документ или CSS неправильно — такой код оставляем без подсветки.
function isHighlightable(code) {
  if (/^\s*</.test(code)) return false
  const css = /^\s*[.#@a-z*:[][^\n{;=()]*\{[^}]*:[^}]*;/im.test(code)
  return !css || /\b(const|let|function|return|=>)\b/.test(code)
}

const cache = new Map()
let loader = null

// Строки кода с токенами или null, пока модуль подсветки грузится (или код не JS).
export function useHighlight(code) {
  const ok = Boolean(code) && isHighlightable(code)
  const [, setLoaded] = useState(0)
  useEffect(() => {
    if (!ok || cache.has(code)) return
    let alive = true
    loader ??= import('../lib/highlight.js')
    loader.then(({ tokenize }) => {
      cache.set(code, tokenize(code))
      if (alive) setLoaded((n) => n + 1)
    })
    return () => {
      alive = false
    }
  }, [code, ok])
  return ok ? (cache.get(code) ?? null) : null
}

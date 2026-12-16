import { useEffect, useState } from 'react'

// Парсер JS разберёт HTML-документ или CSS неправильно — такой код оставляем без подсветки.
export function isHighlightable(code) {
  if (/^\s*</.test(code)) return false
  const css = /^\s*[.#@a-z*:[][^\n{;=()]*\{[^}]*:[^}]*;/im.test(code)
  return !css || /\b(const|let|function|return|=>)\b/.test(code)
}

const cache = new Map()
let loader = null

// Строки кода с токенами или null, пока модуль подсветки грузится (или код не JS).
export function useHighlight(code) {
  const ok = Boolean(code) && isHighlightable(code)
  const [lines, setLines] = useState(() => (ok ? cache.get(code) ?? null : null))
  useEffect(() => {
    if (!ok) return
    if (cache.has(code)) {
      setLines(cache.get(code))
      return
    }
    let alive = true
    loader ??= import('../lib/highlight.js')
    loader.then(({ tokenize }) => {
      const t = tokenize(code)
      cache.set(code, t)
      if (alive) setLines(t)
    })
    return () => {
      alive = false
    }
  }, [code, ok])
  return lines
}

export function Tokens({ line }) {
  return line.map(([text, cls], i) =>
    cls ? (
      <span key={i} className={cls}>
        {text}
      </span>
    ) : (
      text
    ),
  )
}

// <pre class="code"> с подсветкой: сначала простой текст, через миг — цветной.
export function Code({ code, className = 'code' }) {
  const lines = useHighlight(code)
  return (
    <pre className={className}>
      {lines
        ? lines.map((line, i) => (
            <span key={i}>
              <Tokens line={line} />
              {i < lines.length - 1 && '\n'}
            </span>
          ))
        : code}
    </pre>
  )
}

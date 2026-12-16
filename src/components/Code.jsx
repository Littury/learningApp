import { useHighlight } from '../hooks/useHighlight.js'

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

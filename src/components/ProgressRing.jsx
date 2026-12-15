import { percent } from '../lib/progress.js'

// Кольцо прогресса с подписью в центре. Рисуется одним conic-gradient,
// поэтому это просто div, без SVG.
export function ProgressRing({ done, total, children, label }) {
  const p = percent(done, total)
  const complete = total > 0 && done === total
  return (
    <span
      className={`ring${complete ? ' is-complete' : ''}`}
      style={{ '--p': `${p}%` }}
      role="img"
      aria-label={`${label}: ${done} из ${total}`}
    >
      <span className="ring-inner" aria-hidden="true">
        {complete ? '✓' : children}
      </span>
    </span>
  )
}

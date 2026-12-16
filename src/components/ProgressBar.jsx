import { percent } from '../lib/progress.js'

export function ProgressBar({ done, total, label, hideText = false }) {
  const p = percent(done, total)
  return (
    <div className="progress">
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={p}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div className="progress-fill" style={{ width: `${p}%` }} />
      </div>
      {!hideText && (
        <span className="progress-text">
          {done}/{total}
        </span>
      )}
    </div>
  )
}

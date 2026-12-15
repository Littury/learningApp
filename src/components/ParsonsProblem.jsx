import { useState } from 'react'
import { useProgress } from '../hooks/useProgress.jsx'
import { seededShuffle } from '../lib/shuffle.js'

// Задача Парсонса (Parsons & Haden, 2006): правильные строки перемешаны,
// их нужно собрать в верном порядке. Часть строк — лишние «ловушки» с типичной
// ошибкой. Развивается в Berkeley (Faded Parsons, ACE Lab) и Мичигане (B. Ericson).
//
// Против «перебора наугад»: подсказка о первой неверной строке появляется
// только после проверки, а решение можно открыть после двух неудачных попыток.

function findFirstError(placed, lines) {
  const n = Math.max(placed.length, lines.length)
  for (let i = 0; i < n; i++) {
    if (placed[i]?.text !== lines[i] || placed[i]?.trap) return i
  }
  return -1
}

export function ParsonsProblem({ exKey, exercise, initiallySolved }) {
  const { recordFirstTry, markSolved } = useProgress()
  const isCode = exercise.code !== false

  // Пул: правильные строки и ловушки вперемешку. id — позиция в пуле,
  // потому что одинаковый текст (например, «}») может встречаться дважды.
  const [pool] = useState(() =>
    seededShuffle(
      [...exercise.lines.map((text) => ({ text })), ...(exercise.traps ?? []).map((text) => ({ text, trap: true }))],
      exKey,
    ).map((item, id) => ({ ...item, id })),
  )
  const [placed, setPlaced] = useState([]) // id из пула в выбранном порядке
  const [tries, setTries] = useState(0)
  const [error, setError] = useState(null) // { index, trap } после неудачной проверки
  const [solved, setSolved] = useState(initiallySolved)
  const [revealed, setRevealed] = useState(false)

  const placedItems = placed.map((id) => pool[id])
  const left = pool.filter((p) => !placed.includes(p.id))

  function add(id) {
    setPlaced((p) => [...p, id])
    setError(null)
  }

  function remove(id) {
    setPlaced((p) => p.filter((x) => x !== id))
    setError(null)
  }

  function check() {
    const index = findFirstError(placedItems, exercise.lines)
    const ok = index === -1
    if (tries === 0) recordFirstTry(exKey, ok)
    else if (ok) markSolved(exKey)
    setTries((t) => t + 1)
    if (ok) setSolved(true)
    else setError({ index, trap: Boolean(placedItems[index]?.trap) })
  }

  function restart() {
    setPlaced([])
    setTries(0)
    setError(null)
    setSolved(false)
    setRevealed(false)
  }

  const lineClass = `parsons-line${isCode ? ' is-code' : ''}`

  if (solved || revealed) {
    return (
      <div className="exercise" role="group" aria-label={exercise.q}>
        <p className="exercise-q">{exercise.q}</p>
        <ol className="parsons-answer">
          {exercise.lines.map((text, i) => (
            <li key={i} className={`${lineClass} is-right`}>
              {text}
            </li>
          ))}
        </ol>
        {exercise.traps?.length > 0 && (
          <p className="hint">
            Лишние строки: {exercise.traps.map((t) => `«${t.trim()}»`).join(', ')}.
          </p>
        )}
        <p className={`feedback ${revealed ? 'is-wrong' : 'is-right'}`} role="status">
          {revealed ? 'Решение показано. Задача осталась в «Работе над ошибками».' : tries === 1 ? 'Собрано с первой попытки.' : 'Собрано.'}
        </p>
        {exercise.why && <p className="option-why">{exercise.why}</p>}
        <button type="button" className="btn btn-secondary btn-small" onClick={restart}>
          Собрать заново
        </button>
      </div>
    )
  }

  return (
    <div className="exercise" role="group" aria-label={exercise.q}>
      <p className="exercise-q">{exercise.q}</p>

      <p className="parsons-label">Твой порядок · нажми строку, чтобы убрать</p>
      <ol className="parsons-answer">
        {placedItems.length === 0 && <li className="parsons-empty">Пусто. Выбирай строки снизу.</li>}
        {placedItems.map((item, i) => (
          <li key={item.id}>
            <button
              type="button"
              className={`${lineClass}${error && i >= error.index ? ' is-wrong' : ''}${error && i < error.index ? ' is-right' : ''}`}
              onClick={() => remove(item.id)}
            >
              {item.text}
            </button>
          </li>
        ))}
      </ol>

      <p className="parsons-label">Строки · нажми, чтобы добавить</p>
      <ul className="parsons-pool">
        {left.map((item) => (
          <li key={item.id}>
            <button type="button" className={lineClass} onClick={() => add(item.id)}>
              {item.text}
            </button>
          </li>
        ))}
      </ul>

      {error && (
        <p className="feedback is-wrong" role="status">
          {error.trap
            ? `Строка ${error.index + 1} лишняя: в решении её нет.`
            : error.index >= placedItems.length
              ? `Первые ${error.index} на месте, но собрано не всё.`
              : `Первые ${error.index} на месте, ошибка в строке ${error.index + 1}.`}
        </p>
      )}

      <div className="actions">
        <button type="button" className="btn btn-small" disabled={placed.length === 0} onClick={check}>
          Проверить
        </button>
        {tries >= 2 && (
          <button type="button" className="btn btn-secondary btn-small" onClick={() => setRevealed(true)}>
            Показать решение
          </button>
        )}
      </div>
    </div>
  )
}

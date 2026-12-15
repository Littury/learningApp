import { useState } from 'react'
import { allLessons } from '../data/modules.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { countDone, practiceStats } from '../lib/progress.js'
import { totalExercises } from '../data/practice.js'
import { TopBar } from '../components/TopBar.jsx'

// Safari может очистить данные сайта, поэтому полезно иметь копию в файле.
export function DataPage() {
  const { state, replaceAll, reset } = useProgress()
  const [message, setMessage] = useState('')
  const stats = practiceStats(state)
  const oldAnswers = Object.values(state.answers).filter((t) => String(t).trim() !== '').length

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `learn-frontend-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setMessage('Файл сохранён.')
  }

  async function importJson(e) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const data = JSON.parse(await file.text())
      if (typeof data !== 'object' || data === null) throw new Error('bad')
      replaceAll(data)
      setMessage('Данные восстановлены.')
    } catch {
      setMessage('Не получилось прочитать файл. Это точно экспорт из приложения?')
    }
    e.target.value = ''
  }

  function onReset() {
    if (window.confirm('Удалить весь прогресс и результаты упражнений? Это нельзя отменить.')) {
      reset()
      setMessage('Всё очищено.')
    }
  }

  return (
    <main className="page">
      <TopBar backHref="#/" backLabel="Модули" />
      <header className="page-head">
        <h1>Мои данные</h1>
      </header>

      {/* Плитки с крупными цифрами: главное видно с первого взгляда. */}
      <ul className="stats">
        <li className="card stat">
          <strong>
            {countDone(allLessons, state)}
            <small>/{allLessons.length}</small>
          </strong>
          <span>уроков пройдено</span>
        </li>
        <li className="card stat">
          <strong>
            {stats.tried}
            <small>/{totalExercises}</small>
          </strong>
          <span>упражнений начато</span>
        </li>
        <li className="card stat">
          <strong>{stats.firstTry}</strong>
          <span>с первой попытки</span>
        </li>
        <li className="card stat">
          <strong className={stats.sureWrong > 0 ? 'is-pink' : ''}>{stats.sureWrong}</strong>
          <span>уверенных ошибок</span>
        </li>
      </ul>
      {oldAnswers > 0 && (
        <p className="muted">Письменные ответы из прошлой версии ({oldAnswers}) остаются в резервной копии.</p>
      )}

      <section className="card stack-sm">
        <span className="tag">Резервная копия</span>
        <p>Всё хранится только на этом устройстве. Делай копию раз в пару недель.</p>
        <div className="actions">
          <button type="button" className="btn" onClick={exportJson}>
            Скачать копию
          </button>
          <label className="btn btn-dark">
            Загрузить копию
            <input type="file" accept="application/json,.json" onChange={importJson} hidden />
          </label>
        </div>
      </section>

      <section className="card stack-sm">
        <span className="tag">Начать заново</span>
        <button type="button" className="btn btn-danger" onClick={onReset}>
          Очистить всё
        </button>
      </section>

      {message && (
        <p className="toast" role="status">
          {message}
        </p>
      )}
    </main>
  )
}

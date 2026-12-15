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
      <header className="hero">
        <h1>Мои данные</h1>
        <p>
          Пройдено уроков: {countDone(allLessons, state)} из {allLessons.length}.
        </p>
        <p>
          Упражнений начато: {stats.tried} из {totalExercises}, с первой попытки: {stats.firstTry}.
          {stats.sureWrong > 0 && ` Уверенных ошибок: ${stats.sureWrong}.`}
        </p>
        {oldAnswers > 0 && <p className="hint">Письменные ответы из прошлой версии ({oldAnswers}) остаются в резервной копии.</p>}
      </header>

      <section className="card">
        <h2>Резервная копия</h2>
        <p>Всё хранится только на этом устройстве. Делай копию раз в пару недель.</p>
        <div className="actions">
          <button type="button" className="btn" onClick={exportJson}>
            Скачать копию (JSON)
          </button>
          <label className="btn btn-secondary">
            Загрузить из файла
            <input type="file" accept="application/json,.json" onChange={importJson} hidden />
          </label>
        </div>
      </section>

      <section className="card">
        <h2>Начать заново</h2>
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

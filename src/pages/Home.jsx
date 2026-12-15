import { modules, allLessons } from '../data/modules.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { countDone, findMistakes, findNextLesson } from '../lib/progress.js'
import { ProgressBar } from '../components/ProgressBar.jsx'

export function Home() {
  const { state } = useProgress()
  const done = countDone(allLessons, state)
  const next = findNextLesson(allLessons, state)
  const mistakes = findMistakes(state).length
  const nextModule = next && modules.find((m) => m.id === next.moduleId)

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">До junior frontend</p>
        <h1>Учусь думать, а не копировать</h1>
        <ProgressBar done={done} total={allLessons.length} label="Общий прогресс" />
      </header>

      {next ? (
        <a className="card continue" href={`#/lesson/${next.id}`}>
          <span className="eyebrow">Продолжить · модуль {nextModule.num}</span>
          <strong>{next.title}</strong>
        </a>
      ) : (
        <div className="card continue">
          <strong>Программа пройдена. Время оформлять кейс и идти на собеседования.</strong>
        </div>
      )}

      <section aria-labelledby="modules-title">
        <h2 id="modules-title">Модули</h2>
        <ul className="grid">
          {modules.map((m) => (
            <li key={m.id}>
              <a className="card module-card" href={`#/module/${m.id}`}>
                <span className="module-num">{m.num}</span>
                <span className="module-body">
                  <strong>{m.title}</strong>
                  <ProgressBar
                    done={countDone(m.lessons, state)}
                    total={m.lessons.length}
                    label={`Прогресс модуля ${m.num}`}
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {mistakes > 0 && (
        <a className="card review-link" href="#/review">
          <span className="eyebrow">Работа над ошибками</span>
          <strong>Не вышло с первой попытки: {mistakes}</strong>
        </a>
      )}

      <footer className="footer">
        <a href="#/data">Мои данные и резервная копия</a>
      </footer>
    </main>
  )
}

import { findModule } from '../data/modules.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { countDone, isDone } from '../lib/progress.js'
import { ProgressBar } from '../components/ProgressBar.jsx'
import { TopBar } from '../components/TopBar.jsx'
import { NotFound } from './NotFound.jsx'

export function ModulePage({ id }) {
  const { state } = useProgress()
  const module = findModule(id)
  if (!module) return <NotFound />

  return (
    <main className="page">
      <TopBar backHref="#/" backLabel="Модули" />
      <header className="hero">
        <p className="eyebrow">
          Модуль {module.num} · ~{module.hours} ч
        </p>
        <h1>{module.title}</h1>
        <ProgressBar done={countDone(module.lessons, state)} total={module.lessons.length} label="Прогресс модуля" />
      </header>

      <section className="why">
        <h2>Зачем, если есть Claude</h2>
        <p>{module.why}</p>
      </section>

      <section className="card">
        <h2>Шаг приложения</h2>
        <p>{module.appStep}</p>
      </section>

      <section aria-labelledby="lessons-title">
        <h2 id="lessons-title">Уроки</h2>
        <ol className="lesson-list">
          {module.lessons.map((l) => {
            const done = isDone(state, l.id)
            return (
              <li key={l.id}>
                <a className={`card lesson-row${done ? ' is-done' : ''}`} href={`#/lesson/${l.id}`}>
                  <span className="check" aria-hidden="true">
                    {done ? '✓' : ''}
                  </span>
                  <span>{l.title}</span>
                  <span className="sr-only">{done ? ' (пройден)' : ''}</span>
                </a>
              </li>
            )
          })}
        </ol>
      </section>
    </main>
  )
}

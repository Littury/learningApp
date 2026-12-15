import { findModule } from '../data/modules.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { countDone, findNextLesson, isDone } from '../lib/progress.js'
import { ProgressBar } from '../components/ProgressBar.jsx'
import { TopBar } from '../components/TopBar.jsx'
import { NotFound } from './NotFound.jsx'

export function ModulePage({ id }) {
  const { state } = useProgress()
  const module = findModule(id)
  if (!module) return <NotFound />

  const next = findNextLesson(module.lessons, state)

  return (
    <main className="page">
      <TopBar backHref="#/" backLabel="Модули" />

      <section className="hero-card">
        <span className="tags">
          <span className="tag tag-dark">Модуль {module.num}</span>
          <span className="tag tag-dark">~{module.hours} ч</span>
        </span>
        <h1 className="hero-title hero-title-left">{module.title}</h1>
        <ProgressBar done={countDone(module.lessons, state)} total={module.lessons.length} label="Прогресс модуля" />
        {next && (
          <a className="btn btn-block" href={`#/lesson/${next.id}`}>
            {countDone(module.lessons, state) === 0 ? 'Начать модуль' : 'Продолжить'}
          </a>
        )}
      </section>

      <section className="card stack-sm">
        <span className="tag">Зачем, если есть Claude</span>
        <p className="lead">{module.why}</p>
      </section>

      <section className="card stack-sm">
        <span className="tag">Шаг приложения</span>
        <p>{module.appStep}</p>
      </section>

      <section aria-labelledby="lessons-title" className="stack">
        <h2 id="lessons-title" className="section-title">
          Уроки
        </h2>
        <ol className="list">
          {module.lessons.map((l, i) => {
            const done = isDone(state, l.id)
            return (
              <li key={l.id}>
                <a className={`card row-card lesson-row${done ? ' is-done' : ''}`} href={`#/lesson/${l.id}`}>
                  <span className="row-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="row-title">{l.title}</span>
                  <span className="check" aria-hidden="true">
                    {done ? '✓' : ''}
                  </span>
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

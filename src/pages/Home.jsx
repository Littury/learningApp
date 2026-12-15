import { modules, allLessons } from '../data/modules.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { countDone, findMistakes, findNextLesson } from '../lib/progress.js'
import { ProgressBar } from '../components/ProgressBar.jsx'
import { ProgressRing } from '../components/ProgressRing.jsx'
import { TopBar } from '../components/TopBar.jsx'

export function Home() {
  const { state } = useProgress()
  const done = countDone(allLessons, state)
  const next = findNextLesson(allLessons, state)
  const mistakes = findMistakes(state).length
  const nextModule = next && modules.find((m) => m.id === next.moduleId)

  return (
    <main className="page">
      <TopBar>
        <a className="topbar-link" href="#/data">
          Данные
        </a>
      </TopBar>

      {/* Главный блок: одна мысль и одно действие. */}
      <section className="hero-card">
        <h1 className="hero-title">
          Учусь <span className="mark-tilt">думать</span>, а&nbsp;не <span className="mark-outline">копировать</span>
        </h1>
        <div className="hero-progress">
          <ProgressBar done={done} total={allLessons.length} label="Общий прогресс" />
          <p className="hero-caption">
            Пройдено {done} из {allLessons.length} уроков
          </p>
        </div>
        {next ? (
          <a className="btn btn-block" href={`#/lesson/${next.id}`}>
            Продолжить
          </a>
        ) : (
          <p className="hero-caption">Программа пройдена. Время оформлять кейс и идти на собеседования.</p>
        )}
        {next && (
          <p className="hero-next">
            Модуль {nextModule.num} · {next.title}
          </p>
        )}
      </section>

      {mistakes > 0 && (
        <a className="card row-card review-link" href="#/review">
          <span className="row-body">
            <span className="tag tag-pink">Работа над ошибками</span>
            <strong className="row-title">Не вышло с первой попытки: {mistakes}</strong>
          </span>
          <span className="row-arrow" aria-hidden="true">
            →
          </span>
        </a>
      )}

      <section aria-labelledby="modules-title" className="stack">
        <h2 id="modules-title" className="section-title">
          Модули
        </h2>
        <ul className="grid">
          {modules.map((m) => {
            const mDone = countDone(m.lessons, state)
            return (
              <li key={m.id}>
                <a className="card row-card" href={`#/module/${m.id}`}>
                  <span className="row-body">
                    <strong className="row-title">{m.title}</strong>
                    <span className="tags">
                      <span className="tag">{m.lessons.length} уроков</span>
                      <span className="tag">~{m.hours} ч</span>
                    </span>
                  </span>
                  <ProgressRing done={mDone} total={m.lessons.length} label={`Модуль ${m.num}`}>
                    {m.num}
                  </ProgressRing>
                </a>
              </li>
            )
          })}
        </ul>
      </section>

      <footer className="footer-dark">
        <p className="footer-title">Ещё</p>
        <a href="#/review">Работа над ошибками</a>
        <a href="#/data">Мои данные и резервная копия</a>
        <p className="footer-note">Данные хранятся только на этом устройстве.</p>
      </footer>
    </main>
  )
}

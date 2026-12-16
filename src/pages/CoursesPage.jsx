import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { allLessons, courses, findCourse, lessonExercises } from '../data/program.js'
import { LESSONS, TASKS, plural } from '../lib/plural.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { countDone, countSolved, findNextLesson, isDone } from '../lib/progress.js'
import { CourseArt } from '../components/CourseArt.jsx'
import { ProgressBar } from '../components/ProgressBar.jsx'
import { TopBar } from '../components/TopBar.jsx'

// Главная: вкладки курсов и уроки выбранного курса. Общий прогресс — в меню.
// id не задан — открываем курс, в котором следующий непройденный урок.
export function CoursesPage({ id }) {
  const { state } = useProgress()
  const next = findNextLesson(allLessons, state)
  const course = findCourse(id) ?? findCourse(next?.courseId) ?? courses[0]

  return (
    <main className="page">
      <TopBar />
      <h1 className="sr-only">Курсы</h1>

      <CourseTabs current={course.id} />
      <CoursePanel course={course} />

      <footer className="footer-dark">
        <p className="footer-title">Ещё</p>
        <a href="#/review">Работа над ошибками</a>
        <a href="#/data">Мои данные и резервная копия</a>
        <a href="#/account">Аккаунт и синхронизация</a>
        <p className="footer-note">Без входа прогресс хранится только на этом устройстве.</p>
      </footer>
    </main>
  )
}

// Вкладки-чипы. Переход заменяет запись в истории, чтобы «назад»
// не листал вкладки, а уводил туда, откуда пришёл.
// Если при смене курса чипы уже прилипли к верху, страница возвращается
// к началу курса: иначе новый курс открылся бы с середины. Вверху страницы — без прокрутки.
function CourseTabs({ current }) {
  const { state } = useProgress()
  const active = useRef(null)
  const anchor = useRef(null)
  const jump = useRef(false)
  const nav = useRef(null)

  // Место, где чипы прилипают: позиция якоря + их верхний отступ − отступ от верха экрана.
  function scrollToTabs() {
    const style = getComputedStyle(nav.current)
    const top = anchor.current.getBoundingClientRect().top + window.scrollY + parseFloat(style.marginTop) - parseFloat(style.top)
    if (window.scrollY > top) window.scrollTo({ top })
  }

  useEffect(() => {
    // Ряд чипов плавно доезжает до выбранного — вместе с плашкой. При открытии страницы — сразу.
    active.current?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: jump.current ? 'smooth' : 'auto' })
    if (!jump.current) return
    jump.current = false
    scrollToTabs()
  }, [current])

  // Плашка активного чипа — отдельный элемент: при смене курса она переплывает
  // к новому чипу (transition по left и width). Первый показ — без анимации.
  const [pill, setPill] = useState(null)
  useLayoutEffect(() => {
    const place = () => {
      const el = active.current
      if (!el) return
      // Дробные координаты (offsetLeft округляет до пикселя — была бы щель по краю).
      const box = nav.current.getBoundingClientRect()
      const r = el.getBoundingClientRect()
      const left = r.left - box.left - nav.current.clientLeft + nav.current.scrollLeft
      setPill((prev) => ({ left, width: r.width, animate: prev !== null }))
    }
    place()
    // Ширина чипов зависит от шрифта: после его загрузки пересчитываем.
    document.fonts?.ready.then(place)
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [current])

  return (
    <>
      <div ref={anchor} className="tabs-anchor" aria-hidden="true" />
      <nav ref={nav} className="course-tabs" aria-label="Курсы">
        {pill && (
          <span
            className={`chip-pill${pill.animate ? ' is-animated' : ''}`}
            style={{ transform: `translateX(${pill.left}px)`, width: pill.width }}
            aria-hidden="true"
          />
        )}
        {courses.map((c) => {
          const isActive = c.id === current
          const complete = countDone(c.lessons, state) === c.lessons.length
          return (
            <a
              key={c.id}
              ref={isActive ? active : null}
              href={`#/course/${c.id}`}
              className={`chip${isActive ? ' is-active' : ''}`}
              style={{ '--acc': c.color }}
              aria-current={isActive ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault()
                if (isActive) {
                  scrollToTabs()
                  return
                }
                jump.current = true
                window.location.replace(`#/course/${c.id}`)
              }}
            >
              <span className={`chip-dot${complete ? ' is-complete' : ''}`} aria-hidden="true" />
              <span className="chip-label">{c.short}</span>
            </a>
          )
        })}
      </nav>
    </>
  )
}

function CoursePanel({ course }) {
  const { state } = useProgress()
  const done = countDone(course.lessons, state)
  const next = findNextLesson(course.lessons, state)
  const exercises = course.lessons.reduce((n, l) => n + lessonExercises(l).length, 0)
  // Сквозная нумерация уроков через все разделы курса.
  const starts = course.sections.map((_, i) => course.sections.slice(0, i).reduce((n, s) => n + s.lessons.length, 0))

  return (
    <>
      <section className="course-card" style={{ '--acc': course.color }}>
        <CourseArt scene={course.scene} color={course.color} className="course-art" />
        <div className="course-card-body">
          <span className="tags">
            <span className="tag">{plural(course.lessons.length, LESSONS)}</span>
            <span className="tag">{plural(exercises, TASKS)}</span>
          </span>
          <h2 className="course-title">{course.title}</h2>
          <p className="course-tagline">{course.tagline}</p>
          <ProgressBar done={done} total={course.lessons.length} label="Прогресс курса" />
          {next && (
            <a className="btn btn-block" href={`#/lesson/${next.id}`}>
              {done === 0 ? 'Начать курс' : 'Продолжить курс'}
            </a>
          )}
        </div>
      </section>

      <section className="card stack-sm">
        <span className="tag">Зачем</span>
        <p>{course.why}</p>
      </section>

      {course.sections.map((section, si) => (
        <section key={section.title} className="stack course-section" aria-labelledby={`sec-${si}`}>
          <h3 id={`sec-${si}`} className="section-title">
            <span className="section-num">{String(si + 1).padStart(2, '0')}</span>
            {section.title}
          </h3>
          <ol className="list">
            {section.lessons.map((l, li) => {
              const number = starts[si] + li + 1
              const lessonDone = isDone(state, l.id)
              const isNext = next?.id === l.id
              const keys = lessonExercises(l).map((e) => e.key)
              const solved = countSolved(keys, state)
              return (
                <li key={l.id}>
                  <a
                    className={`card row-card lesson-row${lessonDone ? ' is-done' : ''}${isNext ? ' is-next' : ''}`}
                    href={`#/lesson/${l.id}`}
                  >
                    <span className="check" aria-hidden="true">
                      {lessonDone ? '✓' : number}
                    </span>
                    <span className="row-body row-body-tight">
                      <span className="row-title">{l.title}</span>
                      <span className="row-meta">
                        {isNext && <span className="next-mark" aria-hidden="true">Следующий</span>}
                        {keys.length > 0 && (
                          <span className={solved === keys.length ? 'is-solved' : ''}>
                            Практика {solved}/{keys.length}
                          </span>
                        )}
                      </span>
                    </span>
                    <span className="sr-only">{lessonDone ? ' (пройден)' : isNext ? ' (следующий)' : ''}</span>
                  </a>
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </>
  )
}

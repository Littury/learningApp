import { allLessons, findCourse, findLesson, lessonExercises } from '../data/program.js'
import { useProgress } from '../hooks/useProgress.jsx'
import { countSolved, isDone } from '../lib/progress.js'
import { Exercise } from '../components/Exercise.jsx'
import { LessonSteps } from '../components/LessonSteps.jsx'
import { TopBar } from '../components/TopBar.jsx'
import { Inline, Md } from '../components/Md.jsx'
import { Footnote } from '../components/Term.jsx'
import { findTerm } from '../data/glossary.js'
import { NotFound } from './NotFound.jsx'
import { accentStyle } from '../lib/accent.js'
import { plural } from '../lib/plural.js'

const GOALS = ['цель', 'цели', 'целей']

// Первая фраза аналогии — превью в свёрнутой строке.
function firstSentence(text) {
  const m = text.match(/^.+?[.!?](?=\s|$)/)
  return m ? m[0] : text
}

// Вводная урока нового формата (как в Доке и The Odin Project):
// определение темы → зачем → сноска-аналогия с границами → цели урока.
function LessonIntro({ lesson }) {
  const { short, term, goals } = lesson.theory
  const analogy = term && findTerm(term)?.analogy
  return (
    <>
      <section className="hero-card hero-card-compact is-course">
        <span className="tag tag-dark">Кратко</span>
        <p className="hero-text">
          <Inline>{short}</Inline>
        </p>
        <p className="hero-sub">{lesson.why}</p>
      </section>
      {/* Сноска и цели свёрнуты в строки: до первой задачи — один экран, а не три.
          Нативный <details> раскрывается без JS и понятен скринридеру. */}
      {(analogy || goals?.length > 0) && (
        <section className="card disclosure-list">
          {analogy && (
            <details className="disclosure">
              <summary>
                <span className="disclosure-label">Аналогия · {findTerm(term).term.toLowerCase()}</span>
                <span className="disclosure-peek">
                  <Inline>{firstSentence(analogy.text)}</Inline>
                </span>
              </summary>
              <Footnote analogy={analogy} title={null} />
            </details>
          )}
          {goals?.length > 0 && (
            <details className="disclosure">
              <summary>
                <span className="disclosure-label">После урока ты сможешь</span>
                <span className="disclosure-peek">{plural(goals.length, GOALS)}</span>
              </summary>
              <ul className="goals">
                {goals.map((g) => (
                  <li key={g}>
                    <Inline>{g}</Inline>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>
      )}
    </>
  )
}

// Урок-статья: тема целиком по разделам, потом вопросы по ней.
// Время чтения — по 180 слов в минуту (средняя скорость чтения учебного текста).
function readingMinutes(article) {
  const words = article.sections.reduce((n, s) => n + s.md.split(/\s+/).length, 0)
  return Math.max(1, Math.round(words / 180))
}

// Источник ссылки — по домену: «MDN», «web.dev»…
const SOURCES = {
  'developer.mozilla.org': 'MDN',
  'learn.javascript.ru': 'learn.javascript.ru',
  'developer.chrome.com': 'Chrome for Developers',
  'web.dev': 'web.dev',
  'doka.guide': 'Дока',
  'react.dev': 'react.dev',
  'docs.npmjs.com': 'npm Docs',
  'vite.dev': 'Vite',
  'oxc.rs': 'Oxc',
  'prettier.io': 'Prettier',
  'semver.org': 'semver.org',
  'docs.github.com': 'GitHub Docs',
  'github.com': 'GitHub',
  'stackblitz.com': 'StackBlitz',
  'code.visualstudio.com': 'VS Code',
}

function linkMeta(link) {
  const host = new URL(link.url).hostname.replace(/^www\./, '')
  const source = SOURCES[host] ?? host
  return [source !== link.title && source, link.min && `≈${link.min} мин`, link.en && 'на англ.'].filter(Boolean).join(' · ')
}

function LinkText({ link }) {
  return (
    <span className="ext-text">
      <span className="ext-title">{link.title}</span>
      {link.about && <span className="ext-about">{link.about}</span>}
      {linkMeta(link) && <span className="ext-meta">{linkMeta(link)}</span>}
    </span>
  )
}

// Ссылка внутри раздела статьи: подробнее ровно про то, о чём раздел.
function MoreLink({ link }) {
  return (
    <a className="more-link" href={link.url} target="_blank" rel="noreferrer">
      <LinkText link={link} />
      <span className="link-arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  )
}

function Article({ article }) {
  return (
    <>
      {article.sections.map((s, i) => (
        <section key={s.title} className="card theory article-section" aria-labelledby={`article-${i}`}>
          <h2 id={`article-${i}`} className="article-title">
            {s.title}
          </h2>
          <Md>{s.md}</Md>
          {s.more?.map((link) => (
            <MoreLink key={link.url} link={link} />
          ))}
        </section>
      ))}
    </>
  )
}

// Иерархия экрана: заголовок → зачем (тёмная карточка, главный тезис) →
// материалы и задание (компактно) → практика (основная работа) → отметка.
export function LessonPage({ id }) {
  const { state, toggleDone } = useProgress()
  const lesson = findLesson(id)
  if (!lesson) return <NotFound />

  const course = findCourse(lesson.courseId)
  const section = course.sections.find((s) => s.lessons.some((l) => l.id === id))
  const index = allLessons.findIndex((l) => l.id === id)
  const prev = allLessons[index - 1]
  const next = allLessons[index + 1]
  const inCourse = course.lessons.findIndex((l) => l.id === id) + 1
  const done = isDone(state, id)
  const exercises = lessonExercises(lesson)
  const keys = exercises.map((e) => e.key)
  const solved = countSolved(keys, state)
  const practiceKeys = keys.slice(keys.length - lesson.practice.length)
  const hasSteps = Boolean(lesson.steps?.length)
  const article = lesson.article
  const after = hasSteps || Boolean(article) // ссылки на материалы — в конце урока
  const further = article && lesson.learn.length > 0 && (
    <section className="stack-sm" aria-labelledby="further-title">
      <div className="section-head">
        <h2 id="further-title" className="section-title">
          Дальше по теме
        </h2>
        <p className="muted">Необязательно. Если хочешь разобраться глубже — до вопросов или после</p>
      </div>
      <ul className="card further-list">
        {lesson.learn.map((link) => (
          <li key={link.url}>
            <a href={link.url} target="_blank" rel="noreferrer">
              <LinkText link={link} />
              <span className="link-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
  const links = !article && lesson.learn.length > 0 && (
    <section className="card stack-sm">
      <span className="tag">{after ? 'Почитать подробнее' : 'Что изучить'}</span>
      <ul className="link-list">
        {lesson.learn.map((link) => (
          <li key={link.url}>
            <a href={link.url} target="_blank" rel="noreferrer">
              <span>{link.title}</span>
              <span className="link-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )

  return (
    <main className="page">
      <TopBar backHref={`#/course/${course.id}`} backLabel={course.short}>
        <span className="topbar-meta">
          Урок {inCourse} из {course.lessons.length}
        </span>
      </TopBar>

      <article className="stack" style={accentStyle(course.color)}>
        <header className="page-head">
          <p className="eyebrow">
            <span className="chip-dot" aria-hidden="true" />
            {course.title} · {section.title}
          </p>
          <h1>{lesson.title}</h1>
          <span className="tags">
            {exercises.length > 0 && (
              <span className={`tag${solved === exercises.length ? ' tag-green' : ''}`}>
                Практика {solved}/{exercises.length}
              </span>
            )}
            {done && <span className="tag tag-green">Пройден</span>}
          </span>
        </header>

        {lesson.theory ? (
          <LessonIntro lesson={lesson} />
        ) : (
          <section className="hero-card hero-card-compact is-course">
            <span className="tags">
              <span className="tag tag-dark">Зачем</span>
              {article && <span className="tag">{readingMinutes(article)} мин чтения</span>}
            </span>
            <p className="hero-text">{lesson.why}</p>
          </section>
        )}

        {!after && links}

        {article && <Article article={article} />}

        {further}

        {hasSteps && <LessonSteps lesson={lesson} />}

        {lesson.practice.length > 0 && (
          <section className="stack" aria-labelledby="practice-title">
            <div className="section-head">
              <h2 id="practice-title" className="section-title">
                {hasSteps ? 'Закрепление' : article ? 'Проверь себя' : 'Практика'}
              </h2>
              <p className="muted">
                {article
                  ? 'Ответов нет в тексте дословно: их нужно вывести из того, как всё устроено'
                  : 'Сначала ответь сам, потом смотри разбор'}
              </p>
            </div>
            {lesson.practice.map((ex, i) => (
              <Exercise key={practiceKeys[i]} exKey={practiceKeys[i]} exercise={ex} number={i + 1} />
            ))}
          </section>
        )}

        <section className="card stack-sm">
          <span className="tag">{hasSteps ? 'Задание в проекте' : 'Задание'}</span>
          <p>{lesson.task}</p>
          {lesson.inApp && (
            <p className="in-app">
              <span className="muted">В коде приложения:</span> <code>{lesson.inApp}</code>
            </p>
          )}
        </section>

        {after && links}

        <button
          type="button"
          className={`btn btn-block${done ? ' btn-done' : ''}`}
          onClick={() => toggleDone(id)}
          aria-pressed={done}
        >
          {done ? '✓ Урок пройден' : 'Отметить пройденным'}
        </button>
      </article>

      <nav className="pager" aria-label="Соседние уроки">
        {prev ? (
          <a className="card pager-link" href={`#/lesson/${prev.id}`}>
            <span className="muted">‹ Назад</span>
            <span>{prev.title}</span>
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a className="card pager-link pager-next" href={`#/lesson/${next.id}`}>
            <span className="muted">Дальше ›</span>
            <span>{next.title}</span>
          </a>
        ) : (
          <span />
        )}
      </nav>
    </main>
  )
}

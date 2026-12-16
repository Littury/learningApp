import { useEffect, useRef, useState } from 'react'
import { allLessons, findCourse } from '../data/program.js'
import { TASKS, plural } from '../lib/plural.js'
import { useAccount } from '../hooks/useAccount.jsx'
import { useProgress } from '../hooks/useProgress.jsx'
import { countDone, findMistakes, findNextLesson } from '../lib/progress.js'
import { getThemePref, setThemePref, subscribeTheme } from '../lib/theme.js'

// Бургер-меню: боковая панель на нативном <dialog>.
// showModal() даёт бесплатно фокус внутри панели, закрытие по Esc и затемнение фона.
//
// Анимация: панель вырастает из кнопки. Только transform и opacity — их считает
// видеокарта, поэтому на телефоне плавно (clip-path и тени считаются на главном
// потоке и дёргаются). Точка роста — центр бургера; крестик в меню стоит ровно
// на месте бургера, так что кнопка как будто раскрывается в панель.

const EASE_OUT = 'cubic-bezier(0.2, 0.9, 0.1, 1)'
const EASE_IN = 'cubic-bezier(0.4, 0, 0.7, 0.2)'
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

// Масштаб, при котором панель размером с кнопку, и точка роста — центр кнопки.
function fromButton(dialog, button) {
  const d = dialog.getBoundingClientRect()
  const b = button.getBoundingClientRect()
  dialog.style.transformOrigin = `${b.left + b.width / 2 - d.left}px ${b.top + b.height / 2 - d.top}px`
  return `scale(${(b.width / d.width).toFixed(3)})`
}

function backdrop(dialog, opacity, options) {
  try {
    return dialog.animate({ opacity }, { ...options, pseudoElement: '::backdrop' })
  } catch {
    return null // браузер не умеет анимировать ::backdrop — фон появится сразу
  }
}

function animateOpen(dialog, button) {
  if (reduceMotion.matches) {
    dialog.animate({ opacity: [0, 1] }, { duration: 160 })
    return
  }
  const body = dialog.firstElementChild
  dialog.animate(
    [
      { transform: fromButton(dialog, button), opacity: 0 },
      { opacity: 1, offset: 0.25 },
      { transform: 'none', opacity: 1 },
    ],
    { duration: 440, easing: EASE_OUT },
  )
  body.animate(
    { opacity: [0, 1], transform: ['translateY(-6px)', 'none'] },
    { duration: 280, delay: 120, easing: 'ease-out', fill: 'backwards' },
  )
  backdrop(dialog, [0, 1], { duration: 300, easing: 'ease-out' })
}

async function animateClose(dialog, button) {
  if (reduceMotion.matches) {
    await dialog.animate({ opacity: [1, 0] }, { duration: 140, fill: 'forwards' }).finished
    return
  }
  const body = dialog.firstElementChild
  body.animate({ opacity: [1, 0] }, { duration: 140, easing: 'ease-in', fill: 'forwards' })
  backdrop(dialog, [1, 0], { duration: 300, easing: 'ease-in', fill: 'forwards' })
  await dialog.animate(
    [
      { transform: 'none', opacity: 1 },
      { opacity: 1, offset: 0.7 },
      { transform: fromButton(dialog, button), opacity: 0 },
    ],
    { duration: 300, easing: EASE_IN, fill: 'forwards' },
  ).finished
}

export function MenuButton() {
  const ref = useRef(null)
  const button = useRef(null)
  const closing = useRef(false)

  // Мгновенно: при переходе по ссылке экран и так анимирует смену страницы.
  function closeNow() {
    const dialog = ref.current
    if (!dialog?.open) return
    dialog.getAnimations({ subtree: true }).forEach((a) => a.cancel())
    dialog.close()
  }

  // Крестик, тап по затемнению и Esc — панель схлопывается обратно в кнопку.
  async function closeAnimated() {
    const dialog = ref.current
    if (!dialog?.open || closing.current) return
    closing.current = true
    try {
      await animateClose(dialog, button.current)
    } catch {
      // анимацию отменили (например, переход по ссылке) — просто закрываем
    }
    closing.current = false
    closeNow()
    button.current?.focus()
  }

  // Переход по ссылке меняет хэш — закрываем панель.
  useEffect(() => {
    window.addEventListener('hashchange', closeNow)
    return () => window.removeEventListener('hashchange', closeNow)
  }, [])

  // showModal() ставит фокус на первую ссылку (аккаунт), и она выглядит выделенной.
  // Фокусируем саму панель: клавиатурой по-прежнему можно идти по ссылкам с Tab.
  function open() {
    const dialog = ref.current
    if (!dialog) return
    dialog.showModal()
    dialog.focus()
    animateOpen(dialog, button.current)
  }

  return (
    <>
      <button ref={button} type="button" className="burger" aria-label="Открыть меню" aria-haspopup="dialog" onClick={open}>
        <span />
        <span />
      </button>
      <dialog
        ref={ref}
        className="drawer"
        aria-label="Меню"
        tabIndex={-1}
        // Закрывают панель клик по затемнению (это сам dialog, а не его содержимое)
        // и клик по ссылке — даже на текущую страницу, когда хэш не меняется.
        onClick={(e) => {
          if (e.target === ref.current) closeAnimated()
          else if (e.target.closest('a')) closeNow()
        }}
        // Esc: вместо мгновенного закрытия — анимация.
        onCancel={(e) => {
          e.preventDefault()
          closeAnimated()
        }}
      >
        <MenuContent onClose={closeAnimated} />
      </dialog>
    </>
  )
}

function MenuContent({ onClose }) {
  const { state } = useProgress()
  const account = useAccount()
  const mistakes = findMistakes(state).length

  return (
    <nav className="drawer-body">
      <div className="drawer-head">
        <a className="account-chip" href="#/account">
          <span className="avatar" aria-hidden="true">
            {account.user?.email?.[0]?.toUpperCase() ?? '?'}
          </span>
          <span className="account-chip-text">
            <strong>{account.user ? account.user.email : 'Войти'}</strong>
            <span>{account.user ? 'Прогресс в облаке' : 'Чтобы прогресс не потерялся'}</span>
          </span>
        </a>
        <button type="button" className="drawer-close" aria-label="Закрыть меню" onClick={onClose}>
          ×
        </button>
      </div>

      <NextLesson />

      <ul className="drawer-links">
        <li>
          <a href="#/">Главная</a>
        </li>
        <li>
          <a href="#/course">Курсы</a>
        </li>
        <li>
          <a href="#/review">
            Работа над ошибками
            {mistakes > 0 && (
              <span className="count">
                {mistakes}
                <span className="sr-only"> {plural(mistakes, TASKS)} на повторение</span>
              </span>
            )}
          </a>
        </li>
        <li>
          <a href="#/glossary">Словарь</a>
        </li>
        <li>
          <a href="#/data">Мои данные</a>
        </li>
        <li>
          <a href="#/account">Аккаунт</a>
        </li>
      </ul>

      <ThemeSwitch />
    </nav>
  )
}

// Куда продолжать: следующий урок одной строкой. Обзор программы — на отдельном экране.
function NextLesson() {
  const { state } = useProgress()
  const done = countDone(allLessons, state)
  const next = findNextLesson(allLessons, state)

  if (!next) {
    return (
      <a className="menu-next" href="#/">
        <span className="menu-next-label">Программа пройдена</span>
        <span className="menu-next-title">Время оформлять кейс и идти на собеседования</span>
      </a>
    )
  }

  const course = findCourse(next.courseId)
  const verb = done === 0 ? 'Начать' : 'Продолжить'
  return (
    <a className="menu-next" href={`#/lesson/${next.id}`}>
      <span className="menu-next-label">
        {verb} · {course.short}
        <span className="sr-only">: </span>
      </span>
      <span className="menu-next-title">{next.title}</span>
      <span className="menu-next-arrow" aria-hidden="true">
        →
      </span>
    </a>
  )
}

const THEMES = [
  ['system', 'Авто'],
  ['light', 'Светлая'],
  ['dark', 'Тёмная'],
]

// Переключатель темы: сегменты, как в настройках iOS. «Авто» — как в системе.
function ThemeSwitch() {
  const [pref, setPref] = useState(getThemePref)
  useEffect(() => subscribeTheme(setPref), [])

  // Радиогруппа по правилам ARIA: Tab заходит на выбранный вариант, стрелки переключают.
  function onKeyDown(e) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const i = (THEMES.findIndex(([v]) => v === pref) + step + THEMES.length) % THEMES.length
    setThemePref(THEMES[i][0])
    e.currentTarget.parentElement.children[i].focus()
  }

  return (
    <div className="theme-switch">
      <p className="drawer-label" id="theme-label">
        Тема
      </p>
      <div className="segmented" role="radiogroup" aria-labelledby="theme-label">
        {THEMES.map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={pref === value}
            tabIndex={pref === value ? 0 : -1}
            className={pref === value ? 'is-active' : ''}
            onClick={() => setThemePref(value)}
            onKeyDown={onKeyDown}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

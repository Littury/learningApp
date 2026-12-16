import { useEffect, useRef, useState } from 'react'
import { allLessons, findCourse, findExercise } from '../data/program.js'
import { TASKS, plural } from '../lib/plural.js'
import { useAccount } from '../hooks/useAccount.jsx'
import { useProgress } from '../hooks/useProgress.jsx'
import { countDone, findMistakes, findNextLesson } from '../lib/progress.js'
import { getThemePref, setThemePref, subscribeTheme } from '../lib/theme.js'

// Бургер-меню: боковая панель на нативном <dialog>.
// showModal() даёт бесплатно фокус внутри панели, закрытие по Esc и затемнение фона.
//
// Анимация: кнопка растягивается в панель. Крестик меню стоит ровно на месте бургера,
// поэтому панель сначала обрезана до прямоугольника кнопки (clip-path) и раскрывается
// из него до полного размера, а полоски бургера поворачиваются в ×. Остальное
// содержимое проявляется, когда панель уже растёт. Закрытие — то же в обратную сторону.

const EASE_OUT = 'cubic-bezier(0.2, 0.9, 0.1, 1)'
const EASE_IN = 'cubic-bezier(0.4, 0, 0.7, 0.2)'
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

const FULL = 'inset(0px 0px 0px 0px round 28px)'

// Обрезка панели до прямоугольника кнопки, скругление — половина её высоты (круг).
function buttonClip(dialog, button) {
  const d = dialog.getBoundingClientRect()
  const b = button.getBoundingClientRect()
  const px = (v) => `${Math.round(v)}px`
  return `inset(${px(b.top - d.top)} ${px(d.right - b.right)} ${px(d.bottom - b.bottom)} ${px(b.left - d.left)} round ${px(b.height / 2)})`
}

// Бургер → крестик: полоски (в 7px друг от друга) сначала сходятся в одну линию,
// потом расходятся крестом. Если сдвигать и вращать одновременно, посередине
// получается «>».
const lines = (y, deg) => [
  { transform: `translateY(${y}px) rotate(0deg)` },
  { transform: 'translateY(0px) rotate(0deg)', offset: 0.4 },
  { transform: `translateY(0px) rotate(${deg}deg)` },
]
const LINES = [lines(-3.5, 45), lines(3.5, -45)]

function parts(dialog) {
  const lines = [...dialog.querySelectorAll('.drawer-close span')]
  const head = dialog.querySelector('.drawer-head')
  const rest = [...dialog.firstElementChild.children].filter((el) => el !== head)
  return { lines, content: [dialog.querySelector('.account-chip'), ...rest].filter(Boolean) }
}

// Блоки меню вытягиваются из кнопки вместе с растущей панелью: все масштабируются
// от одной точки — центра бургера, поэтому раскладка сохраняется и блоки не
// наезжают друг на друга. Кривая та же, что у панели; нижние блоки чуть
// запаздывают и проявляются позже, так что меню разворачивается сверху вниз.
const PULL = 'scale(0.6)'

function originAtButton(el, button) {
  const r = el.getBoundingClientRect()
  const b = button.getBoundingClientRect()
  el.style.transformOrigin = `${b.left + b.width / 2 - r.left}px ${b.top + b.height / 2 - r.top}px`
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
  const { lines, content } = parts(dialog)
  dialog.animate({ clipPath: [buttonClip(dialog, button), FULL] }, { duration: 440, easing: EASE_OUT })
  lines.forEach((line, i) =>
    line.animate(LINES[i], { duration: 360, easing: 'ease-in-out' }),
  )
  content.forEach((el, i) => {
    originAtButton(el, button)
    el.animate(
      [
        { transform: PULL, opacity: 0 },
        { opacity: 1, offset: 0.3 + i * 0.08 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 440, easing: EASE_OUT, fill: 'backwards' },
    )
  })
  backdrop(dialog, [0, 1], { duration: 300, easing: 'ease-out' })
}

async function animateClose(dialog, button) {
  if (reduceMotion.matches) {
    await dialog.animate({ opacity: [1, 0] }, { duration: 140, fill: 'forwards' }).finished
    return
  }
  const { lines, content } = parts(dialog)
  // Обратно в кнопку: нижние блоки уходят первыми.
  content.forEach((el, i) => {
    originAtButton(el, button)
    el.animate(
      [
        { transform: 'none', opacity: 1 },
        { opacity: 0, offset: 0.75 - (content.length - 1 - i) * 0.12 },
        { transform: PULL, opacity: 0 },
      ],
      { duration: 300, easing: EASE_IN, fill: 'forwards' },
    )
  })
  lines.forEach((line, i) =>
    line.animate(
      LINES[i].map((k) => ({ ...k, offset: k.offset === undefined ? undefined : 1 - k.offset })).reverse(),
      { duration: 280, easing: 'ease-in-out', fill: 'forwards' },
    ),
  )
  backdrop(dialog, [1, 0], { duration: 300, easing: 'ease-in', fill: 'forwards' })
  await dialog.animate(
    { clipPath: [FULL, buttonClip(dialog, button)] },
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
  // Фокус возвращаем на бургер только при работе с клавиатуры: после тапа
  // браузер рисовал бы на кнопке кольцо фокуса.
  async function closeAnimated(byKeyboard = false) {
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
    if (byKeyboard) button.current?.focus()
    else document.activeElement?.blur()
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
          if (e.target === ref.current) closeAnimated(false)
          else if (e.target.closest('a')) closeNow()
        }}
        // Esc: вместо мгновенного закрытия — анимация.
        onCancel={(e) => {
          e.preventDefault()
          closeAnimated(true)
        }}
      >
        {/* detail === 0 — «клик» с клавиатуры (Enter или пробел на крестике). */}
        <MenuContent onClose={(e) => closeAnimated(e.detail === 0)} />
      </dialog>
    </>
  )
}

function MenuContent({ onClose }) {
  const { state } = useProgress()
  const account = useAccount()
  // Задачи, которых больше нет в курсе (урок переписан), не считаем.
  const mistakes = findMistakes(state).filter((k) => findExercise(k)).length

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
          <span aria-hidden="true" />
          <span aria-hidden="true" />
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

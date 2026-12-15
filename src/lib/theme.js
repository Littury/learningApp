// Тема оформления: 'system' (как в iOS), 'light' или 'dark'.
// Выбор хранится в localStorage. На <html> ставится data-theme с итоговой темой,
// от него зависят CSS-переменные. Первый раз тему ставит скрипт в index.html — до отрисовки,
// чтобы страница не мигала светлым.
const KEY = 'learn-frontend:theme'
const media = window.matchMedia('(prefers-color-scheme: dark)')
const listeners = new Set()

export function getThemePref() {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'light' || v === 'dark' ? v : 'system'
  } catch {
    return 'system'
  }
}

function apply(pref) {
  const theme = pref === 'system' ? (media.matches ? 'dark' : 'light') : pref
  document.documentElement.dataset.theme = theme
  // Цвет полосы браузера и статус-бара под тему.
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b1020' : '#f2f5fb')
}

export function setThemePref(pref) {
  try {
    if (pref === 'system') localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, pref)
  } catch {
    // приватный режим: тема просто не запомнится
  }
  apply(pref)
  listeners.forEach((fn) => fn(pref))
}

export function subscribeTheme(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

// Системная тема поменялась (например, вечером) — подстраиваемся, если выбрана «Как в системе».
media.addEventListener('change', () => {
  if (getThemePref() === 'system') apply('system')
})

apply(getThemePref())

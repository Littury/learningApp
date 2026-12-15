import { useEffect, useRef } from 'react'
import { modules } from '../data/modules.js'
import { useAccount } from '../hooks/useAccount.jsx'
import { useProgress } from '../hooks/useProgress.jsx'
import { findMistakes } from '../lib/progress.js'

// Бургер-меню: боковая панель на нативном <dialog>.
// showModal() даёт бесплатно фокус внутри панели, закрытие по Esc и затемнение фона.
export function MenuButton() {
  const ref = useRef(null)

  // Переход по ссылке меняет хэш — закрываем панель.
  useEffect(() => {
    const close = () => ref.current?.close()
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  return (
    <>
      <button type="button" className="burger" aria-label="Открыть меню" onClick={() => ref.current?.showModal()}>
        <span />
        <span />
      </button>
      <dialog
        ref={ref}
        className="drawer"
        aria-label="Меню"
        // Клик по затемнению (это сам dialog, а не его содержимое) закрывает панель.
        onClick={(e) => e.target === ref.current && ref.current.close()}
      >
        <MenuContent onClose={() => ref.current?.close()} />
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

      <ul className="drawer-links">
        <li>
          <a href="#/">Главная</a>
        </li>
        <li>
          <a href="#/review">
            Работа над ошибками
            {mistakes > 0 && <span className="count">{mistakes}</span>}
          </a>
        </li>
        <li>
          <a href="#/data">Мои данные</a>
        </li>
        <li>
          <a href="#/account">Аккаунт</a>
        </li>
      </ul>

      <p className="drawer-label">Модули</p>
      <ul className="drawer-links drawer-links-small">
        {modules.map((m) => (
          <li key={m.id}>
            <a href={`#/module/${m.id}`}>
              <span className="muted">{m.num}</span> {m.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

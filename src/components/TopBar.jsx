import { MenuButton } from './Menu.jsx'

// Шапка: слева логотип или «назад», справа необязательная подпись и бургер-меню.
export function TopBar({ backHref, backLabel, children }) {
  return (
    <header className="topbar">
      {backHref ? (
        <a className="back" href={backHref}>
          <span className="back-arrow" aria-hidden="true">
            ‹
          </span>
          {backLabel}
        </a>
      ) : (
        <a className="logo" href="#/" aria-label="До junior, на главную">
          до junior
        </a>
      )}
      <span className="topbar-right">
        {children}
        <MenuButton />
      </span>
    </header>
  )
}

// Шапка: слева логотип или «назад», справа необязательное действие.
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
      {children}
    </header>
  )
}

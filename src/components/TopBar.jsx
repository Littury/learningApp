export function TopBar({ backHref, backLabel, children }) {
  return (
    <header className="topbar">
      {backHref ? (
        <a className="back" href={backHref}>
          <span aria-hidden="true">‹</span> {backLabel}
        </a>
      ) : (
        <span />
      )}
      {children}
    </header>
  )
}

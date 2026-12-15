import { TopBar } from '../components/TopBar.jsx'

export function NotFound() {
  return (
    <main className="page">
      <TopBar backHref="#/" backLabel="Главная" />
      <section className="card stack-sm">
        <h1>Такой страницы нет</h1>
        <p className="muted">Возможно, урок переименовали или ссылка устарела.</p>
        <a className="btn btn-small" href="#/">
          На главную
        </a>
      </section>
    </main>
  )
}

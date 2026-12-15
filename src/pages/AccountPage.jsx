import { useState } from 'react'
import { useAccount } from '../hooks/useAccount.jsx'
import { authErrorText } from '../lib/firebase.js'
import { TopBar } from '../components/TopBar.jsx'

// Вход по почте и паролю. Почему не «войти через Google»: в PWA с экрана «Домой»
// iOS открывает окно входа в Safari, у которого своё хранилище, и вход не долетает
// до приложения. Почта и пароль работают прямо внутри.
export function AccountPage() {
  const account = useAccount()

  return (
    <main className="page">
      <TopBar backHref="#/" backLabel="Главная" />
      <header className="page-head">
        <h1>Аккаунт</h1>
        <p className="muted">С аккаунтом прогресс хранится в облаке и не пропадёт, даже если Safari очистит данные.</p>
      </header>

      {account.status === 'off' && (
        <section className="card stack-sm">
          <span className="tag">Пока недоступно</span>
          <p>Вход ещё не подключён: не настроен проект Firebase. Прогресс хранится на этом устройстве.</p>
          <a className="btn btn-dark btn-small" href="#/data">
            Сделать резервную копию
          </a>
        </section>
      )}

      {account.status === 'loading' && <p className="muted">Проверяем вход…</p>}
      {account.status === 'signed-out' && <SignInForm />}
      {account.status === 'signed-in' && <SignedIn />}
    </main>
  )
}

function SignInForm() {
  const { signIn, signUp, resetPassword } = useAccount()
  const [mode, setMode] = useState('in') // in | up
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState(null) // { kind: 'error' | 'info', text }

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setMessage(null)
    try {
      await (mode === 'in' ? signIn : signUp)(email.trim(), password)
    } catch (err) {
      setMessage({ kind: 'error', text: authErrorText(err) })
    }
    setBusy(false)
  }

  async function reset() {
    if (!email.trim()) {
      setMessage({ kind: 'error', text: 'Сначала впиши почту, на неё придёт ссылка.' })
      return
    }
    try {
      await resetPassword(email.trim())
      setMessage({ kind: 'info', text: 'Письмо со ссылкой для нового пароля отправлено.' })
    } catch (err) {
      setMessage({ kind: 'error', text: authErrorText(err) })
    }
  }

  return (
    <form className="card stack-sm form" onSubmit={submit}>
      <div className="segmented" role="tablist" aria-label="Режим">
        <button type="button" role="tab" aria-selected={mode === 'in'} onClick={() => setMode('in')}>
          Вход
        </button>
        <button type="button" role="tab" aria-selected={mode === 'up'} onClick={() => setMode('up')}>
          Регистрация
        </button>
      </div>

      <label className="field">
        <span>Почта</span>
        <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="field">
        <span>Пароль</span>
        <input
          type="password"
          autoComplete={mode === 'in' ? 'current-password' : 'new-password'}
          minLength={6}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>

      {message && (
        <p className={message.kind === 'error' ? 'form-error' : 'form-info'} role="status">
          {message.text}
        </p>
      )}

      <button type="submit" className="btn btn-block" disabled={busy}>
        {busy ? 'Секунду…' : mode === 'in' ? 'Войти' : 'Создать аккаунт'}
      </button>
      {mode === 'in' && (
        <button type="button" className="link-button" onClick={reset}>
          Забыли пароль?
        </button>
      )}
      {mode === 'up' && (
        <p className="muted small">Прогресс с этого устройства сразу перенесётся в аккаунт.</p>
      )}
    </form>
  )
}

function SignedIn() {
  const { user, sync, signOut } = useAccount()
  const syncText = {
    idle: 'Подготовка…',
    saving: 'Сохраняем…',
    saved: `Сохранено в облаке${sync.at ? ` в ${sync.at.toLocaleTimeString('ru', { hour: '2-digit', minute: '2-digit' })}` : ''}`,
    error: 'Не удалось сохранить. Повторим при следующем изменении.',
  }[sync.state]

  return (
    <>
      <section className="card account-card">
        <span className="avatar avatar-l" aria-hidden="true">
          {user.email?.[0]?.toUpperCase()}
        </span>
        <div className="stack-sm">
          <strong>{user.email}</strong>
          <span className={`tag${sync.state === 'error' ? ' tag-pink' : sync.state === 'saved' ? ' tag-green' : ''}`}>
            {syncText}
          </span>
        </div>
      </section>
      <p className="muted">
        Прогресс сохраняется и на устройстве, и в облаке. Войди с этой почтой на другом устройстве, и прогресс
        объединится.
      </p>
      <button type="button" className="btn btn-ghost btn-block" onClick={signOut}>
        Выйти
      </button>
    </>
  )
}

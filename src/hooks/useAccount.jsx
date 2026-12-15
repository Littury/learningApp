import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { isCloudConfigured, loadFirebase } from '../lib/firebase.js'
import { mergeStates } from '../lib/sync.js'
import { useProgress } from './useProgress.jsx'

// Аккаунт и синхронизация прогресса с облаком (Firebase Auth + Firestore).
// Источник правды по-прежнему localStorage: без сети и без входа всё работает.
// Облако — копия, которая догоняет локальное состояние.
const AccountContext = createContext(null)

export function AccountProvider({ children }) {
  const { state, replaceAll } = useProgress()
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState(isCloudConfigured ? 'loading' : 'off') // off | loading | signed-out | signed-in
  const [sync, setSync] = useState({ state: 'idle', at: null }) // idle | saving | saved | error
  const fb = useRef(null)
  const ready = useRef(false) // true после первого слияния: раньше в облако не пишем
  // Свежие значения для подписки, созданной один раз. Обновляем в эффекте, не во время рендера.
  const latest = useRef({ state, replaceAll })
  useEffect(() => {
    latest.current = { state, replaceAll }
  })

  // Подписка на вход и выход. При входе сливаем облако с устройством.
  useEffect(() => {
    if (!isCloudConfigured) return
    let unsubscribe = () => {}
    let cancelled = false
    loadFirebase().then((f) => {
      if (cancelled) return
      fb.current = f
      unsubscribe = f.authApi.onAuthStateChanged(f.auth, async (u) => {
        ready.current = false
        setUser(u)
        setStatus(u ? 'signed-in' : 'signed-out')
        if (!u) return
        try {
          const snap = await f.storeApi.getDoc(f.storeApi.doc(f.db, 'users', u.uid))
          latest.current.replaceAll(mergeStates(latest.current.state, snap.exists() ? snap.data() : null))
          // ready ставим до рендера с новым состоянием: эффект ниже сразу отправит итог слияния.
          ready.current = true
        } catch {
          setSync({ state: 'error', at: null })
        }
      })
    })
    return () => {
      cancelled = true
      unsubscribe()
    }
  }, [])

  // Каждое изменение прогресса отправляем в облако с небольшой задержкой,
  // чтобы серия быстрых нажатий превратилась в одну запись.
  useEffect(() => {
    if (!user || !ready.current || !fb.current) return
    const { storeApi, db } = fb.current
    const timer = setTimeout(() => {
      setSync((s) => ({ ...s, state: 'saving' }))
      storeApi
        .setDoc(storeApi.doc(db, 'users', user.uid), { ...state, updatedAt: storeApi.serverTimestamp() })
        .then(() => setSync({ state: 'saved', at: new Date() }))
        .catch(() => setSync((s) => ({ ...s, state: 'error' })))
    }, 800)
    return () => clearTimeout(timer)
  }, [state, user])

  async function call(fn) {
    const f = fb.current ?? (await loadFirebase())
    return fn(f)
  }

  const value = {
    configured: isCloudConfigured,
    status,
    user,
    sync,
    signIn: (email, password) => call((f) => f.authApi.signInWithEmailAndPassword(f.auth, email, password)),
    signUp: (email, password) => call((f) => f.authApi.createUserWithEmailAndPassword(f.auth, email, password)),
    resetPassword: (email) => call((f) => f.authApi.sendPasswordResetEmail(f.auth, email)),
    signOut: () => call((f) => f.authApi.signOut(f.auth)),
  }
  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>
}

export function useAccount() {
  const ctx = useContext(AccountContext)
  if (!ctx) throw new Error('useAccount нужно вызывать внутри AccountProvider')
  return ctx
}

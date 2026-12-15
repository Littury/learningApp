import { firebaseConfig } from '../firebase-config.js'

// Firebase грузим лениво, отдельным куском: без входа он не нужен,
// а приложение должно открываться быстро.
export const isCloudConfigured = Boolean(firebaseConfig)

let loading = null

export function loadFirebase() {
  if (!isCloudConfigured) return Promise.reject(new Error('Firebase не настроен'))
  loading ??= Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/firestore')]).then(
    ([app, auth, store]) => {
      const instance = app.initializeApp(firebaseConfig)
      return { auth: auth.getAuth(instance), db: store.getFirestore(instance), authApi: auth, storeApi: store }
    },
  )
  return loading
}

// Коды ошибок Firebase → понятный текст.
const MESSAGES = {
  'auth/invalid-email': 'Похоже, в почте опечатка.',
  'auth/missing-password': 'Введи пароль.',
  'auth/weak-password': 'Пароль слишком простой: нужно хотя бы 6 символов.',
  'auth/email-already-in-use': 'Аккаунт с этой почтой уже есть. Попробуй войти.',
  'auth/invalid-credential': 'Почта или пароль не подходят.',
  'auth/user-not-found': 'Аккаунта с такой почтой нет.',
  'auth/wrong-password': 'Неверный пароль.',
  'auth/too-many-requests': 'Слишком много попыток. Подожди немного.',
  'auth/network-request-failed': 'Нет сети. Проверь подключение.',
}

export function authErrorText(error) {
  return MESSAGES[error?.code] ?? 'Что-то пошло не так. Попробуй ещё раз.'
}

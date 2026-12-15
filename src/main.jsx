import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ProgressProvider } from './hooks/useProgress.jsx'
import { AccountProvider } from './hooks/useAccount.jsx'
import App from './App.jsx'
import './index.css'
import './lib/theme.js'

// Аккаунт внутри прогресса: ему нужно читать и заменять прогресс при синхронизации.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProgressProvider>
      <AccountProvider>
        <App />
      </AccountProvider>
    </ProgressProvider>
  </StrictMode>,
)

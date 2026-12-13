import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ProgressProvider } from './hooks/useProgress.jsx'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProgressProvider>
      <App />
    </ProgressProvider>
  </StrictMode>,
)

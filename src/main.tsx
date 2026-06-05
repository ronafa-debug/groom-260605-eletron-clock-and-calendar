import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

function initTheme() {
  try {
    const raw = localStorage.getItem('cozy-desk-clock-settings')
    if (raw) {
      const parsed = JSON.parse(raw) as { state?: { darkMode?: boolean } }
      const darkMode = parsed.state?.darkMode ?? true
      document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
      return
    }
  } catch {
    // ignore parse errors
  }
  document.documentElement.setAttribute('data-theme', 'dark')
}

initTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

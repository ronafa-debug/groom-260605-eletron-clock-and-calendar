import HomePage from './pages/HomePage'
import { useTheme } from './hooks/useTheme'

function App() {
  useTheme()
  return <HomePage />
}

export default App

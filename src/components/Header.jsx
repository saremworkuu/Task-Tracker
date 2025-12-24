import { useTasks } from '../store/taskContext.jsx'

export default function Header() {
  const { theme, setTheme } = useTasks()
  const isDark = theme === 'dark'
  const toggle = () => setTheme(isDark ? 'light' : 'dark')

  return (
    <header className="header">
      <h1 className="title">Task Tracker</h1>
      <button className="btn" onClick={toggle} aria-label="Toggle dark mode">
        {isDark ? 'Light Mode' : 'Dark Mode'}
      </button>
    </header>
  )
}

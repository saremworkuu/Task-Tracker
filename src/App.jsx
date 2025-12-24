import { Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Stats from './pages/Stats.jsx'
import Header from './components/Header.jsx'
import { TaskProvider } from './store/taskContext.jsx'

export default function App() {
  return (
    <TaskProvider>
      <div className="app-container">
        <Header />
        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'link active' : 'link'}>Home</NavLink>
          <NavLink to="/stats" className={({ isActive }) => isActive ? 'link active' : 'link'}>Stats</NavLink>
        </nav>
        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/stats" element={<Stats />} />
          </Routes>
        </main>
      </div>
    </TaskProvider>
  )
}

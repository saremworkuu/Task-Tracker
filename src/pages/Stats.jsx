import { useMemo } from 'react'
import { useTasks } from '../store/taskContext.jsx'

export default function Stats() {
  const { tasks } = useTasks()
  const { total, completed, remaining } = useMemo(() => {
    const total = tasks.length
    const completed = tasks.filter(t => t.completed).length
    return { total, completed, remaining: total - completed }
  }, [tasks])

  return (
    <section className="stats">
      <div className="cards">
        <div className="card"><span className="label">Total</span><span className="value">{total}</span></div>
        <div className="card"><span className="label">Completed</span><span className="value">{completed}</span></div>
        <div className="card"><span className="label">Remaining</span><span className="value">{remaining}</span></div>
      </div>
    </section>
  )
}

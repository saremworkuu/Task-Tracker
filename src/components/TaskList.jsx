import { useTasks } from '../store/taskContext.jsx'
import TaskItem from './TaskItem.jsx'

export default function TaskList() {
  const { tasks } = useTasks()
  if (!tasks.length) {
    return <p className="empty">No tasks yet. Add one above!</p>
  }
  return (
    <ul className="task-list">
      {tasks.map(t => (
        <TaskItem key={t.id} task={t} />
      ))}
    </ul>
  )
}

import { useTasks } from '../store/taskContext.jsx'

export default function TaskItem({ task }) {
  const { toggleTask, deleteTask } = useTasks()
  return (
    <li className={"task-item" + (task.completed ? " completed" : "")}>
      <label className="task-row">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          aria-label={`Mark ${task.text} as ${task.completed ? 'incomplete' : 'completed'}`}
        />
        <span className="text">{task.text}</span>
      </label>
      <button className="btn danger" onClick={() => deleteTask(task.id)} aria-label={`Delete ${task.text}`}>
        Delete
      </button>
    </li>
  )
}

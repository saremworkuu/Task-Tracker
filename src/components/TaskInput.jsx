import { useRef, useState } from 'react'
import { useTasks } from '../store/taskContext.jsx'

export default function TaskInput() {
  const { addTask } = useTasks()
  const [text, setText] = useState('')
  const inputRef = useRef()

  const submit = (e) => {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    addTask(trimmed)
    setText('')
    inputRef.current?.focus()
  }

  return (
    <form className="task-input" onSubmit={submit}>
      <input
        ref={inputRef}
        className="input"
        type="text"
        placeholder="Add a new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Task text"
      />
      <button className="btn" type="submit" disabled={!text.trim()}>Add Task</button>
    </form>
  )
}

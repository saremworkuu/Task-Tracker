import React, { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react'

const TaskContext = createContext(null)

const initialState = []

function tasksReducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return action.payload
    case 'ADD': {
      const text = action.payload?.text?.trim()
      if (!text) return state
      const newTask = { id: crypto.randomUUID(), text, completed: false }
      return [newTask, ...state]
    }
    case 'TOGGLE':
      return state.map(t => t.id === action.payload ? { ...t, completed: !t.completed } : t)
    case 'DELETE':
      return state.filter(t => t.id !== action.payload)
    default:
      return state
  }
}

const TASKS_KEY = 'task-tracker.tasks.v1'
const THEME_KEY = 'task-tracker.theme.v1'

export function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, initialState)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem(THEME_KEY)
    return saved || 'light'
  })

  // Load tasks on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(TASKS_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          dispatch({ type: 'INIT', payload: parsed })
        }
      }
    } catch {}
  }, [])

  // Persist tasks
  useEffect(() => {
    try {
      localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
    } catch {}
  }, [tasks])

  // Theme handling and persistence
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem(THEME_KEY, theme) } catch {}
  }, [theme])

  const value = useMemo(() => ({
    tasks,
    addTask: (text) => dispatch({ type: 'ADD', payload: { text } }),
    toggleTask: (id) => dispatch({ type: 'TOGGLE', payload: id }),
    deleteTask: (id) => dispatch({ type: 'DELETE', payload: id }),
    theme,
    setTheme,
  }), [tasks, theme])

  return (
    <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
  )
}

export function useTasks() {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTasks must be used within TaskProvider')
  return ctx
}

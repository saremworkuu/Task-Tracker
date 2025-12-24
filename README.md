# Task Tracker

A simple Task Tracker built with React, Vite, and React Router. It supports dark mode, localStorage persistence, global state via Context, and a Stats page.

## Features
- Add, toggle complete, and delete tasks
- Dark/Light mode with persistence
- Global state with React Context
- Stats page (total, completed, remaining)
- Responsive design

## Scripts

```bash
npm install
npm run dev
# build for production
npm run build
npm run preview
```

## Structure

```
src/
  components/
    Header.jsx
    TaskInput.jsx
    TaskItem.jsx
    TaskList.jsx
  pages/
    Home.jsx
    Stats.jsx
  store/
    taskContext.jsx
  styles/
    global.css
  App.jsx
  main.jsx
```
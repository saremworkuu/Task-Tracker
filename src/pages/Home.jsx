import TaskInput from '../components/TaskInput.jsx'
import TaskList from '../components/TaskList.jsx'

export default function Home() {
  return (
    <section className="home">
      <TaskInput />
      <TaskList />
    </section>
  )
}

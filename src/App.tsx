import './App.css'

import CounterScore from './Component/CounterScore'
import CounterInc from './Component/CounterInc'
import CounterDec from './Component/CounterDec'
import TodoForm from './Component/TodoForm'
import TodoList from './Component/TodoList'
import CourseForm from './Component/CourseForm'
import CourseList from './Component/CourseList'

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>ระบบงาน</h1>

      {/* ---------- Counter Section ---------- */}
      <section>
        <h2>Counter</h2>
        <CounterScore />
        <CounterInc />
        <CounterDec />
      </section>

      <hr />

      {/* ---------- Todo Section ---------- */}
      <section>
        <h2>Todo List</h2>
        <TodoForm />
        <TodoList />
      </section>

      <hr />

      {/* ---------- Course Section ---------- */}
      <section>
        <h2>ระบบถอนรายวิชา</h2>
        <CourseForm />
        <CourseList />
      </section>
    </div>
  )
}

export default App
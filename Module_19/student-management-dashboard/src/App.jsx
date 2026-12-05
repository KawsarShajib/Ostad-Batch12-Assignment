import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { fetchStudents } from './features/students/studentSlice'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'
import StudentSearch from './components/StudentSearch'
import './App.css'

function App() {
  const dispatch = useDispatch()
  const [editingStudent, setEditingStudent] = useState(null)

  useEffect(() => {
    dispatch(fetchStudents())
  }, [dispatch])

  const handleEdit = (student) => {
    setEditingStudent(student)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancelEdit = () => {
    setEditingStudent(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎓 Student Management Dashboard</h1>
      </header>

      <main className="app-main">
        <div className="left-column">
          <StudentForm
            editingStudent={editingStudent}
            onCancelEdit={handleCancelEdit}
          />
        </div>

        <div className="right-column">
          <StudentSearch />
          <StudentList onEdit={handleEdit} />
        </div>
      </main>

      <footer className="app-footer">
        <p>
          Kawsar@2026     [ Built with React + Redux Toolkit ]
        </p>
      </footer>
    </div>
  )
}

export default App
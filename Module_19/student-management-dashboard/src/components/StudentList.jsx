import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import {
  selectFilteredStudents,
  selectStudentStatus,
  selectStudentError,
  selectCurrentPage,
  selectStudentsPerPage,
  deleteStudent,
  setCurrentPage,
  fetchStudents,
} from '../features/students/studentSlice'

function StudentList({ onEdit }) {
  const dispatch = useDispatch()
  const students = useSelector(selectFilteredStudents)
  const status = useSelector(selectStudentStatus)
  const error = useSelector(selectStudentError)
  const currentPage = useSelector(selectCurrentPage)
  const studentsPerPage = useSelector(selectStudentsPerPage)

  const [confirmDeleteId, setConfirmDeleteId] = useState(null)

  const totalPages = Math.ceil(students.length / studentsPerPage) || 1
  const startIndex = (currentPage - 1) * studentsPerPage
  const currentStudents = students.slice(startIndex, startIndex + studentsPerPage)

  const handleDeleteClick = (id) => {
    setConfirmDeleteId(id)
  }

  const confirmDelete = () => {
    if (confirmDeleteId) {
      dispatch(deleteStudent(confirmDeleteId))
      setConfirmDeleteId(null)
    }
  }

  const cancelDelete = () => {
    setConfirmDeleteId(null)
  }

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      dispatch(setCurrentPage(page))
    }
  }

  if (status === 'loading') {
    return (
      <div className="card list-card">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading students...</p>
        </div>
      </div>
    )
  }

  if (status === 'failed') {
    return (
      <div className="card list-card">
        <div className="error-state">
          <p className="error-message">⚠️ {error}</p>
          <button
            className="btn btn-primary"
            onClick={() => dispatch(fetchStudents())}
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="card list-card">
      <div className="list-header">
        <h2>Student List</h2>
        <span className="student-count">
          {students.length} student{students.length !== 1 ? 's' : ''} found
        </span>
      </div>

      {students.length === 0 ? (
        <div className="empty-state">
          <p>No students found. Add a new student or adjust your filters.</p>
        </div>
      ) : (
        <>
          <div className="table-wrapper">
            <table className="student-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentStudents.map((student) => (
                  <tr key={student.id}>
                    <td className="id-cell" title={student.id}>
                      {student.id.slice(0, 8)}…
                    </td>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>
                      <span className="dept-badge">{student.department}</span>
                    </td>
                    <td className="center">{student.semester}</td>
                    <td className="actions-cell">
                      <button
                        className="btn btn-sm btn-edit"
                        onClick={() => onEdit(student)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-delete"
                        onClick={() => handleDeleteClick(student.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="btn btn-sm"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                ← Prev
              </button>

              <div className="page-numbers">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      className={`btn btn-sm page-btn ${
                        page === currentPage ? 'active' : ''
                      }`}
                      onClick={() => goToPage(page)}
                    >
                      {page}
                    </button>
                  )
                )}
              </div>

              <button
                className="btn btn-sm"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}

      {confirmDeleteId && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete this student? This action cannot be undone.</p>
            <div className="modal-actions">
              <button className="btn btn-delete" onClick={confirmDelete}>
                Yes, Delete
              </button>
              <button className="btn btn-secondary" onClick={cancelDelete}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StudentList
import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { addStudent, updateStudent } from '../features/students/studentSlice'

const DEPARTMENTS = [
  'Computer Science',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Business Administration',
]

const emptyForm = {
  name: '',
  email: '',
  department: 'Computer Science',
  semester: 1,
}

function StudentForm({ editingStudent, onCancelEdit }) {
  const dispatch = useDispatch()
  const [formData, setFormData] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [showConfirm, setShowConfirm] = useState(false)      // for Add & Update
  const [successMessage, setSuccessMessage] = useState('')    // success toast

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        email: editingStudent.email,
        department: editingStudent.department,
        semester: editingStudent.semester,
      })
    } else {
      setFormData(emptyForm)
    }
  }, [editingStudent])

  // Auto-hide success message after 3 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        setSuccessMessage('')
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [successMessage])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'semester' ? Number(value) : value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }
    if (!formData.department) newErrors.department = 'Department is required'
    if (!formData.semester || formData.semester < 1 || formData.semester > 8) {
      newErrors.semester = 'Semester must be between 1 and 8'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    // Show confirmation for both Add and Update
    setShowConfirm(true)
  }

  const confirmAction = () => {
    if (editingStudent) {
      // Update student
      dispatch(
        updateStudent({
          id: editingStudent.id,
          ...formData,
        })
      )
      setSuccessMessage(`Student "${formData.name}" updated successfully!`)
      onCancelEdit()
    } else {
      // Add new student
      dispatch(addStudent(formData))
      setSuccessMessage(`Student "${formData.name}" added successfully!`)
    }

    setFormData(emptyForm)
    setShowConfirm(false)
  }

  const cancelAction = () => {
    setShowConfirm(false)
  }

  return (
    <div className="card form-card">
      <h2>{editingStudent ? 'Edit Student' : 'Add New Student'}</h2>

      {/* Success Message */}
      {successMessage && (
        <div className="success-toast">
          ✅ {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="student-form">
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. John Doe"
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="e.g. john@university.edu"
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="department">Department</label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="semester">Semester</label>
            <input
              type="number"
              id="semester"
              name="semester"
              min="1"
              max="8"
              value={formData.semester}
              onChange={handleChange}
            />
            {errors.semester && (
              <span className="error-text">{errors.semester}</span>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingStudent ? 'Update Student' : 'Add Student'}
          </button>
          {editingStudent && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Confirmation Modal (for both Add & Update) */}
      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>
              {editingStudent ? 'Confirm Update' : 'Confirm Add Student'}
            </h3>
            <p>
              Are you sure you want to{' '}
              {editingStudent ? 'update' : 'add'}{' '}
              <strong>{formData.name}</strong>?
            </p>
            <div className="modal-actions">
              <button className="btn btn-primary" onClick={confirmAction}>
                {editingStudent ? 'Yes, Update' : 'Yes, Add Student'}
              </button>
              <button className="btn btn-secondary" onClick={cancelAction}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StudentForm
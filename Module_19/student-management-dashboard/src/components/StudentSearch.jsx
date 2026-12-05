import { useDispatch, useSelector } from 'react-redux'
import {
  setSearchTerm,
  setFilterDepartment,
  selectSearchTerm,
  selectFilterDepartment,
} from '../features/students/studentSlice'

const DEPARTMENTS = [
  'All',
  'Computer Science',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Business Administration',
]

function StudentSearch() {
  const dispatch = useDispatch()
  const searchTerm = useSelector(selectSearchTerm)
  const filterDepartment = useSelector(selectFilterDepartment)

  return (
    <div className="card search-card">
      <div className="search-controls">
        <div className="search-input-wrapper">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            className="search-input"
          />
          {searchTerm && (
            <button
              className="clear-btn"
              onClick={() => dispatch(setSearchTerm(''))}
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <div className="filter-wrapper">
          <label htmlFor="dept-filter">Department:</label>
          <select
            id="dept-filter"
            value={filterDepartment}
            onChange={(e) => dispatch(setFilterDepartment(e.target.value))}
          >
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export default StudentSearch
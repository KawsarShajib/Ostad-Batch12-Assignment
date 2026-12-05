import { createSlice, createAsyncThunk, nanoid } from '@reduxjs/toolkit'
// import { fetchMockStudentsFromAPI } from './studentMockAPI'
import { fetchRealStudentsFromAPI } from './studentRealAPI'

// Async thunk to fetch students from API
export const fetchStudents = createAsyncThunk(
  'students/fetchStudents',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fetchRealStudentsFromAPI()
      // const data = await fetchMockStudentsFromAPI()
      return data
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch students')
    }
  }
)

const initialState = {
  list: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  searchTerm: '',
  filterDepartment: 'All',
  currentPage: 1,
  studentsPerPage: 5,
}

const studentSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {
    addStudent: {
      reducer(state, action) {
        state.list.push(action.payload)
      },
      prepare(studentData) {
        return {
          payload: {
            id: nanoid(),
            ...studentData,
          },
        }
      },
    },

    updateStudent(state, action) {
      const { id, name, email, department, semester } = action.payload
      const existingStudent = state.list.find((student) => student.id === id)
      if (existingStudent) {
        existingStudent.name = name
        existingStudent.email = email
        existingStudent.department = department
        existingStudent.semester = semester
      }
    },

    deleteStudent(state, action) {
      const id = action.payload
      state.list = state.list.filter((student) => student.id !== id)
    },

    setSearchTerm(state, action) {
      state.searchTerm = action.payload
      state.currentPage = 1
    },

    setFilterDepartment(state, action) {
      state.filterDepartment = action.payload
      state.currentPage = 1
    },

    setCurrentPage(state, action) {
      state.currentPage = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.status = 'succeeded'
        const existingIds = new Set(state.list.map((s) => s.id))
        const newStudents = action.payload.filter((s) => !existingIds.has(s.id))
        state.list = [...state.list, ...newStudents]
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Something went wrong'
      })
  },
})

export const {
  addStudent,
  updateStudent,
  deleteStudent,
  setSearchTerm,
  setFilterDepartment,
  setCurrentPage,
} = studentSlice.actions

// Selectors
export const selectAllStudents = (state) => state.students.list
export const selectStudentStatus = (state) => state.students.status
export const selectStudentError = (state) => state.students.error
export const selectSearchTerm = (state) => state.students.searchTerm
export const selectFilterDepartment = (state) => state.students.filterDepartment
export const selectCurrentPage = (state) => state.students.currentPage
export const selectStudentsPerPage = (state) => state.students.studentsPerPage

export const selectFilteredStudents = (state) => {
  const { list, searchTerm, filterDepartment } = state.students
  return list.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesDepartment =
      filterDepartment === 'All' || student.department === filterDepartment
    return matchesSearch && matchesDepartment
  })
}

export default studentSlice.reducer
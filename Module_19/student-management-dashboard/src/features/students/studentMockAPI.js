// Mock API service for students

const MOCK_STUDENTS = [
  {
    id: 'STU-0001',
    name: 'Kawsar Ahmed',
    email: 'kawsar@university.edu',
    department: 'Computer Science',
    semester: 3,
  },
  {
    id: 'STU-0002',
    name: 'Sidratul Muntaha',
    email: 'muntaha@university.edu',
    department: 'Electrical Engineering',
    semester: 5,
  },
  {
    id: 'STU-0003',
    name: 'Dilruba Akter',
    email: 'dilruba@university.edu',
    department: 'Mechanical Engineering',
    semester: 2,
  },
  {
    id: 'STU-0004',
    name: 'Safwan Ahmed',
    email: 'safwan@university.edu',
    department: 'Computer Science',
    semester: 4,
  },
  {
    id: 'STU-0005',
    name: 'Rinjat Yasmin',
    email: 'rinjat@university.edu',
    department: 'Business Administration',
    semester: 1,
  },
  {
    id: 'STU-0006',
    name: 'Koushik Ahmed',
    email: 'koushik@university.edu',
    department: 'Electrical Engineering',
    semester: 6,
  },
  {
    id: 'STU-0007',
    name: 'Abdul Halim',
    email: 'halim@university.edu',
    department: 'Computer Science',
    semester: 3,
  },
  {
    id: 'STU-0008',
    name: 'Yasir Hasnain',
    email: 'yasir@university.edu',
    department: 'Civil Engineering',
    semester: 4,
  },
]

/**
 * Simulates an API call that fetches student data.
 */
export const fetchMockStudentsFromAPI = async () => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1200))

  // Return a copy of the mock data
  return MOCK_STUDENTS.map((student) => ({ ...student }))
}
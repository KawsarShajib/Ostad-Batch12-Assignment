/**
 * Real public API integration using JSONPlaceholder
 * https://jsonplaceholder.typicode.com/users
 */

const DEPARTMENTS = [
  'Computer Science',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Civil Engineering',
  'Business Administration',
]

/**
 * Fetches users from a real public API and maps them to our Student structure
 */
export const fetchRealStudentsFromAPI = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users')

  if (!response.ok) {
    throw new Error(`Failed to fetch students. Status: ${response.status}`)
  }

  const users = await response.json()

  // Map the API data to our student format
  return users.map((user, index) => ({
    id: String(user.id),                    // keep as string for consistency
    name: user.name,
    email: user.email,
    department: DEPARTMENTS[index % DEPARTMENTS.length], // rotate departments
    semester: (index % 8) + 1,              // semester 1–8
  }))
}
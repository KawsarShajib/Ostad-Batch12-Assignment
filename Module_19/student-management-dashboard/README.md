# Student Management Dashboard

A modern Student Management Dashboard built with **React**, **Vite**, and **Redux Toolkit**.  
It demonstrates global state management, full CRUD operations, search, filtering, pagination, and real API integration.

---

##  Project Description

This application allows users to:

- View a list of students fetched from a real public API/ Mock API
- Add new students
- Edit existing student information
- Delete students (with confirmation)
- Search students by name or email
- Filter students by department
- Paginate through the student list

All student data is managed globally using **Redux Toolkit**, avoiding prop drilling.

---

## Features

- Redux Toolkit store setup with `configureStore`
- Student slice using `createSlice`
- Async data fetching with `createAsyncThunk`
- Loading, success, and error states
- Full CRUD (Create, Read, Update, Delete)
- Search by name/email
- Department filter
- Pagination
- Delete confirmation modal
- Form validation
- Responsive design
- Real public API integration (JSONPlaceholder)

---

## Technologies Used

- **React 19**
- **Vite**
- **Redux Toolkit**
- **React-Redux**
- **JavaScript (ES6+)**
- **CSS3**
- **JSONPlaceholder** (public API)

---

## Installation Instructions

1. Clone or download the project
2. Open the project folder in your terminal:

```bash
    cd student-management-dashboard
```
3. Install dependencies:
```Bash
    npm install
```
4. Start the development server:
```Bash
    npm run dev
```
5. Open the URL shown in the terminal (usually http://localhost:5173)

---

## Project Structure

```text
    src/
    ├── app/
    │   └── store.js
    ├── features/
    │   └── students/
    │       ├── studentSlice.js
    │       └── studentAPI.js
    ├── components/
    │   ├── StudentList.jsx
    │   ├── StudentForm.jsx
    │   └── StudentSearch.jsx
    ├── App.jsx
    └── main.jsx
```

## Screenshots

#### 01. Dashboard (Real_API_fetching)

![alt text](<screenshots/01. Dashboard (Real_API_fetching).png>)

02. Updating (Real_API_fetching)

![alt text](<screenshots/02. Updating (Real_API_fetching).png>)

03. Filtering (Real_API_fetching)

![alt text](<screenshots/03. Filtering (Real_API_fetching).png>)

04. Searching (Real_API_fetching)

![alt text](<screenshots/04. Searching (Real_API_fetching).png>)

05. Deleting (Real_API_fetching)

![alt text](<screenshots/05. Deleting (Real_API_fetching).png>)

06. Pagination (Real_API_fetching)

![alt text](<screenshots/06. Pagination (Real_API_fetching).png>)

07. Dashboard (Mock_API)

![alt text](<screenshots/07. Dashboard (Mock_API).png>)

08. Adding (Mock_API)

![alt text](<screenshots/08. Adding (Mock_API).png>)

09. Updating (Mock_API)

![alt text](<screenshots/09. Updating (Mock_API).png>)

10. Searching (Mock_API)

![alt text](<screenshots/10. Searching (Mock_API).png>)

11. Filtering (Mock_API)

![alt text](<screenshots/11. Filtering (Mock_API).png>)
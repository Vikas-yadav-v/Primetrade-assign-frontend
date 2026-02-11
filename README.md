# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

# Task Manager Frontend (React + Redux)

This is the **Frontend** of the Task Manager application built using:

- React (Create React App)  
- Redux Toolkit  
- React Router DOM  
- Tailwind CSS  
- Axios  
- JWT Authentication  
- Protected Routes  
- Task CRUD + Filters + Status UI


##  Features

### Authentication
- Register user
- Login user
- Store JWT token in localStorage
- Fetch logged-in user profile (`/auth/me`)
- Logout functionality
- Protected routes (Dashboard, Tasks)

### Task Management
- Create task
- View tasks list
- Edit task title
- Delete task
- Toggle status (Pending ↔ Done)
- Status shown as colored tag
  - Done → Green
  - Pending → Red

### Filters
- Search tasks by title
- Filter by status (pending / done)
- Clear filters

### Clean UI Architecture
- Components split properly:
  - `TaskFilter.jsx`
  - `TaskList.jsx`
  - `Navbar.jsx`

## Project Folder Structure

src/
    components/
        Navbar.jsx
        task/
            TaskFilter.jsx
            TaskList.jsx
        ErrorBoundart.js
        ProtectedRoutes.js
    constants/
        routes.js
    pages/
        Login.jsx
        Register.jsx
        Dashboard.jsx
        Tasks.jsx
    services/
        auth
            authAPI.js
        task
            taskAPI.js
        axios.js
    store/
        task/
            taskSlice.js
        store.js
        authSlice.js
App.js
index.js
# Task Manager App

A simple MERN stack Task Manager application that allows users to register, log in, and manage their personal tasks.

## Features

* User registration
* User login with JWT authentication
* Password encryption using bcrypt
* Add new tasks
* Edit tasks
* Delete tasks
* Mark tasks as pending or completed
* View tasks belonging to the logged-in user
* Filter tasks by All, Pending, and Completed
* Basic form validation
* Responsive user interface

## Technologies Used

### Frontend

* React
* Axios
* React Router
* Vite

### Backend

* Node.js
* Express.js
* JWT
* bcryptjs
* dotenv
* CORS

### Database

* MongoDB
* Mongoose

## Project Structure

```text
task-manager/
│
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Task.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── src/
│   └── pages/
│       ├── Dashboard.jsx
│       ├── Login.jsx
│       └── Register.jsx
│
├── package.json
├── .gitignore
└── README.md
```

## Setup and Installation

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
cd task-manager
```

### 2. Install Frontend Dependencies

From the main project folder:

```bash
npm install
```

### 3. Install Backend Dependencies

Open a terminal and go to the backend folder:

```bash
cd backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `backend` folder:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Do not upload the `.env` file to GitHub.

### 5. Start the Backend

Inside the `backend` folder:

```bash
node server.js
```

The backend runs on:

```text
http://localhost:5001
```

### 6. Start the Frontend

Open another terminal in the main `task-manager` folder:

```bash
npm run dev
```

Open the local URL shown by Vite in your browser.

## Application Flow

1. Register a new account.
2. Log in using your email and password.
3. Add tasks from the dashboard.
4. Edit or delete tasks.
5. Mark tasks as completed or pending.
6. Use the filters to view All, Pending, or Completed tasks.
7. Log out when finished.

## Authentication

The application uses:

* JWT for user authentication
* bcryptjs for password encryption
* Protected task routes so users can access only their own tasks

## Notes

* MongoDB must be running and accessible through the configured connection string.
* The `.env` file is excluded from GitHub using `.gitignore`.
* The application is designed as a small MERN stack assessment project.

# Student Mini Project Management Portal

A modern full-stack task management application built using React, Vite, Tailwind CSS, Node.js, Express, and MongoDB.

The application enables users to create, update, delete, search, filter, and manage tasks through a responsive dashboard with REST API integration.

## Screenshots

### Dashboard

![Dashboard](./screenshots/dashboard.png)

### create task

![create-task](./screenshots/create-task.png)

### color-theme

![color-theme](./screenshots/color-theme.png)

## ✨ Features

- Dashboard statistics
- Create, edit, and delete tasks
- Search tasks by title and description
- Filter tasks by status
- Sort tasks by creation date
- Responsive user interface
- REST API integration using Axios
- Dark mode with local storage persistence
- Loading indicators and empty state screens
- Toast notifications
- Delete confirmation modal
- Client-side and server-side validation
- Centralized error handling
- MongoDB with automatic in-memory fallback

## 🛠 Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- In-Memory Fallback

### Tools
- Postman
- Git
- GitHub

## 🏗️ Application Architecture

## 🏗️ Application Architecture

```text
+------------------+
| React Frontend   |
+------------------+
         │
         ▼
+------------------+
| Axios REST API   |
+------------------+
         │
         ▼
+------------------+
| Express Backend  |
+------------------+
         │
         ▼
+------------------+
| MongoDB Database |
+------------------+
```

## 📁 Project Structure

```text
student-mini-project-management-portal
├── backend
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── app.js
│   │   └── server.js
│   └── package.json
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── hooks
│   │   ├── pages
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   └── package.json
└── README.md
```

## 🚀 Installation

### Prerequisites

- Node.js (v18 or above)
- MongoDB (Local or MongoDB Atlas)

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

Backend runs on:

```text
http://localhost:5000
```

## ⚙️ Environment Variables

Create a `.env` file inside the `backend` directory.

```env
PORT=5000
MONGO_URI=<your_mongodb_connection_string>
```

Example (Local MongoDB):

```env
MONGO_URI=mongodb://127.0.0.1:27017/student_project_portal
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/stats` | Get dashboard statistics |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

Supports searching by title/description, filtering by task status, and sorting by creation date.



## Future Enhancements

- User Authentication
- Task Categories
- Due Dates
- Priority Levels
- Drag and Drop Task Management
- Email Notifications

## License

This project is developed for educational and demonstration purposes.

## 👨‍💻 Author

**Mohamed Shareef**

- GitHub: https://github.com/mohdshareeff
- LinkedIn: https://www.linkedin.com/in/mohamed-shareef-380459276/
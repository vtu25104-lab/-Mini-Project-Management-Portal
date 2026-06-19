# Project Task Manager Web Application

A simple task management web application built with vanilla HTML, CSS, JavaScript, Node.js, Express, and MongoDB.

## Features

- View all tasks
- Create a new task
- Mark a task as completed
- Delete a task
- Filter tasks by status
- Loading indicator while fetching tasks
- Empty state when no tasks exist
- Responsive mobile-friendly UI
- Dark mode toggle

## Project Structure

```txt
project-root/
frontend/
├─ index.html
├─ src/
│  ├─ app.js
│  ├─ styles.css
│  ├─ components/
│  │  └─ TaskCard.js
│  ├─ pages/
│  │  ├─ dashboard.js
│  │  └─ addTask.js
│  └─ services/
│     └─ taskService.js
backend/
├─ server.js
├─ package.json
├─ .env.example
├─ routes/
│  └─ taskRoutes.js
├─ controllers/
│  └─ taskController.js
├─ models/
│  └─ Task.js
└─ config/
   └─ db.js
```

## Database Design

Task collection/table:

| Field | Type |
|---|---|
| id | Integer/ObjectId |
| title | String |
| description | Text/String |
| status | String |
| created_at | Timestamp |

Allowed statuses:

- Pending
- In Progress
- Completed

## Backend API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks?status=Pending` | Filter tasks by status |
| POST | `/tasks` | Create a new task |
| PATCH | `/tasks/:id/complete` | Mark task as completed |
| DELETE | `/tasks/:id` | Delete task |

## How to Run

### 1. Start MongoDB

Install MongoDB locally or use MongoDB Atlas.

For local MongoDB, the default URL is:

```txt
mongodb://127.0.0.1:27017/project_task_manager
```

### 2. Run backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend runs on:

```txt
http://localhost:5000
```

### 3. Run frontend

Open `frontend/index.html` using VS Code Live Server.

Recommended:

1. Install VS Code extension: Live Server
2. Right-click `frontend/index.html`
3. Click **Open with Live Server**

## Validation Rules

- Task title is required
- Description must be at least 20 characters
- Create page allows only Pending or In Progress status
- Completed status is applied through the Complete Task action

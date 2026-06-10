# TaskFlow — Full Stack Task Management App

A production-ready task management application built with **React** (frontend) and **Node.js / Express** (backend), using **MongoDB** as the database.

---

## 📁 Project Structure

```
taskflow/
├── backend/          # Express REST API
│   ├── src/
│   │   ├── config/       # MongoDB connection
│   │   ├── controllers/  # Route logic (auth, tasks)
│   │   ├── middleware/   # JWT auth guard
│   │   ├── models/       # Mongoose schemas (User, Task)
│   │   └── routes/       # API routes
│   ├── .env.example
│   └── package.json
│
└── frontend/         # React SPA
    ├── src/
    │   ├── components/   # Navbar, TaskBoard, TaskCard, TaskModal, StatsRow
    │   ├── context/      # AuthContext (JWT auth state)
    │   ├── hooks/        # useTasks (React Query CRUD hooks)
    │   ├── pages/        # LoginPage, RegisterPage, DashboardPage
    │   └── utils/        # Axios instance with interceptors
    ├── public/
    ├── .env.example
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

---

### 1. Backend Setup

```bash
cd backend
cp .env.example .env        # Edit with your MongoDB URI & JWT secret
npm install
npm run dev                  # Runs on http://localhost:5000
```

**Environment variables** (`backend/.env`):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskflow
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:3000
```

---

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env        # Set REACT_APP_API_URL if needed
npm install
npm start                    # Runs on http://localhost:3000
```

**Environment variables** (`frontend/.env`):
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## ☁️ Deploy to Render

### Backend

1. Create a **Web Service** on [Render](https://render.com), connect this repo.
2. Set **Root Directory** to `backend`.
3. Add these **Environment** variables:

| Variable       | Example / Notes                                      |
|----------------|------------------------------------------------------|
| `MONGODB_URI`  | Your MongoDB Atlas connection string                 |
| `JWT_SECRET`   | A long random secret string (e.g. `openssl rand -hex 32`) |
| `CLIENT_URL`   | Your frontend URL, e.g. `https://your-app.onrender.com` |
| `JWT_EXPIRES_IN` | `7d` (optional)                                  |
| `NODE_ENV`     | `production` (optional)                              |

4. Deploy. Health check: `GET /api/health`

Or use the included `render.yaml` blueprint at the repo root.

### Frontend

Set `REACT_APP_API_URL` to your deployed backend URL, e.g.:
```
REACT_APP_API_URL=https://taskflow-vdgz.onrender.com/api
```

---

## 🔑 API Endpoints

### Auth
| Method | Endpoint             | Description        |
|--------|----------------------|--------------------|
| POST   | /api/auth/register   | Register new user  |
| POST   | /api/auth/login      | Login & get token  |
| GET    | /api/auth/me         | Get current user   |

### Tasks (all require `Authorization: Bearer <token>`)
| Method | Endpoint                | Description         |
|--------|-------------------------|---------------------|
| GET    | /api/tasks              | List tasks (filter) |
| POST   | /api/tasks              | Create task         |
| GET    | /api/tasks/:id          | Get single task     |
| PUT    | /api/tasks/:id          | Update task         |
| DELETE | /api/tasks/:id          | Delete task         |
| PATCH  | /api/tasks/:id/status   | Update status only  |

**Query params for GET /api/tasks:** `status`, `priority`, `category`, `search`, `sort`

---

## ✨ Features

- **JWT Authentication** — register, login, protected routes
- **Kanban Board** — To Do / In Progress / Done columns
- **Full CRUD** — create, read, update, delete tasks
- **Filters** — search, priority, category
- **Stats Dashboard** — live counters
- **Responsive** — mobile + desktop
- **React Query** — smart caching & refetching
- **Toast notifications** — success/error feedback

---

## 🛠 Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, React Router 6, React Query |
| Styling   | CSS Modules                       |
| HTTP      | Axios                             |
| Backend   | Node.js, Express 4                |
| Database  | MongoDB, Mongoose                 |
| Auth      | JWT, bcryptjs                     |
| Validation| express-validator                 |

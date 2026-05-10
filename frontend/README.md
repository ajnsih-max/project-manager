# 🚀 ProjectHub - MERN Stack Project Management App

A full-stack project management application built with MERN stack.

## 🌐 Live Demo
- **Frontend:** project-manager-9utrzhfxb-ajnsih-maxs-projects.vercel.app
- **Backend API:**  https://project-manager-backend-dhv7.onrender.com

## 🛠️ Tech Stack
- **Frontend:** React.js, Vite, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Auth:** JWT (JSON Web Tokens)
- **Deployment:** Vercel (Frontend) + Render (Backend)

## ✨ Features
- ✅ JWT Authentication (Login/Register)
- ✅ Role Based Access Control (Admin/Member)
- ✅ Project Management (CRUD)
- ✅ Task Management (CRUD)
- ✅ Kanban Board (Todo/In-Progress/Done)
- ✅ Priority Levels (Low/Medium/High)
- ✅ Professional Dark UI
- ✅ Responsive Design
- ✅ Toast Notifications
- ✅ Loading States

## 📁 Project Structure
project-manager/
├── backend/          # Node.js + Express API
│   ├── config/       # Database config
│   ├── controllers/  # Route controllers
│   ├── middleware/   # Auth middleware
│   ├── models/       # MongoDB models
│   └── routes/       # API routes
└── frontend/         # React.js app
└── src/
├── api/      # Axios config
├── components/
├── context/  # Auth context
└── pages/    # App pages
## 🔧 Local Setup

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

## 🔑 Environment Variables
```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
```

## 📡 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |
| GET | /api/projects | Get all projects |
| POST | /api/projects | Create project |
| PUT | /api/projects/:id | Update project |
| DELETE | /api/projects/:id | Delete project |
| GET | /api/projects/:id/tasks | Get tasks |
| POST | /api/projects/:id/tasks | Create task |
| PUT | /api/projects/:id/tasks/:id | Update task |
| DELETE | /api/projects/:id/tasks/:id | Delete task |

## 👨‍💻 Developer
**Ajnish** — MERN Stack Developer
































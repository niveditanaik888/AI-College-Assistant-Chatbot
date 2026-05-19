# 🎓 AI Smart Campus Assistant

> An industry-level AI-powered college assistant platform built with MERN stack + OpenAI

[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green)](https://nodejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan)](https://tailwindcss.com/)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--3.5-orange)](https://openai.com/)

---

## 🚀 Features

| Feature | Description |
|---------|-------------|
| 🤖 AI Chatbot | GPT-powered intelligent campus assistant with voice input |
| 📅 Timetable | Weekly schedule with day/week view |
| 📝 Exam Reminders | Countdown timers and preparation tips |
| 📚 Notes Finder | Upload, search, and get AI summaries |
| 👩‍🏫 Faculty Info | Complete directory with contact details |
| 🗺️ Campus Navigation | Interactive map with route finder |
| 📊 Attendance Tracker | AI-powered attendance prediction |
| 🧠 Study Planner | Personalized AI study schedules |
| 🔐 Authentication | JWT-based secure login/register |
| 📱 Responsive | Mobile-first dark futuristic UI |

---

## 🛠️ Tech Stack

**Frontend:** React.js, Vite, Tailwind CSS, Framer Motion, Recharts, React Router DOM  
**Backend:** Node.js, Express.js, JWT, Multer, CORS  
**Database:** MongoDB (with in-memory fallback)  
**AI:** OpenAI GPT-3.5 (with smart dummy fallback)  
**Voice:** Web Speech API  

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- MongoDB (optional - app works without it)

### 1. Clone / Open the project
```bash
cd ai-smart-campus-assistant
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create `.env` file (already included):
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-smart-campus
JWT_SECRET=ai_smart_campus_super_secret_key_2024
JWT_EXPIRE=7d
OPENAI_API_KEY=your_openai_api_key_here   # Optional
NODE_ENV=development
```

Start backend:
```bash
npm run dev
```

### 3. Setup Frontend
```bash
cd ../frontend
npm install
npm run dev
```

### 4. Open in Browser
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api/health

### 5. Demo Login
```
Email: demo@campus.edu
Password: demo123
```

---

## 📁 Project Structure

```
ai-smart-campus-assistant/
├── frontend/
│   ├── src/
│   │   ├── components/     # Sidebar, Topbar, ProtectedRoute
│   │   ├── pages/          # All 14 pages
│   │   ├── layouts/        # MainLayout
│   │   ├── context/        # AuthContext
│   │   ├── services/       # Axios API service
│   │   ├── data/           # Dummy data
│   │   └── index.css       # Global styles
│   ├── vite.config.js
│   └── package.json
│
├── backend/
│   ├── routes/             # API routes
│   ├── controllers/        # Business logic
│   ├── middleware/         # Auth, error handling
│   ├── models/             # MongoDB models
│   ├── data/               # Dummy data
│   ├── config/             # DB config
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |
| POST | /api/chatbot/message | Send AI message |
| GET | /api/timetable | Get weekly timetable |
| GET | /api/timetable/today | Get today's schedule |
| GET | /api/exams | Get all exams |
| GET | /api/notes | Get notes (with filters) |
| POST | /api/notes/upload | Upload note file |
| GET | /api/faculty | Get faculty list |
| GET | /api/attendance | Get attendance data |
| POST | /api/planner/generate | Generate study plan |
| GET | /api/navigation/buildings | Get campus buildings |

---

## 🤖 OpenAI Integration

To enable real AI responses:
1. Get API key from https://platform.openai.com
2. Add to `backend/.env`: `OPENAI_API_KEY=sk-...`
3. Restart backend

Without API key, the app uses intelligent keyword-based responses.

---

## 🎨 UI Features

- **Dark futuristic theme** with deep navy backgrounds
- **Glassmorphism cards** with backdrop blur
- **Neon gradient accents** (blue, purple, green, pink)
- **Smooth animations** via Framer Motion
- **Responsive sidebar** with mobile overlay
- **Animated chat bubbles** with typing indicator
- **Interactive charts** via Recharts
- **Toast notifications** via React Toastify

---

## 📦 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the dist/ folder
```

### Backend (Railway/Render)
```bash
cd backend
# Set environment variables in dashboard
npm start
```

---

## 🏆 Use Cases

- ✅ Final Year BE/BTech Project
- ✅ Placement Portfolio
- ✅ GitHub Showcase
- ✅ Hackathon Submission
- ✅ Resume Building

---

## 📄 License

MIT License - Free to use for educational purposes.

---

*Built with ❤️ for students, by students.*

import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import MainLayout from './layouts/MainLayout'

// Pages
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import ChatbotPage from './pages/ChatbotPage'
import TimetablePage from './pages/TimetablePage'
import NotesPage from './pages/NotesPage'
import FacultyPage from './pages/FacultyPage'
import AttendancePage from './pages/AttendancePage'
import NavigationPage from './pages/NavigationPage'
import StudyPlannerPage from './pages/StudyPlannerPage'
import ProfilePage from './pages/ProfilePage'
import ExamsPage from './pages/ExamsPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/about" element={<AboutPage />} />

          {/* Protected Routes with Layout */}
          <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/chatbot" element={<ChatbotPage />} />
            <Route path="/timetable" element={<TimetablePage />} />
            <Route path="/notes" element={<NotesPage />} />
            <Route path="/faculty" element={<FacultyPage />} />
            <Route path="/attendance" element={<AttendancePage />} />
            <Route path="/navigation" element={<NavigationPage />} />
            <Route path="/planner" element={<StudyPlannerPage />} />
            <Route path="/exams" element={<ExamsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="dark"
        />
      </Router>
    </AuthProvider>
  )
}

export default App

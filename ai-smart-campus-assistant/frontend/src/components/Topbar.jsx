import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { RiMenuLine, RiBellLine, RiSearchLine, RiRobotLine } from 'react-icons/ri'
import { useAuth } from '../context/AuthContext'

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/chatbot': 'AI Chatbot',
  '/timetable': 'Timetable',
  '/exams': 'Exam Reminders',
  '/notes': 'Notes Finder',
  '/faculty': 'Faculty Information',
  '/attendance': 'Attendance Tracker',
  '/navigation': 'Campus Navigation',
  '/planner': 'Study Planner',
  '/profile': 'My Profile',
  '/about': 'About'
}

const Topbar = ({ onMenuClick }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { user } = useAuth()
  const title = pageTitles[location.pathname] || 'AI Smart Campus'

  return (
    <header className="h-16 glass-dark border-b border-white/10 flex items-center justify-between px-4 md:px-6 flex-shrink-0">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-slate-400 hover:text-white transition-colors"
        >
          <RiMenuLine size={22} />
        </button>
        <div>
          <h2 className="text-white font-semibold text-lg">{title}</h2>
          <p className="text-slate-500 text-xs hidden sm:block">
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Quick Chat Button */}
        <button
          onClick={() => navigate('/chatbot')}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 text-sm hover:bg-indigo-500/30 transition-all"
        >
          <RiRobotLine size={16} />
          <span>Ask AI</span>
        </button>

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-xl glass flex items-center justify-center text-slate-400 hover:text-white transition-colors">
          <RiBellLine size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm cursor-pointer"
          onClick={() => navigate('/profile')}>
          {user?.name?.charAt(0) || 'S'}
        </div>
      </div>
    </header>
  )
}

export default Topbar

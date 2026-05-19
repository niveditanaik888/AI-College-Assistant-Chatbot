import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  RiDashboardLine, RiRobotLine, RiCalendarLine, RiBookOpenLine,
  RiUserLine, RiMapPinLine, RiBarChartLine, RiBrainLine,
  RiFileListLine, RiInformationLine, RiLogoutBoxLine, RiCloseLine
} from 'react-icons/ri'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { path: '/dashboard', icon: RiDashboardLine, label: 'Dashboard' },
  { path: '/chatbot', icon: RiRobotLine, label: 'AI Chatbot' },
  { path: '/timetable', icon: RiCalendarLine, label: 'Timetable' },
  { path: '/exams', icon: RiFileListLine, label: 'Exam Reminders' },
  { path: '/notes', icon: RiBookOpenLine, label: 'Notes Finder' },
  { path: '/faculty', icon: RiUserLine, label: 'Faculty Info' },
  { path: '/attendance', icon: RiBarChartLine, label: 'Attendance' },
  { path: '/navigation', icon: RiMapPinLine, label: 'Campus Map' },
  { path: '/planner', icon: RiBrainLine, label: 'Study Planner' },
  { path: '/profile', icon: RiUserLine, label: 'Profile' },
  { path: '/about', icon: RiInformationLine, label: 'About' },
]

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className={`
      fixed top-0 left-0 h-full w-64 z-30 sidebar
      transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      {/* Logo */}
      <div className="flex items-center justify-between p-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
            AI
          </div>
          <div>
            <h1 className="text-white font-bold text-sm leading-tight">Smart Campus</h1>
            <p className="text-xs text-slate-400">AI Assistant</p>
          </div>
        </div>
        <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white">
          <RiCloseLine size={20} />
        </button>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-semibold">
            {user?.name?.charAt(0) || 'S'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{user?.name || 'Student'}</p>
            <p className="text-slate-400 text-xs truncate">{user?.rollNumber || 'CS2024001'}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 overflow-y-auto">
        <p className="text-xs text-slate-500 uppercase tracking-wider px-3 mb-2">Main Menu</p>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={onClose}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 text-sm font-medium
              transition-all duration-200 group
              ${isActive
                ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-400 border border-indigo-500/30'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
              }
            `}
          >
            <item.icon size={18} className="flex-shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl w-full text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all duration-200"
        >
          <RiLogoutBoxLine size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar

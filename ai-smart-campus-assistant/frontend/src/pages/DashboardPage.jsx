import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import {
  RiCalendarLine, RiBookOpenLine, RiBarChartLine, RiBrainLine,
  RiRobotLine, RiMapPinLine, RiUserLine, RiFileListLine,
  RiArrowRightLine, RiAlertLine, RiCheckLine, RiTimeLine
} from 'react-icons/ri'
import { useAuth } from '../context/AuthContext'
import { attendanceData, examsData, timetableData } from '../data/dummyData'

const attendanceChartData = [
  { week: 'W1', attendance: 85 }, { week: 'W2', attendance: 78 },
  { week: 'W3', attendance: 82 }, { week: 'W4', attendance: 75 },
  { week: 'W5', attendance: 80 }, { week: 'W6', attendance: 78 },
]

const pieData = [
  { name: 'Safe', value: 4, color: '#00ff88' },
  { name: 'Warning', value: 2, color: '#ffa500' },
  { name: 'Danger', value: 1, color: '#ff006e' },
]

const quickLinks = [
  { path: '/chatbot', icon: RiRobotLine, label: 'AI Chat', color: 'from-blue-500 to-cyan-500' },
  { path: '/timetable', icon: RiCalendarLine, label: 'Timetable', color: 'from-purple-500 to-pink-500' },
  { path: '/notes', icon: RiBookOpenLine, label: 'Notes', color: 'from-green-500 to-emerald-500' },
  { path: '/attendance', icon: RiBarChartLine, label: 'Attendance', color: 'from-orange-500 to-red-500' },
  { path: '/exams', icon: RiFileListLine, label: 'Exams', color: 'from-indigo-500 to-blue-500' },
  { path: '/planner', icon: RiBrainLine, label: 'Planner', color: 'from-pink-500 to-rose-500' },
  { path: '/faculty', icon: RiUserLine, label: 'Faculty', color: 'from-teal-500 to-cyan-500' },
  { path: '/navigation', icon: RiMapPinLine, label: 'Campus Map', color: 'from-yellow-500 to-orange-500' },
]

const DashboardPage = () => {
  const { user } = useAuth()
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const today = days[new Date().getDay()]
  const todayClasses = timetableData[today] || []
  const upcomingExams = examsData.slice(0, 3)

  const getGreeting = () => {
    const h = new Date().getHours()
    if (h < 12) return 'Good Morning'
    if (h < 17) return 'Good Afternoon'
    return 'Good Evening'
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-6 border border-white/10 bg-gradient-to-r from-indigo-500/10 to-purple-500/10"
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">
              {getGreeting()}, {user?.name?.split(' ')[0] || 'Student'}! 👋
            </h2>
            <p className="text-slate-400 mt-1">
              {today === 'Sunday' || today === 'Saturday'
                ? "It's the weekend! Great time to study ahead 📚"
                : `You have ${todayClasses.length} classes today. Stay focused! 💪`}
            </p>
          </div>
          <Link to="/chatbot" className="btn-primary flex items-center gap-2">
            <RiRobotLine size={18} /> Ask AI Assistant
          </Link>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Overall Attendance', value: `${attendanceData.overall}%`, icon: RiBarChartLine, color: 'text-green-400', bg: 'from-green-500/20 to-emerald-500/20', border: 'border-green-500/20' },
          { label: "Today's Classes", value: todayClasses.length, icon: RiCalendarLine, color: 'text-blue-400', bg: 'from-blue-500/20 to-cyan-500/20', border: 'border-blue-500/20' },
          { label: 'Upcoming Exams', value: examsData.length, icon: RiFileListLine, color: 'text-purple-400', bg: 'from-purple-500/20 to-pink-500/20', border: 'border-purple-500/20' },
          { label: 'Study Notes', value: '24', icon: RiBookOpenLine, color: 'text-orange-400', bg: 'from-orange-500/20 to-red-500/20', border: 'border-orange-500/20' },
        ].map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`glass rounded-2xl p-5 border ${card.border} bg-gradient-to-br ${card.bg} card-hover`}
          >
            <div className="flex items-center justify-between mb-3">
              <card.icon size={22} className={card.color} />
              <span className={`text-3xl font-black ${card.color}`}>{card.value}</span>
            </div>
            <p className="text-slate-400 text-sm">{card.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="text-white font-semibold mb-4">Quick Access</h3>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          {quickLinks.map((link, i) => (
            <Link key={i} to={link.path}
              className="flex flex-col items-center gap-2 p-3 glass rounded-xl border border-white/10 hover:border-white/20 transition-all card-hover">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center`}>
                <link.icon size={20} className="text-white" />
              </div>
              <span className="text-slate-400 text-xs text-center">{link.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Chart */}
        <div className="lg:col-span-2 glass rounded-2xl p-6 border border-white/10">
          <h3 className="text-white font-semibold mb-4">Attendance Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={attendanceChartData}>
              <defs>
                <linearGradient id="attendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="week" stroke="#64748b" tick={{ fontSize: 12 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 12 }} domain={[60, 100]} />
              <Tooltip contentStyle={{ background: '#1e1e2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.75rem', color: '#e2e8f0' }} />
              <Area type="monotone" dataKey="attendance" stroke="#6366f1" fill="url(#attendGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Attendance Pie */}
        <div className="glass rounded-2xl p-6 border border-white/10">
          <h3 className="text-white font-semibold mb-4">Subject Status</h3>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={40} outerRadius={65} dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1e1e2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.75rem', color: '#e2e8f0' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {pieData.map((d, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ background: d.color }}></div>
                  <span className="text-slate-400">{d.name}</span>
                </div>
                <span className="text-white font-medium">{d.value} subjects</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Classes */}
        <div className="glass rounded-2xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Today's Schedule ({today})</h3>
            <Link to="/timetable" className="text-indigo-400 text-sm flex items-center gap-1 hover:text-indigo-300">
              View All <RiArrowRightLine size={14} />
            </Link>
          </div>
          {todayClasses.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <RiCalendarLine size={32} className="mx-auto mb-2 opacity-50" />
              <p>No classes today! Enjoy your day 🎉</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todayClasses.slice(0, 4).map((cls, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className={`w-2 h-10 rounded-full ${cls.type === 'Lab' ? 'bg-green-500' : cls.type === 'Seminar' ? 'bg-yellow-500' : 'bg-indigo-500'}`}></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{cls.subject}</p>
                    <p className="text-slate-400 text-xs">{cls.time} • {cls.room}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-lg ${cls.type === 'Lab' ? 'bg-green-500/20 text-green-400' : 'bg-indigo-500/20 text-indigo-400'}`}>
                    {cls.type}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Exams */}
        <div className="glass rounded-2xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">Upcoming Exams</h3>
            <Link to="/exams" className="text-indigo-400 text-sm flex items-center gap-1 hover:text-indigo-300">
              View All <RiArrowRightLine size={14} />
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingExams.map((exam, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center text-xs font-bold flex-shrink-0 ${exam.type === 'Internal' ? 'bg-purple-500/20 text-purple-400' : 'bg-red-500/20 text-red-400'}`}>
                  <span className="text-lg font-black">{exam.daysLeft}</span>
                  <span>days</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{exam.subject}</p>
                  <p className="text-slate-400 text-xs">{exam.date} • {exam.time}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-lg ${exam.type === 'Internal' ? 'bg-purple-500/20 text-purple-400' : 'bg-red-500/20 text-red-400'}`}>
                  {exam.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Attendance Alerts */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <RiAlertLine className="text-yellow-400" /> Attendance Alerts
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {attendanceData.subjects.filter(s => s.status !== 'Safe').map((sub, i) => (
            <div key={i} className={`p-3 rounded-xl border ${sub.status === 'Danger' ? 'bg-red-500/10 border-red-500/30' : 'bg-yellow-500/10 border-yellow-500/30'}`}>
              <div className="flex items-center gap-2 mb-1">
                <RiAlertLine size={16} className={sub.status === 'Danger' ? 'text-red-400' : 'text-yellow-400'} />
                <span className="text-white text-sm font-medium truncate">{sub.subject}</span>
              </div>
              <p className={`text-2xl font-black ${sub.status === 'Danger' ? 'text-red-400' : 'text-yellow-400'}`}>{sub.percentage}%</p>
              <p className="text-slate-400 text-xs mt-1">
                {sub.status === 'Danger' ? '⚠️ Critical - Attend immediately' : '⚠️ Below 75% threshold'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DashboardPage

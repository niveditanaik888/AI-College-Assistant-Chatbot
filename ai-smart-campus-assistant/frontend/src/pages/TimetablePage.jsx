import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { RiCalendarLine, RiTimeLine, RiMapPinLine, RiUserLine } from 'react-icons/ri'
import { timetableData } from '../data/dummyData'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const typeColors = {
  Lecture: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
  Lab: 'bg-green-500/20 text-green-400 border-green-500/30',
  Seminar: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  Project: 'bg-purple-500/20 text-purple-400 border-purple-500/30'
}

const TimetablePage = () => {
  const currentDay = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][new Date().getDay()]
  const [activeDay, setActiveDay] = useState(days.includes(currentDay) ? currentDay : 'Monday')
  const [view, setView] = useState('day') // 'day' | 'week'

  const schedule = timetableData[activeDay] || []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Class Timetable</h2>
          <p className="text-slate-400 text-sm">Semester 6 • Computer Engineering</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setView('day')} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${view === 'day' ? 'bg-indigo-500 text-white' : 'glass text-slate-400 border border-white/10 hover:text-white'}`}>Day View</button>
          <button onClick={() => setView('week')} className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${view === 'week' ? 'bg-indigo-500 text-white' : 'glass text-slate-400 border border-white/10 hover:text-white'}`}>Week View</button>
        </div>
      </div>

      {/* Day Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {days.map(day => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeDay === day
                ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                : 'glass text-slate-400 border border-white/10 hover:text-white'
            } ${day === currentDay ? 'ring-2 ring-indigo-500/50' : ''}`}
          >
            {day.slice(0, 3)}
            {day === currentDay && <span className="ml-1 text-xs opacity-70">Today</span>}
          </button>
        ))}
      </div>

      {view === 'day' ? (
        /* Day View */
        <div className="space-y-3">
          {schedule.length === 0 ? (
            <div className="glass rounded-2xl p-12 border border-white/10 text-center">
              <RiCalendarLine size={48} className="text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400">No classes scheduled for {activeDay}</p>
            </div>
          ) : (
            schedule.map((cls, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-2xl p-5 border border-white/10 card-hover"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`w-1.5 h-full min-h-[60px] rounded-full flex-shrink-0 ${
                      cls.type === 'Lab' ? 'bg-green-500' : cls.type === 'Seminar' ? 'bg-yellow-500' : 'bg-indigo-500'
                    }`}></div>
                    <div>
                      <h3 className="text-white font-semibold text-lg">{cls.subject}</h3>
                      <div className="flex flex-wrap gap-3 mt-2 text-sm text-slate-400">
                        <span className="flex items-center gap-1"><RiTimeLine size={14} />{cls.time}</span>
                        <span className="flex items-center gap-1"><RiMapPinLine size={14} />{cls.room}</span>
                        <span className="flex items-center gap-1"><RiUserLine size={14} />{cls.faculty}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`text-xs px-3 py-1.5 rounded-lg border flex-shrink-0 ${typeColors[cls.type] || typeColors.Lecture}`}>
                    {cls.type}
                  </span>
                </div>
              </motion.div>
            ))
          )}
        </div>
      ) : (
        /* Week View */
        <div className="overflow-x-auto">
          <div className="min-w-[800px] grid grid-cols-6 gap-3">
            {days.map(day => (
              <div key={day} className="glass rounded-2xl border border-white/10 overflow-hidden">
                <div className={`p-3 text-center text-sm font-semibold border-b border-white/10 ${day === currentDay ? 'bg-indigo-500/20 text-indigo-400' : 'text-slate-300'}`}>
                  {day.slice(0, 3)}
                  {day === currentDay && <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full mx-auto mt-1"></div>}
                </div>
                <div className="p-2 space-y-2">
                  {(timetableData[day] || []).map((cls, i) => (
                    <div key={i} className={`p-2 rounded-lg text-xs ${cls.type === 'Lab' ? 'bg-green-500/10 border border-green-500/20' : 'bg-indigo-500/10 border border-indigo-500/20'}`}>
                      <p className="text-white font-medium truncate">{cls.subject}</p>
                      <p className="text-slate-400 mt-0.5">{cls.time.split(' - ')[0]}</p>
                      <p className="text-slate-500">{cls.room}</p>
                    </div>
                  ))}
                  {(timetableData[day] || []).length === 0 && (
                    <p className="text-slate-600 text-xs text-center py-4">Free day</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Classes/Week', value: Object.values(timetableData).flat().filter(c => c.type === 'Lecture').length },
          { label: 'Lab Sessions/Week', value: Object.values(timetableData).flat().filter(c => c.type === 'Lab').length },
          { label: 'Subjects', value: 7 },
          { label: "Today's Classes", value: (timetableData[currentDay] || []).length },
        ].map((s, i) => (
          <div key={i} className="glass rounded-xl p-4 border border-white/10 text-center">
            <p className="text-2xl font-black text-indigo-400">{s.value}</p>
            <p className="text-slate-400 text-xs mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TimetablePage

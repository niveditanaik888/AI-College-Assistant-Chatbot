import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { RiFileListLine, RiTimeLine, RiMapPinLine, RiAlertLine, RiCheckLine } from 'react-icons/ri'
import { examsData } from '../data/dummyData'

const ExamsPage = () => {
  const [exams, setExams] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    // Calculate days left from today
    const now = new Date()
    const enriched = examsData.map(exam => {
      const examDate = new Date(exam.date)
      const diffDays = Math.ceil((examDate - now) / (1000 * 60 * 60 * 24))
      return { ...exam, daysLeft: Math.max(0, diffDays), isPast: diffDays < 0 }
    })
    setExams(enriched)
  }, [])

  const filtered = filter === 'all' ? exams : exams.filter(e => e.type.toLowerCase() === filter)

  const getUrgencyColor = (days) => {
    if (days <= 7) return 'from-red-500/20 to-red-600/20 border-red-500/30'
    if (days <= 14) return 'from-yellow-500/20 to-orange-500/20 border-yellow-500/30'
    return 'from-indigo-500/20 to-purple-500/20 border-indigo-500/30'
  }

  const getCountdownColor = (days) => {
    if (days <= 7) return 'text-red-400'
    if (days <= 14) return 'text-yellow-400'
    return 'text-indigo-400'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Exam Reminders</h2>
          <p className="text-slate-400 text-sm">Track upcoming exams and prepare smartly</p>
        </div>
        <div className="flex gap-2">
          {['all', 'internal', 'external'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all ${filter === f ? 'bg-indigo-500 text-white' : 'glass text-slate-400 border border-white/10 hover:text-white'}`}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Exams', value: exams.length, color: 'text-white' },
          { label: 'Internal', value: exams.filter(e => e.type === 'Internal').length, color: 'text-purple-400' },
          { label: 'External', value: exams.filter(e => e.type === 'External').length, color: 'text-red-400' },
        ].map((s, i) => (
          <div key={i} className="glass rounded-xl p-4 border border-white/10 text-center">
            <p className={`text-3xl font-black ${s.color}`}>{s.value}</p>
            <p className="text-slate-400 text-xs mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Exam Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((exam, i) => (
          <motion.div
            key={exam.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`glass rounded-2xl p-5 border bg-gradient-to-br ${getUrgencyColor(exam.daysLeft)} card-hover`}
          >
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h3 className="text-white font-semibold text-lg">{exam.subject}</h3>
                <span className={`text-xs px-2 py-1 rounded-lg mt-1 inline-block ${exam.type === 'Internal' ? 'bg-purple-500/20 text-purple-400' : 'bg-red-500/20 text-red-400'}`}>
                  {exam.type} • {exam.marks} Marks
                </span>
              </div>
              <div className="text-center flex-shrink-0">
                <p className={`text-4xl font-black ${getCountdownColor(exam.daysLeft)}`}>{exam.daysLeft}</p>
                <p className="text-slate-400 text-xs">days left</p>
              </div>
            </div>

            <div className="space-y-2 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <RiTimeLine size={14} className="text-indigo-400" />
                <span>{exam.date} at {exam.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <RiMapPinLine size={14} className="text-indigo-400" />
                <span>{exam.room}</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-4">
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>Preparation</span>
                <span>{exam.daysLeft <= 7 ? 'Urgent' : exam.daysLeft <= 14 ? 'Soon' : 'Plenty of time'}</span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${Math.min(100, Math.max(10, 100 - (exam.daysLeft / 60) * 100))}%`,
                    background: exam.daysLeft <= 7 ? '#ff006e' : exam.daysLeft <= 14 ? '#ffa500' : '#6366f1'
                  }}
                ></div>
              </div>
            </div>

            {exam.daysLeft <= 7 && (
              <div className="mt-3 flex items-center gap-2 text-red-400 text-xs bg-red-500/10 rounded-lg p-2">
                <RiAlertLine size={14} />
                <span>Exam is very close! Start revising immediately.</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Tips */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <RiAlertLine className="text-yellow-400" /> Exam Preparation Tips
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            '📚 Start revision at least 2 weeks before the exam',
            '📝 Make short notes and mind maps for quick revision',
            '⏰ Practice previous year question papers',
            '💤 Get 7-8 hours of sleep before the exam day',
            '🍎 Eat well and stay hydrated during exam period',
            '🤝 Form study groups for difficult subjects'
          ].map((tip, i) => (
            <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-white/5">
              <RiCheckLine size={16} className="text-green-400 mt-0.5 flex-shrink-0" />
              <p className="text-slate-300 text-sm">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ExamsPage

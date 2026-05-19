import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { RiBrainLine, RiCalendarLine, RiTimeLine, RiCheckLine, RiRobotLine, RiLightbulbLine } from 'react-icons/ri'
import { toast } from 'react-toastify'

const subjects = ['DSA', 'DBMS', 'ML', 'Networks', 'OS', 'Web Tech', 'Software Engg']

const tips = [
  { category: 'Focus', tip: 'Use the Pomodoro Technique: 25 min study, 5 min break', icon: '⏱️' },
  { category: 'Memory', tip: 'Use spaced repetition - review material at increasing intervals', icon: '🧠' },
  { category: 'Notes', tip: 'Use the Cornell Note-Taking System for better retention', icon: '📝' },
  { category: 'Health', tip: 'Exercise for 30 minutes daily to boost brain function', icon: '💪' },
  { category: 'Sleep', tip: 'Sleep 7-8 hours. Memory consolidation happens during sleep', icon: '😴' },
  { category: 'Practice', tip: 'Teach concepts to others - the best way to learn', icon: '👥' },
]

const StudyPlannerPage = () => {
  const [selectedSubjects, setSelectedSubjects] = useState(['DSA', 'DBMS', 'ML'])
  const [hoursPerDay, setHoursPerDay] = useState(6)
  const [examDate, setExamDate] = useState('')
  const [plan, setPlan] = useState(null)
  const [loading, setLoading] = useState(false)

  const toggleSubject = (sub) => {
    setSelectedSubjects(prev =>
      prev.includes(sub) ? prev.filter(s => s !== sub) : [...prev, sub]
    )
  }

  const generatePlan = async () => {
    if (selectedSubjects.length === 0) { toast.error('Select at least one subject'); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1500)) // Simulate AI thinking

    const daysLeft = examDate
      ? Math.max(1, Math.ceil((new Date(examDate) - new Date()) / (1000 * 60 * 60 * 24)))
      : 14

    const generatedPlan = {
      totalDays: daysLeft,
      hoursPerDay,
      subjects: selectedSubjects.map((sub, i) => ({
        subject: sub,
        hours: Math.floor(hoursPerDay / selectedSubjects.length) + (i < hoursPerDay % selectedSubjects.length ? 1 : 0),
        priority: i < 2 ? 'High' : i < 4 ? 'Medium' : 'Low',
        topics: getTopics(sub)
      })),
      dailySchedule: Array.from({ length: Math.min(7, daysLeft) }, (_, i) => ({
        day: `Day ${i + 1}`,
        sessions: selectedSubjects.slice(0, 3).map((sub, j) => ({
          time: `${9 + j * 2}:00 - ${11 + j * 2}:00`,
          subject: sub,
          activity: j === 0 ? 'New Topics' : j === 1 ? 'Practice' : 'Revision'
        }))
      }))
    }

    setPlan(generatedPlan)
    setLoading(false)
    toast.success('AI Study Plan generated! 🎓')
  }

  const getTopics = (sub) => {
    const t = {
      'DSA': ['Arrays & Strings', 'Linked Lists', 'Trees', 'Graphs', 'Sorting'],
      'DBMS': ['ER Diagrams', 'SQL', 'Normalization', 'Transactions'],
      'ML': ['Regression', 'Classification', 'Clustering', 'Neural Networks'],
      'Networks': ['OSI Model', 'TCP/IP', 'Routing', 'Security'],
      'OS': ['Processes', 'Memory', 'File Systems', 'Deadlocks'],
      'Web Tech': ['HTML/CSS', 'JavaScript', 'React', 'APIs'],
      'Software Engg': ['SDLC', 'Agile', 'Testing', 'Design Patterns']
    }
    return t[sub] || ['Topic 1', 'Topic 2', 'Topic 3']
  }

  const priorityColors = { High: 'text-red-400 bg-red-500/20 border-red-500/30', Medium: 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30', Low: 'text-green-400 bg-green-500/20 border-green-500/30' }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">AI Study Planner</h2>
        <p className="text-slate-400 text-sm">Generate personalized study schedules powered by AI</p>
      </div>

      {/* Planner Form */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <RiRobotLine className="text-indigo-400" /> Configure Your Study Plan
        </h3>

        {/* Subject Selection */}
        <div className="mb-5">
          <label className="text-slate-300 text-sm font-medium block mb-3">Select Subjects</label>
          <div className="flex flex-wrap gap-2">
            {subjects.map(sub => (
              <button key={sub} onClick={() => toggleSubject(sub)}
                className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all border ${
                  selectedSubjects.includes(sub)
                    ? 'bg-indigo-500 text-white border-indigo-500'
                    : 'glass text-slate-400 border-white/10 hover:text-white'
                }`}>
                {sub}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          <div>
            <label className="text-slate-300 text-sm font-medium block mb-2">Hours per Day: {hoursPerDay}h</label>
            <input type="range" min={2} max={12} value={hoursPerDay} onChange={e => setHoursPerDay(Number(e.target.value))}
              className="w-full accent-indigo-500" />
            <div className="flex justify-between text-xs text-slate-500 mt-1">
              <span>2h</span><span>12h</span>
            </div>
          </div>
          <div>
            <label className="text-slate-300 text-sm font-medium block mb-2">Exam Date (optional)</label>
            <input type="date" value={examDate} onChange={e => setExamDate(e.target.value)}
              className="input-dark" min={new Date().toISOString().split('T')[0]} />
          </div>
        </div>

        <button onClick={generatePlan} disabled={loading}
          className="btn-primary flex items-center gap-2">
          {loading ? (
            <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Generating AI Plan...</>
          ) : (
            <><RiBrainLine size={18} /> Generate Study Plan</>
          )}
        </button>
      </div>

      {/* Generated Plan */}
      {plan && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          {/* Summary */}
          <div className="glass rounded-2xl p-6 border border-indigo-500/30 bg-gradient-to-r from-indigo-500/10 to-purple-500/10">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <RiRobotLine className="text-indigo-400" /> Your AI Study Plan
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-3xl font-black text-indigo-400">{plan.totalDays}</p>
                <p className="text-slate-400 text-xs">Days</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-black text-purple-400">{plan.hoursPerDay}h</p>
                <p className="text-slate-400 text-xs">Per Day</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-black text-green-400">{plan.totalDays * plan.hoursPerDay}h</p>
                <p className="text-slate-400 text-xs">Total Hours</p>
              </div>
            </div>
          </div>

          {/* Subject Allocation */}
          <div className="glass rounded-2xl p-6 border border-white/10">
            <h3 className="text-white font-semibold mb-4">Subject Allocation</h3>
            <div className="space-y-3">
              {plan.subjects.map((sub, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white font-medium">{sub.subject}</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-indigo-400 font-bold">{sub.hours}h/day</span>
                      <span className={`text-xs px-2 py-0.5 rounded-lg border ${priorityColors[sub.priority]}`}>{sub.priority}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {sub.topics.map(topic => (
                      <span key={topic} className="text-xs px-2 py-0.5 rounded-lg bg-white/5 text-slate-400 border border-white/10">{topic}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Schedule */}
          <div className="glass rounded-2xl p-6 border border-white/10">
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <RiCalendarLine className="text-indigo-400" /> 7-Day Schedule Preview
            </h3>
            <div className="space-y-3">
              {plan.dailySchedule.map((day, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-indigo-400 font-medium text-sm mb-2">{day.day}</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {day.sessions.map((session, j) => (
                      <div key={j} className="flex items-center gap-2 text-xs">
                        <RiTimeLine size={12} className="text-slate-500 flex-shrink-0" />
                        <span className="text-slate-400">{session.time}</span>
                        <span className="text-white font-medium">{session.subject}</span>
                        <span className="text-slate-500">({session.activity})</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Study Tips */}
      <div className="glass rounded-2xl p-6 border border-white/10">
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <RiLightbulbLine className="text-yellow-400" /> AI Study Tips
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {tips.map((tip, i) => (
            <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{tip.icon}</span>
                <span className="text-indigo-400 text-sm font-medium">{tip.category}</span>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">{tip.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default StudyPlannerPage

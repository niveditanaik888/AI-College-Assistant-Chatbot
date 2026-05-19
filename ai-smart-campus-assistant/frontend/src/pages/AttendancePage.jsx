import React from 'react'
import { motion } from 'framer-motion'
import { RadialBarChart, RadialBar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts'
import { RiBarChartLine, RiAlertLine, RiCheckLine, RiRobotLine } from 'react-icons/ri'
import { attendanceData } from '../data/dummyData'

const AttendancePage = () => {
  const { overall, subjects } = attendanceData

  const getStatusColor = (status) => {
    if (status === 'Safe') return { text: 'text-green-400', bg: 'bg-green-500/20', border: 'border-green-500/30', bar: '#00ff88' }
    if (status === 'Warning') return { text: 'text-yellow-400', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30', bar: '#ffa500' }
    return { text: 'text-red-400', bg: 'bg-red-500/20', border: 'border-red-500/30', bar: '#ff006e' }
  }

  const barData = subjects.map(s => ({
    name: s.subject.split(' ').slice(0, 2).join(' '),
    percentage: s.percentage,
    fill: getStatusColor(s.status).bar
  }))

  const radialData = [{ name: 'Attendance', value: overall, fill: overall >= 75 ? '#00ff88' : '#ff006e' }]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Attendance Tracker</h2>
        <p className="text-slate-400 text-sm">Monitor your attendance and get AI predictions</p>
      </div>

      {/* Overall + Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Overall Radial */}
        <div className="glass rounded-2xl p-6 border border-white/10 flex flex-col items-center">
          <h3 className="text-white font-semibold mb-4">Overall Attendance</h3>
          <div className="relative w-40 h-40">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={radialData} startAngle={90} endAngle={-270}>
                <RadialBar dataKey="value" cornerRadius={10} background={{ fill: 'rgba(255,255,255,0.05)' }} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-4xl font-black ${overall >= 75 ? 'text-green-400' : 'text-red-400'}`}>{overall}%</span>
              <span className="text-slate-400 text-xs">Overall</span>
            </div>
          </div>
          <div className={`mt-4 px-4 py-2 rounded-xl text-sm font-medium ${overall >= 75 ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
            {overall >= 75 ? '✅ Above Required 75%' : '⚠️ Below Required 75%'}
          </div>
        </div>

        {/* Bar Chart */}
        <div className="lg:col-span-2 glass rounded-2xl p-6 border border-white/10">
          <h3 className="text-white font-semibold mb-4">Subject-wise Attendance</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={barData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 10 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ background: '#1e1e2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '0.75rem', color: '#e2e8f0' }}
                formatter={(value) => [`${value}%`, 'Attendance']}
              />
              <Bar dataKey="percentage" radius={[4, 4, 0, 0]}>
                {barData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          {/* 75% line indicator */}
          <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
            <div className="w-4 h-0.5 bg-red-400 border-dashed"></div>
            <span>75% minimum required</span>
          </div>
        </div>
      </div>

      {/* Subject Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {subjects.map((sub, i) => {
          const colors = getStatusColor(sub.status)
          const needed = Math.max(0, Math.ceil((0.75 * sub.total - sub.attended) / 0.25))
          const canMiss = Math.max(0, Math.floor((sub.attended - 0.75 * sub.total) / 0.75))

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`glass rounded-2xl p-5 border ${colors.border} card-hover`}
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-white font-semibold text-sm flex-1 pr-3">{sub.subject}</h3>
                <span className={`text-xs px-2 py-1 rounded-lg ${colors.bg} ${colors.text} border ${colors.border} flex-shrink-0`}>
                  {sub.status}
                </span>
              </div>

              {/* Progress */}
              <div className="mb-3">
                <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                  <span>{sub.attended}/{sub.total} classes</span>
                  <span className={`font-bold text-base ${colors.text}`}>{sub.percentage}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${sub.percentage}%`, background: colors.bar }}></div>
                </div>
                {/* 75% marker */}
                <div className="relative h-1 mt-0.5">
                  <div className="absolute w-0.5 h-3 bg-white/30 rounded" style={{ left: '75%', top: '-8px' }}></div>
                </div>
              </div>

              {/* Prediction */}
              <div className={`text-xs p-2 rounded-lg ${colors.bg} ${colors.text}`}>
                {sub.status === 'Safe'
                  ? `✅ You can miss ${canMiss} more class${canMiss !== 1 ? 'es' : ''}`
                  : sub.status === 'Warning'
                  ? `⚠️ Attend ${needed} more class${needed !== 1 ? 'es' : ''} to reach 75%`
                  : `🚨 Critical! Attend ${needed} more classes immediately`
                }
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* AI Prediction */}
      <div className="glass rounded-2xl p-6 border border-indigo-500/30 bg-gradient-to-r from-indigo-500/10 to-purple-500/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <RiRobotLine size={20} className="text-white" />
          </div>
          <div>
            <h3 className="text-white font-semibold">AI Attendance Prediction</h3>
            <p className="text-slate-400 text-xs">Based on your current attendance pattern</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <p className="text-slate-400 text-xs mb-1">End of Semester Prediction</p>
            <p className="text-white font-bold">~76% Overall</p>
            <p className="text-green-400 text-xs mt-1">✅ Will meet 75% requirement</p>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <p className="text-slate-400 text-xs mb-1">Most At-Risk Subject</p>
            <p className="text-white font-bold">Web Technologies</p>
            <p className="text-red-400 text-xs mt-1">🚨 58% - Needs immediate attention</p>
          </div>
          <div className="p-3 rounded-xl bg-white/5 border border-white/10">
            <p className="text-slate-400 text-xs mb-1">Recommendation</p>
            <p className="text-white font-bold">Attend all Web Tech classes</p>
            <p className="text-yellow-400 text-xs mt-1">⚠️ Don't miss next 8 classes</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AttendancePage

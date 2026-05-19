import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { RiUserLine, RiMailLine, RiPhoneLine, RiEditLine, RiSaveLine, RiShieldLine, RiAwardLine } from 'react-icons/ri'
import { useAuth } from '../context/AuthContext'
import { toast } from 'react-toastify'
import { attendanceData } from '../data/dummyData'

const ProfilePage = () => {
  const { user } = useAuth()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({
    name: user?.name || 'Demo Student',
    email: user?.email || 'demo@campus.edu',
    phone: '+91-9876543210',
    rollNumber: user?.rollNumber || 'CS2024001',
    department: user?.department || 'Computer Engineering',
    semester: user?.semester || 6,
    batch: '2021-2025',
    address: 'Mumbai, Maharashtra'
  })

  const handleSave = () => {
    setEditing(false)
    toast.success('Profile updated successfully!')
  }

  const achievements = [
    { title: 'Perfect Attendance', desc: 'Maintained 100% attendance in DSA', icon: '🏆', color: 'from-yellow-500 to-orange-500' },
    { title: 'Top Performer', desc: 'Scored 95% in DBMS Internal', icon: '⭐', color: 'from-indigo-500 to-purple-500' },
    { title: 'Active Learner', desc: 'Downloaded 20+ study materials', icon: '📚', color: 'from-green-500 to-emerald-500' },
  ]

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-6 border border-white/10 bg-gradient-to-r from-indigo-500/10 to-purple-500/10"
      >
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
              {form.name.charAt(0)}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{form.name}</h2>
              <p className="text-indigo-400">{form.rollNumber}</p>
              <p className="text-slate-400 text-sm">{form.department} • Semester {form.semester}</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-green-400 text-xs">Active Student</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => editing ? handleSave() : setEditing(true)}
            className="btn-primary flex items-center gap-2"
          >
            {editing ? <><RiSaveLine size={16} /> Save Changes</> : <><RiEditLine size={16} /> Edit Profile</>}
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Info */}
        <div className="lg:col-span-2 glass rounded-2xl p-6 border border-white/10">
          <h3 className="text-white font-semibold mb-5 flex items-center gap-2">
            <RiUserLine className="text-indigo-400" /> Personal Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { label: 'Full Name', key: 'name', icon: RiUserLine },
              { label: 'Email Address', key: 'email', icon: RiMailLine },
              { label: 'Phone Number', key: 'phone', icon: RiPhoneLine },
              { label: 'Roll Number', key: 'rollNumber', icon: RiShieldLine },
              { label: 'Department', key: 'department', icon: RiAwardLine },
              { label: 'Batch', key: 'batch', icon: RiAwardLine },
            ].map((field, i) => (
              <div key={i}>
                <label className="text-slate-400 text-xs mb-1.5 block">{field.label}</label>
                {editing ? (
                  <input
                    type="text"
                    value={form[field.key]}
                    onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                    className="input-dark text-sm"
                  />
                ) : (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10">
                    <field.icon size={14} className="text-indigo-400 flex-shrink-0" />
                    <span className="text-white text-sm">{form[field.key]}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="space-y-4">
          <div className="glass rounded-2xl p-5 border border-white/10">
            <h3 className="text-white font-semibold mb-4">Academic Stats</h3>
            <div className="space-y-3">
              {[
                { label: 'Overall Attendance', value: `${attendanceData.overall}%`, color: 'text-green-400' },
                { label: 'Semester', value: `${form.semester}th`, color: 'text-indigo-400' },
                { label: 'Subjects', value: '7', color: 'text-purple-400' },
                { label: 'Notes Downloaded', value: '24', color: 'text-blue-400' },
                { label: 'Exams Upcoming', value: '6', color: 'text-orange-400' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                  <span className="text-slate-400 text-sm">{stat.label}</span>
                  <span className={`font-bold ${stat.color}`}>{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="glass rounded-2xl p-5 border border-white/10">
            <h3 className="text-white font-semibold mb-4">Achievements</h3>
            <div className="space-y-3">
              {achievements.map((ach, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${ach.color} flex items-center justify-center text-xl flex-shrink-0`}>
                    {ach.icon}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{ach.title}</p>
                    <p className="text-slate-400 text-xs">{ach.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage

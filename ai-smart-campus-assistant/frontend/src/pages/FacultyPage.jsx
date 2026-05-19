import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { RiUserLine, RiMailLine, RiPhoneLine, RiMapPinLine, RiSearchLine, RiTimeLine, RiBookOpenLine } from 'react-icons/ri'
import { facultyData } from '../data/dummyData'
import { toast } from 'react-toastify'

const FacultyPage = () => {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const filtered = facultyData.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.subjects.some(s => s.toLowerCase().includes(search.toLowerCase())) ||
    f.specialization.toLowerCase().includes(search.toLowerCase())
  )

  const designationColors = {
    'Professor & HOD': 'from-yellow-500 to-orange-500',
    'Professor': 'from-red-500 to-pink-500',
    'Associate Professor': 'from-indigo-500 to-purple-500',
    'Assistant Professor': 'from-green-500 to-emerald-500'
  }

  const avatarColors = ['from-indigo-500 to-purple-600', 'from-green-500 to-emerald-600', 'from-blue-500 to-cyan-600', 'from-pink-500 to-rose-600', 'from-orange-500 to-red-600', 'from-teal-500 to-cyan-600', 'from-yellow-500 to-orange-600']

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Faculty Information</h2>
        <p className="text-slate-400 text-sm">Contact details, cabin locations, and subject allocations</p>
      </div>

      {/* Search */}
      <div className="relative">
        <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search by name, subject, or specialization..."
          className="input-dark pl-11 py-3" />
      </div>

      {/* Faculty Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((faculty, i) => (
          <motion.div
            key={faculty.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-2xl p-5 border border-white/10 card-hover cursor-pointer"
            onClick={() => setSelected(faculty)}
          >
            {/* Avatar & Name */}
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-xl font-bold flex-shrink-0`}>
                {faculty.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold truncate">{faculty.name}</h3>
                <span className={`text-xs px-2 py-0.5 rounded-full bg-gradient-to-r ${designationColors[faculty.designation] || 'from-indigo-500 to-purple-500'} text-white`}>
                  {faculty.designation}
                </span>
              </div>
            </div>

            {/* Subjects */}
            <div className="mb-3">
              <p className="text-slate-500 text-xs mb-1">Subjects</p>
              <div className="flex flex-wrap gap-1">
                {faculty.subjects.slice(0, 2).map(sub => (
                  <span key={sub} className="text-xs px-2 py-0.5 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                    {sub.split(' ').slice(0, 2).join(' ')}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="space-y-1.5 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <RiMailLine size={12} className="text-indigo-400 flex-shrink-0" />
                <span className="truncate">{faculty.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <RiMapPinLine size={12} className="text-indigo-400 flex-shrink-0" />
                <span>{faculty.cabin}</span>
              </div>
              <div className="flex items-center gap-2">
                <RiTimeLine size={12} className="text-green-400 flex-shrink-0" />
                <span className="text-green-400">{faculty.available}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Faculty Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-6 border border-white/10 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${avatarColors[facultyData.indexOf(selected) % avatarColors.length]} flex items-center justify-center text-white text-2xl font-bold`}>
                {selected.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>
              <div>
                <h3 className="text-white text-xl font-bold">{selected.name}</h3>
                <p className="text-slate-400">{selected.designation}</p>
                <p className="text-indigo-400 text-sm">{selected.department}</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { label: 'Email', value: selected.email, icon: RiMailLine },
                { label: 'Phone', value: selected.phone, icon: RiPhoneLine },
                { label: 'Cabin', value: selected.cabin, icon: RiMapPinLine },
                { label: 'Available', value: selected.available, icon: RiTimeLine },
                { label: 'Experience', value: selected.experience, icon: RiUserLine },
                { label: 'Qualification', value: selected.qualification, icon: RiBookOpenLine },
                { label: 'Specialization', value: selected.specialization, icon: RiBookOpenLine },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/5">
                  <item.icon size={16} className="text-indigo-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-slate-500 text-xs">{item.label}</p>
                    <p className="text-white text-sm">{item.value}</p>
                  </div>
                </div>
              ))}

              <div className="p-3 rounded-xl bg-white/5">
                <p className="text-slate-500 text-xs mb-2">Subjects</p>
                <div className="flex flex-wrap gap-2">
                  {selected.subjects.map(sub => (
                    <span key={sub} className="text-sm px-3 py-1 rounded-lg bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button onClick={() => { toast.success(`Email copied: ${selected.email}`); setSelected(null) }}
                className="btn-primary flex-1 flex items-center justify-center gap-2">
                <RiMailLine size={16} /> Send Email
              </button>
              <button onClick={() => setSelected(null)} className="btn-secondary flex-1">Close</button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default FacultyPage

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { RiBookOpenLine, RiSearchLine, RiDownloadLine, RiUploadLine, RiFilePdfLine, RiStarLine, RiRobotLine } from 'react-icons/ri'
import { notesData } from '../data/dummyData'
import { toast } from 'react-toastify'

const subjects = ['All', 'Data Structures & Algorithms', 'Database Management Systems', 'Machine Learning', 'Computer Networks', 'Web Technologies', 'Operating Systems', 'Software Engineering']

const NotesPage = () => {
  const [search, setSearch] = useState('')
  const [selectedSubject, setSelectedSubject] = useState('All')
  const [showSummary, setShowSummary] = useState(null)

  const filtered = notesData.filter(note => {
    const matchSearch = note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.subject.toLowerCase().includes(search.toLowerCase()) ||
      note.tags.some(t => t.includes(search.toLowerCase()))
    const matchSubject = selectedSubject === 'All' || note.subject === selectedSubject
    return matchSearch && matchSubject
  })

  const handleDownload = (note) => {
    toast.success(`Downloading "${note.title}"... 📥`)
  }

  const handleSummary = (note) => {
    setShowSummary(note)
    toast.info('Generating AI summary... 🤖')
  }

  const summaries = {
    'Unit 1 - Arrays and Linked Lists': 'Arrays provide O(1) random access but O(n) insertion/deletion. Linked Lists offer O(1) insertion at head but O(n) access. Key operations: traversal, insertion, deletion, searching. Arrays are cache-friendly; linked lists are memory-efficient for dynamic data.',
    'Unit 2 - Trees and Graphs': 'Trees are hierarchical structures with root, nodes, and leaves. BST enables O(log n) search. Graphs represent networks with vertices and edges. BFS uses queue (level-order), DFS uses stack (depth-first). Applications: social networks, routing algorithms.',
    'Complete DBMS Notes': 'Relational databases use tables with primary/foreign keys. SQL covers DDL (CREATE, ALTER), DML (SELECT, INSERT, UPDATE, DELETE). Normalization eliminates redundancy (1NF→2NF→3NF→BCNF). ACID properties ensure transaction reliability.',
    'ML Algorithms Cheat Sheet': 'Supervised learning: Linear Regression (continuous output), Logistic Regression (classification). Unsupervised: K-Means clustering. Neural Networks: layers of neurons with activation functions. Key metrics: accuracy, precision, recall, F1-score.',
    'OSI Model & TCP/IP': 'OSI has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application. TCP/IP has 4 layers. TCP is reliable (connection-oriented), UDP is fast (connectionless). HTTP/HTTPS for web, FTP for files, SMTP for email.',
    'React.js Complete Guide': 'React uses component-based architecture with JSX. Hooks: useState (state), useEffect (side effects), useContext (global state). Virtual DOM enables efficient updates. React Router for navigation, Axios for API calls.',
    'Process & Memory Management': 'Process states: New, Ready, Running, Waiting, Terminated. CPU scheduling: FCFS, SJF, Round Robin, Priority. Memory: paging (fixed-size frames), segmentation (variable-size). Virtual memory enables programs larger than RAM.',
    'SDLC & Agile Methodology': 'SDLC phases: Planning, Analysis, Design, Implementation, Testing, Deployment, Maintenance. Agile: iterative development with sprints. Scrum roles: Product Owner, Scrum Master, Development Team. Kanban for continuous flow.'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Notes Finder</h2>
          <p className="text-slate-400 text-sm">Find, download and get AI summaries of study materials</p>
        </div>
        <button onClick={() => toast.info('Upload feature requires backend connection')}
          className="btn-primary flex items-center gap-2">
          <RiUploadLine size={18} /> Upload Notes
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search notes by title, subject, or tags..."
          className="input-dark pl-11 py-3"
        />
      </div>

      {/* Subject Filter */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {subjects.map(sub => (
          <button key={sub} onClick={() => setSelectedSubject(sub)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              selectedSubject === sub ? 'bg-indigo-500 text-white' : 'glass text-slate-400 border border-white/10 hover:text-white'
            }`}>
            {sub === 'All' ? 'All Subjects' : sub.split(' ').slice(0, 2).join(' ')}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="glass rounded-xl p-4 border border-white/10 text-center">
          <p className="text-2xl font-black text-indigo-400">{notesData.length}</p>
          <p className="text-slate-400 text-xs">Total Notes</p>
        </div>
        <div className="glass rounded-xl p-4 border border-white/10 text-center">
          <p className="text-2xl font-black text-green-400">{filtered.length}</p>
          <p className="text-slate-400 text-xs">Showing</p>
        </div>
        <div className="glass rounded-xl p-4 border border-white/10 text-center">
          <p className="text-2xl font-black text-purple-400">{notesData.reduce((a, n) => a + n.downloads, 0)}</p>
          <p className="text-slate-400 text-xs">Total Downloads</p>
        </div>
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((note, i) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-2xl p-5 border border-white/10 card-hover"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                <RiFilePdfLine size={24} className="text-red-400" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-semibold truncate">{note.title}</h3>
                <p className="text-indigo-400 text-sm mt-0.5">{note.subject}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-slate-500">
                  <span>Sem {note.semester}</span>
                  <span>•</span>
                  <span>{note.size}</span>
                  <span>•</span>
                  <span>{note.date}</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {note.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-slate-400 border border-white/10">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-1 text-slate-500 text-xs">
                <RiDownloadLine size={14} />
                <span>{note.downloads} downloads</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleSummary(note)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-purple-500/20 text-purple-400 text-xs hover:bg-purple-500/30 transition-colors border border-purple-500/30">
                  <RiRobotLine size={14} /> AI Summary
                </button>
                <button onClick={() => handleDownload(note)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-500/20 text-indigo-400 text-xs hover:bg-indigo-500/30 transition-colors border border-indigo-500/30">
                  <RiDownloadLine size={14} /> Download
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="glass rounded-2xl p-12 border border-white/10 text-center">
          <RiBookOpenLine size={48} className="text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400">No notes found matching your search</p>
        </div>
      )}

      {/* AI Summary Modal */}
      {showSummary && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowSummary(null)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-6 border border-indigo-500/30 max-w-lg w-full"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <RiRobotLine size={20} className="text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold">AI Summary</h3>
                <p className="text-slate-400 text-xs">{showSummary.title}</p>
              </div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              {summaries[showSummary.title] || `This document covers key concepts in ${showSummary.subject}. It includes theoretical foundations, practical examples, and important formulas relevant to the subject matter.`}
            </p>
            <button onClick={() => setShowSummary(null)}
              className="btn-primary w-full mt-4">Close</button>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default NotesPage

import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiRobotLine, RiCodeLine, RiTeamLine, RiGithubLine, RiArrowRightLine } from 'react-icons/ri'

const techStack = [
  { category: 'Frontend', items: ['React.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Recharts'] },
  { category: 'Backend', items: ['Node.js', 'Express.js', 'JWT Auth', 'Multer', 'REST APIs'] },
  { category: 'Database', items: ['MongoDB', 'Mongoose ODM', 'In-Memory Store'] },
  { category: 'AI & APIs', items: ['OpenAI GPT', 'Web Speech API', 'Leaflet Maps'] },
]

const AboutPage = () => {
  return (
    <div className="min-h-screen gradient-bg text-white">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-dark border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold">AI</div>
            <span className="font-bold">Smart Campus</span>
          </Link>
          <div className="flex gap-3">
            <Link to="/login" className="btn-secondary text-sm px-4 py-2">Login</Link>
            <Link to="/register" className="btn-primary text-sm px-4 py-2">Get Started</Link>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-16 px-6 max-w-5xl mx-auto">
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-6 float">
            <RiRobotLine size={40} className="text-white" />
          </div>
          <h1 className="text-5xl font-black mb-4">
            About <span className="gradient-text">AI Smart Campus</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            An industry-level AI-powered college assistant platform built as a final year BE project,
            designed to revolutionize how students interact with their campus.
          </p>
        </motion.div>

        {/* Mission */}
        <div className="glass rounded-2xl p-8 border border-white/10 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
          <p className="text-slate-300 leading-relaxed text-lg">
            AI Smart Campus Assistant aims to eliminate the friction in college life by providing
            students with an intelligent, always-available digital companion. From managing timetables
            to navigating campus, from tracking attendance to generating personalized study plans —
            we leverage cutting-edge AI to make academic life smarter and more efficient.
          </p>
        </div>

        {/* Tech Stack */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <RiCodeLine className="text-indigo-400" /> Technology Stack
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {techStack.map((tech, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-5 border border-white/10">
                <h3 className="text-indigo-400 font-semibold mb-3">{tech.category}</h3>
                <ul className="space-y-2">
                  {tech.items.map(item => (
                    <li key={item} className="flex items-center gap-2 text-slate-300 text-sm">
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="glass rounded-2xl p-8 border border-white/10 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              '🤖 AI-powered chatbot with OpenAI GPT integration',
              '📅 Smart timetable management with reminders',
              '📝 Exam countdown timers and preparation tips',
              '📚 Notes finder with AI-generated summaries',
              '👩‍🏫 Complete faculty directory with contact info',
              '🗺️ Interactive campus navigation system',
              '📊 Attendance tracking with AI predictions',
              '🧠 Personalized AI study plan generator',
              '🎤 Voice input support via Web Speech API',
              '📱 Fully responsive mobile-first design',
              '🔐 JWT-based secure authentication',
              '🌙 Dark futuristic UI with glassmorphism'
            ].map((feature, i) => (
              <div key={i} className="flex items-start gap-2 p-3 rounded-xl bg-white/5">
                <span className="text-sm text-slate-300">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Project Info */}
        <div className="glass rounded-2xl p-8 border border-indigo-500/30 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <RiTeamLine className="text-indigo-400" /> Project Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              {[
                { label: 'Project Type', value: 'Final Year BE Project' },
                { label: 'Domain', value: 'AI / Web Development' },
                { label: 'Tech Stack', value: 'MERN + AI' },
                { label: 'Year', value: '2024-2025' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-slate-400 text-sm w-28">{item.label}:</span>
                  <span className="text-white font-medium">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="space-y-3">
              {[
                { label: 'Frontend', value: 'React.js + Vite + Tailwind' },
                { label: 'Backend', value: 'Node.js + Express.js' },
                { label: 'Database', value: 'MongoDB' },
                { label: 'AI', value: 'OpenAI GPT-3.5' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-slate-400 text-sm w-28">{item.label}:</span>
                  <span className="text-white font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link to="/register" className="btn-primary inline-flex items-center gap-2 text-lg px-8 py-4">
            Try AI Smart Campus <RiArrowRightLine size={20} />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AboutPage

import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  RiRobotLine, RiCalendarLine, RiBookOpenLine, RiMapPinLine,
  RiBarChartLine, RiBrainLine, RiArrowRightLine, RiStarFill,
  RiShieldCheckLine, RiFlashlightLine, RiGlobalLine
} from 'react-icons/ri'

const features = [
  { icon: RiRobotLine, title: 'AI Chatbot', desc: 'Intelligent assistant powered by GPT for instant campus queries', color: 'from-blue-500 to-cyan-500' },
  { icon: RiCalendarLine, title: 'Smart Timetable', desc: 'AI-powered schedule management with reminders', color: 'from-purple-500 to-pink-500' },
  { icon: RiBookOpenLine, title: 'Notes Finder', desc: 'Find, upload and get AI summaries of study materials', color: 'from-green-500 to-emerald-500' },
  { icon: RiMapPinLine, title: 'Campus Navigation', desc: 'Interactive map with shortest route finder', color: 'from-orange-500 to-red-500' },
  { icon: RiBarChartLine, title: 'Attendance Tracker', desc: 'Real-time attendance monitoring with shortage alerts', color: 'from-indigo-500 to-blue-500' },
  { icon: RiBrainLine, title: 'Study Planner', desc: 'AI-generated personalized study schedules', color: 'from-pink-500 to-rose-500' },
]

const stats = [
  { value: '10K+', label: 'Students' },
  { value: '500+', label: 'Faculty' },
  { value: '98%', label: 'Satisfaction' },
  { value: '24/7', label: 'AI Support' },
]

const LandingPage = () => {
  return (
    <div className="min-h-screen gradient-bg text-white overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-dark border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-lg">AI</div>
            <span className="font-bold text-lg">Smart Campus</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#stats" className="hover:text-white transition-colors">Stats</a>
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn-secondary text-sm px-4 py-2">Login</Link>
            <Link to="/register" className="btn-primary text-sm px-4 py-2">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-indigo-500/30 text-indigo-400 text-sm mb-8">
              <RiFlashlightLine size={16} />
              <span>Powered by Advanced AI Technology</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              Your Intelligent
              <br />
              <span className="gradient-text">Campus Assistant</span>
            </h1>

            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              AI-powered platform for college students. Manage timetables, track attendance,
              find notes, navigate campus, and get instant AI help — all in one place.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register" className="btn-primary flex items-center gap-2 text-lg px-8 py-4">
                Start for Free <RiArrowRightLine size={20} />
              </Link>
              <Link to="/login" className="btn-secondary flex items-center gap-2 text-lg px-8 py-4">
                Demo Login
              </Link>
            </div>

            <p className="text-slate-500 text-sm mt-4">
              Demo: demo@campus.edu / demo123
            </p>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-16 relative"
          >
            <div className="glass rounded-2xl p-6 max-w-4xl mx-auto border border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-slate-500 text-sm ml-2">AI Smart Campus Dashboard</span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Attendance', value: '78%', color: 'text-green-400', bg: 'from-green-500/20 to-emerald-500/20' },
                  { label: 'Next Class', value: 'DSA 9AM', color: 'text-blue-400', bg: 'from-blue-500/20 to-cyan-500/20' },
                  { label: 'Exams Left', value: '6', color: 'text-purple-400', bg: 'from-purple-500/20 to-pink-500/20' },
                  { label: 'Notes', value: '24 PDFs', color: 'text-orange-400', bg: 'from-orange-500/20 to-red-500/20' },
                ].map((card, i) => (
                  <div key={i} className={`bg-gradient-to-br ${card.bg} rounded-xl p-4 border border-white/10`}>
                    <p className="text-slate-400 text-xs mb-1">{card.label}</p>
                    <p className={`text-xl font-bold ${card.color}`}>{card.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-start gap-3 glass rounded-xl p-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">AI</div>
                <div>
                  <p className="text-white text-sm">Your next exam is <strong>DSA Internal</strong> in 32 days. Your attendance is 84% — you're on track! 🎓</p>
                  <p className="text-slate-500 text-xs mt-1">AI Campus Assistant • Just now</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 text-center border border-white/10"
              >
                <p className="text-4xl font-black gradient-text mb-2">{stat.value}</p>
                <p className="text-slate-400 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Everything You Need</h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">
              A complete AI-powered ecosystem for modern college life
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 border border-white/10 card-hover"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon size={24} className="text-white" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass rounded-3xl p-12 border border-indigo-500/30 animated-border">
            <RiShieldCheckLine size={48} className="text-indigo-400 mx-auto mb-6" />
            <h2 className="text-4xl font-black mb-4">Ready to Get Smarter?</h2>
            <p className="text-slate-400 text-lg mb-8">
              Join thousands of students using AI Smart Campus to ace their academics.
            </p>
            <Link to="/register" className="btn-primary inline-flex items-center gap-2 text-lg px-10 py-4">
              Start Free Today <RiArrowRightLine size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-6 text-center text-slate-500 text-sm">
        <p>© 2024 AI Smart Campus Assistant. Built with ❤️ for students.</p>
      </footer>
    </div>
  )
}

export default LandingPage

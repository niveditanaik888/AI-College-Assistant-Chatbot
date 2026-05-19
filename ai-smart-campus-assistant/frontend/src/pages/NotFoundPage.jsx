import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RiArrowLeftLine, RiRobotLine } from 'react-icons/ri'

const NotFoundPage = () => {
  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4 text-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-8 float">
          <RiRobotLine size={48} className="text-white" />
        </div>

        <h1 className="text-8xl font-black gradient-text mb-4">404</h1>
        <h2 className="text-2xl font-bold text-white mb-4">Page Not Found</h2>
        <p className="text-slate-400 mb-8 leading-relaxed">
          Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
          Let me help you navigate back to campus! 🗺️
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/dashboard" className="btn-primary flex items-center justify-center gap-2">
            Go to Dashboard
          </Link>
          <Link to="/" className="btn-secondary flex items-center justify-center gap-2">
            <RiArrowLeftLine size={18} /> Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  )
}

export default NotFoundPage

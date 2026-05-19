import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiSendPlaneLine, RiMicLine, RiMicOffLine, RiRobotLine, RiUserLine, RiDeleteBinLine, RiLightbulbLine } from 'react-icons/ri'
import api from '../services/api'
import { toast } from 'react-toastify'

const suggestions = [
  "What's my timetable today?",
  "When is my next exam?",
  "Show my attendance status",
  "Find notes for DSA",
  "Where is CS Block?",
  "Contact Dr. Priya Sharma",
  "Generate study plan for ML",
  "What's the canteen timing?"
]

// Format markdown-like bold text
const formatMessage = (text) => {
  return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
}

const ChatbotPage = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: "Hello! I'm your AI Campus Assistant 🤖\n\nI can help you with:\n• **Timetable** & class schedules\n• **Exam** dates and reminders\n• **Attendance** tracking\n• **Notes** and study materials\n• **Faculty** information\n• **Campus navigation**\n\nWhat would you like to know?",
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const recognitionRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Voice input setup
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = 'en-IN'

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setInput(transcript)
        setIsListening(false)
      }
      recognitionRef.current.onerror = () => setIsListening(false)
      recognitionRef.current.onend = () => setIsListening(false)
    }
  }, [])

  const toggleVoice = () => {
    if (!recognitionRef.current) {
      toast.error('Voice input not supported in this browser')
      return
    }
    if (isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    } else {
      recognitionRef.current.start()
      setIsListening(true)
      toast.info('Listening... Speak now 🎤')
    }
  }

  const sendMessage = async (text) => {
    const messageText = text || input.trim()
    if (!messageText || loading) return

    const userMsg = { id: Date.now(), type: 'user', text: messageText, timestamp: new Date() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await api.post('/chatbot/message', { message: messageText })
      const botMsg = {
        id: Date.now() + 1,
        type: 'bot',
        text: res.data.data.message,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMsg])
    } catch (error) {
      // Fallback response
      const fallbacks = [
        "I'm having trouble connecting to the server. Please check your connection and try again. 🔄",
        "Sorry, I couldn't process that right now. Try asking about timetable, exams, or attendance! 🤖"
      ]
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        type: 'bot',
        text: fallbacks[Math.floor(Math.random() * fallbacks.length)],
        timestamp: new Date()
      }])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const clearChat = () => {
    setMessages([{
      id: 1, type: 'bot',
      text: "Chat cleared! How can I help you? 🤖",
      timestamp: new Date()
    }])
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto">
      {/* Header */}
      <div className="glass rounded-2xl p-4 border border-white/10 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <RiRobotLine size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-white font-semibold">AI Campus Assistant</h2>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-xs">Online • Ready to help</span>
            </div>
          </div>
        </div>
        <button onClick={clearChat} className="text-slate-400 hover:text-red-400 transition-colors p-2 rounded-lg hover:bg-red-500/10">
          <RiDeleteBinLine size={18} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex items-start gap-3 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}
            >
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.type === 'bot'
                  ? 'bg-gradient-to-br from-indigo-500 to-purple-600'
                  : 'bg-gradient-to-br from-green-500 to-emerald-600'
              }`}>
                {msg.type === 'bot' ? <RiRobotLine size={16} className="text-white" /> : <RiUserLine size={16} className="text-white" />}
              </div>

              {/* Bubble */}
              <div className={msg.type === 'user' ? 'chat-bubble-user' : 'chat-bubble-bot'}>
                <p
                  className="text-sm leading-relaxed whitespace-pre-line"
                  dangerouslySetInnerHTML={{ __html: formatMessage(msg.text) }}
                />
                <p className="text-xs opacity-50 mt-1">
                  {msg.timestamp.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <RiRobotLine size={16} className="text-white" />
            </div>
            <div className="chat-bubble-bot">
              <div className="flex items-center gap-1.5 py-1">
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
                <div className="typing-dot"></div>
              </div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggestions */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-3 scrollbar-hide">
        {suggestions.map((s, i) => (
          <button
            key={i}
            onClick={() => sendMessage(s)}
            className="flex-shrink-0 text-xs px-3 py-1.5 glass rounded-full border border-white/10 text-slate-400 hover:text-white hover:border-indigo-500/50 transition-all"
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="glass rounded-2xl p-3 border border-white/10 flex items-end gap-3">
        <textarea
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask me anything about campus..."
          rows={1}
          className="flex-1 bg-transparent text-white placeholder-slate-500 resize-none outline-none text-sm leading-relaxed max-h-32"
          style={{ minHeight: '24px' }}
        />
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={toggleVoice}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
              isListening ? 'bg-red-500 text-white animate-pulse' : 'glass text-slate-400 hover:text-white border border-white/10'
            }`}
          >
            {isListening ? <RiMicLine size={18} /> : <RiMicOffLine size={18} />}
          </button>
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
          >
            <RiSendPlaneLine size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatbotPage

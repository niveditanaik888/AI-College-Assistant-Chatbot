const { chatbotResponses } = require('../data/dummyData');

// AI response generator using keyword matching + OpenAI fallback
const generateAIResponse = async (message) => {
  const msg = message.toLowerCase();

  // Try OpenAI if API key is available
  if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
    try {
      const OpenAI = require('openai');
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: `You are an AI assistant for a college campus. You help students with:
            - Timetable and class schedules
            - Exam dates and preparation tips
            - Notes and study materials
            - Faculty information
            - Campus navigation
            - Attendance tracking
            - Study planning
            Keep responses concise, helpful, and friendly. Use emojis occasionally.`
          },
          { role: 'user', content: message }
        ],
        max_tokens: 300,
        temperature: 0.7
      });

      return completion.choices[0].message.content;
    } catch (err) {
      console.log('OpenAI fallback to dummy responses:', err.message);
    }
  }

  // Keyword-based intelligent responses
  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey') || msg.includes('good morning') || msg.includes('good evening')) {
    return chatbotResponses.greetings[Math.floor(Math.random() * chatbotResponses.greetings.length)];
  }
  if (msg.includes('timetable') || msg.includes('schedule') || msg.includes('class') || msg.includes('lecture')) {
    return chatbotResponses.timetable[Math.floor(Math.random() * chatbotResponses.timetable.length)];
  }
  if (msg.includes('exam') || msg.includes('test') || msg.includes('internal') || msg.includes('external')) {
    return chatbotResponses.exams[Math.floor(Math.random() * chatbotResponses.exams.length)];
  }
  if (msg.includes('attendance') || msg.includes('absent') || msg.includes('present') || msg.includes('shortage')) {
    return chatbotResponses.attendance[Math.floor(Math.random() * chatbotResponses.attendance.length)];
  }
  if (msg.includes('notes') || msg.includes('pdf') || msg.includes('material') || msg.includes('study material')) {
    return chatbotResponses.notes[Math.floor(Math.random() * chatbotResponses.notes.length)];
  }
  if (msg.includes('faculty') || msg.includes('professor') || msg.includes('teacher') || msg.includes('sir') || msg.includes('madam')) {
    return chatbotResponses.faculty[Math.floor(Math.random() * chatbotResponses.faculty.length)];
  }
  if (msg.includes('where') || msg.includes('location') || msg.includes('navigate') || msg.includes('find') || msg.includes('direction')) {
    return chatbotResponses.navigation[Math.floor(Math.random() * chatbotResponses.navigation.length)];
  }
  if (msg.includes('study') || msg.includes('prepare') || msg.includes('plan') || msg.includes('revision')) {
    return chatbotResponses.study[Math.floor(Math.random() * chatbotResponses.study.length)];
  }
  if (msg.includes('dsa') || msg.includes('data structure')) {
    return "**Data Structures & Algorithms** is taught by Dr. Priya Sharma. Next class: Monday 9:00 AM in CS-101. Your attendance is 84%. 📚";
  }
  if (msg.includes('dbms') || msg.includes('database')) {
    return "**DBMS** is taught by Prof. Rajesh Kumar. Your attendance is 76%. Next exam: December 22nd. 🗄️";
  }
  if (msg.includes('ml') || msg.includes('machine learning')) {
    return "**Machine Learning** is taught by Dr. Vikram Singh. Your attendance is 70% - needs improvement! Next exam: December 24th. 🤖";
  }
  if (msg.includes('canteen') || msg.includes('food') || msg.includes('lunch')) {
    return "The canteen is open from 8:00 AM to 8:00 PM. It's located near the Sports Complex, 200m from CS Block. Today's special: Veg Thali ₹60 🍽️";
  }
  if (msg.includes('library') || msg.includes('book')) {
    return "The Central Library is open Mon-Sat 8:00 AM to 9:00 PM. Digital resources are available 24/7 on the college portal. 📚";
  }
  if (msg.includes('wifi') || msg.includes('internet')) {
    return "Campus WiFi: Connect to **CampusNet** using your college ID and password. Available in all academic buildings and hostels. 📶";
  }
  if (msg.includes('thank')) {
    return "You're welcome! Feel free to ask anything else. I'm here to help you succeed! 🎓✨";
  }

  return chatbotResponses.default[Math.floor(Math.random() * chatbotResponses.default.length)];
};

// @desc    Send message to chatbot
// @route   POST /api/chatbot/message
const sendMessage = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || message.trim() === '') {
      return res.status(400).json({ success: false, message: 'Message cannot be empty' });
    }

    // Simulate AI thinking delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const response = await generateAIResponse(message.trim());

    res.json({
      success: true,
      data: {
        id: Date.now(),
        message: response,
        timestamp: new Date(),
        type: 'bot'
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get chat suggestions
// @route   GET /api/chatbot/suggestions
const getSuggestions = async (req, res) => {
  const suggestions = [
    "What's my timetable today?",
    "When is my next exam?",
    "Show my attendance status",
    "Find notes for DSA",
    "Where is CS Block?",
    "Contact Dr. Priya Sharma",
    "Generate study plan for ML exam",
    "What's the canteen menu?"
  ];

  res.json({ success: true, data: suggestions });
};

module.exports = { sendMessage, getSuggestions };

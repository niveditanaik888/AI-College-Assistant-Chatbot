// ============================================
// AI Smart Campus Assistant - Main Server
// ============================================
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// ---- Middleware ----
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Serve uploaded files statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ---- API Routes ----
app.use('/api/auth',       require('./routes/auth'));
app.use('/api/chatbot',    require('./routes/chatbot'));
app.use('/api/timetable',  require('./routes/timetable'));
app.use('/api/exams',      require('./routes/exams'));
app.use('/api/notes',      require('./routes/notes'));
app.use('/api/faculty',    require('./routes/faculty'));
app.use('/api/navigation', require('./routes/navigation'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/planner',    require('./routes/planner'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'AI Smart Campus API is running', timestamp: new Date() });
});

// Error handling middleware (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 AI Smart Campus Server running on port ${PORT}`);
  console.log(`📡 API: http://localhost:${PORT}/api/health\n`);
});

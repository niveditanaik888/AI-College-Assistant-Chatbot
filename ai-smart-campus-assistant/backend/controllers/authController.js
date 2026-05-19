const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// In-memory user store (fallback when MongoDB is not available)
const inMemoryUsers = [];

// Generate JWT token
const generateToken = (id, email, name) => {
  return jwt.sign(
    { id, email, name },
    process.env.JWT_SECRET || 'fallback_secret',
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

// @desc    Register user
// @route   POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, password, rollNumber, department, semester } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide name, email and password' });
    }

    // Check if user exists in memory
    const existingUser = inMemoryUsers.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'User already exists with this email' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password: hashedPassword,
      rollNumber: rollNumber || 'CS2024001',
      department: department || 'Computer Engineering',
      semester: semester || 6,
      role: 'student',
      createdAt: new Date()
    };

    inMemoryUsers.push(newUser);

    const token = generateToken(newUser.id, newUser.email, newUser.name);

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        rollNumber: newUser.rollNumber,
        department: newUser.department,
        semester: newUser.semester,
        role: newUser.role
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    // Demo account always works
    if (email === 'demo@campus.edu' && password === 'demo123') {
      const token = generateToken('demo_user', email, 'Demo Student');
      return res.json({
        success: true,
        message: 'Login successful',
        token,
        user: {
          id: 'demo_user',
          name: 'Demo Student',
          email: 'demo@campus.edu',
          rollNumber: 'CS2024001',
          department: 'Computer Engineering',
          semester: 6,
          role: 'student'
        }
      });
    }

    // Check in-memory users
    const user = inMemoryUsers.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    const token = generateToken(user.id, user.email, user.name);

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        rollNumber: user.rollNumber,
        department: user.department,
        semester: user.semester,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
const getMe = async (req, res) => {
  try {
    res.json({
      success: true,
      user: {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
        rollNumber: 'CS2024001',
        department: 'Computer Engineering',
        semester: 6,
        role: 'student'
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { register, login, getMe };

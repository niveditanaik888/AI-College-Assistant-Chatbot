const { notesData } = require('../data/dummyData');
const path = require('path');

// @desc    Get all notes
// @route   GET /api/notes
const getNotes = async (req, res) => {
  try {
    const { subject, semester, search } = req.query;
    let filtered = [...notesData];

    if (subject) filtered = filtered.filter(n => n.subject.toLowerCase().includes(subject.toLowerCase()));
    if (semester) filtered = filtered.filter(n => n.semester === parseInt(semester));
    if (search) filtered = filtered.filter(n =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.subject.toLowerCase().includes(search.toLowerCase()) ||
      n.tags.some(t => t.includes(search.toLowerCase()))
    );

    res.json({ success: true, count: filtered.length, data: filtered });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get note by ID
// @route   GET /api/notes/:id
const getNoteById = async (req, res) => {
  try {
    const note = notesData.find(n => n.id === parseInt(req.params.id));
    if (!note) return res.status(404).json({ success: false, message: 'Note not found' });
    res.json({ success: true, data: note });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Upload notes
// @route   POST /api/notes/upload
const uploadNote = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Please upload a file' });
    }

    const newNote = {
      id: notesData.length + 1,
      subject: req.body.subject || 'General',
      title: req.body.title || req.file.originalname,
      semester: parseInt(req.body.semester) || 6,
      type: 'PDF',
      size: `${(req.file.size / (1024 * 1024)).toFixed(1)} MB`,
      uploadedBy: req.user?.name || 'Student',
      date: new Date().toISOString().split('T')[0],
      downloads: 0,
      tags: req.body.tags ? req.body.tags.split(',') : [],
      filePath: req.file.path
    };

    notesData.push(newNote);
    res.status(201).json({ success: true, message: 'Note uploaded successfully', data: newNote });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get AI summary of a note
// @route   GET /api/notes/:id/summary
const getNoteSummary = async (req, res) => {
  try {
    const note = notesData.find(n => n.id === parseInt(req.params.id));
    if (!note) return res.status(404).json({ success: false, message: 'Note not found' });

    // AI-generated summary (dummy)
    const summaries = {
      'Data Structures & Algorithms': 'This unit covers fundamental data structures including arrays (O(1) access), linked lists (O(n) traversal), trees (hierarchical data), and graphs (network relationships). Key algorithms include BFS, DFS, and various sorting techniques.',
      'Database Management Systems': 'Covers relational database concepts, SQL queries, normalization (1NF-3NF-BCNF), ER diagrams, transaction management (ACID properties), and indexing strategies for performance optimization.',
      'Machine Learning': 'Introduces supervised learning (regression, classification), unsupervised learning (clustering), and neural networks. Key algorithms: Linear Regression, Decision Trees, K-Means, and basic Neural Network architectures.',
      'Computer Networks': 'Explains the OSI 7-layer model, TCP/IP protocol suite, routing algorithms (Dijkstra, Bellman-Ford), network security (SSL/TLS, firewalls), and wireless networking standards.',
      'Web Technologies': 'Comprehensive guide to React.js including components, hooks (useState, useEffect), routing, state management, and modern JavaScript (ES6+) features for building dynamic web applications.',
      'Operating Systems': 'Covers process management (scheduling algorithms), memory management (paging, segmentation), file systems, deadlock detection/prevention, and inter-process communication.',
      'Software Engineering': 'Explains SDLC models (Waterfall, Agile, Scrum), software design patterns, testing methodologies (unit, integration, system), and project management techniques.'
    };

    const summary = summaries[note.subject] || `This document covers key concepts in ${note.subject}. It includes theoretical foundations, practical examples, and important formulas/algorithms relevant to the subject.`;

    res.json({ success: true, data: { noteId: note.id, title: note.title, summary, generatedAt: new Date() } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getNotes, getNoteById, uploadNote, getNoteSummary };

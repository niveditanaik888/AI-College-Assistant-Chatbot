// @desc    Generate AI study plan
// @route   POST /api/planner/generate
const generateStudyPlan = async (req, res) => {
  try {
    const { subjects, examDate, hoursPerDay } = req.body;

    const subjectList = subjects || ['DSA', 'DBMS', 'ML', 'Networks', 'OS'];
    const hours = hoursPerDay || 6;
    const daysLeft = examDate
      ? Math.ceil((new Date(examDate) - new Date()) / (1000 * 60 * 60 * 24))
      : 14;

    // AI-generated study plan
    const plan = {
      totalDays: daysLeft,
      hoursPerDay: hours,
      totalHours: daysLeft * hours,
      schedule: subjectList.map((subject, index) => ({
        subject,
        allocatedHours: Math.floor(hours / subjectList.length) + (index < hours % subjectList.length ? 1 : 0),
        priority: index < 2 ? 'High' : index < 4 ? 'Medium' : 'Low',
        topics: getTopicsForSubject(subject),
        tips: getTipsForSubject(subject)
      })),
      dailySchedule: generateDailySchedule(daysLeft, subjectList, hours),
      recommendations: [
        '📚 Start with your weakest subject first',
        '⏰ Take 10-minute breaks every 50 minutes (Pomodoro technique)',
        '📝 Make summary notes after each topic',
        '🔄 Revise previous day\'s topics for 15 minutes each morning',
        '💤 Get 7-8 hours of sleep for better retention'
      ]
    };

    res.json({ success: true, data: plan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getTopicsForSubject = (subject) => {
  const topics = {
    'DSA': ['Arrays & Strings', 'Linked Lists', 'Stacks & Queues', 'Trees', 'Graphs', 'Sorting & Searching'],
    'DBMS': ['ER Diagrams', 'Relational Model', 'SQL Queries', 'Normalization', 'Transactions', 'Indexing'],
    'ML': ['Linear Regression', 'Logistic Regression', 'Decision Trees', 'SVM', 'Clustering', 'Neural Networks'],
    'Networks': ['OSI Model', 'TCP/IP', 'Routing Protocols', 'DNS & HTTP', 'Network Security', 'Wireless Networks'],
    'OS': ['Process Management', 'CPU Scheduling', 'Memory Management', 'File Systems', 'Deadlocks', 'I/O Systems']
  };
  return topics[subject] || ['Topic 1', 'Topic 2', 'Topic 3', 'Topic 4'];
};

const getTipsForSubject = (subject) => {
  const tips = {
    'DSA': 'Practice coding problems daily on LeetCode. Focus on time complexity analysis.',
    'DBMS': 'Write SQL queries by hand. Draw ER diagrams for practice scenarios.',
    'ML': 'Implement algorithms from scratch in Python. Understand the math behind each algorithm.',
    'Networks': 'Use Wireshark to analyze packets. Draw network diagrams for each protocol.',
    'OS': 'Simulate scheduling algorithms on paper. Understand the trade-offs between algorithms.'
  };
  return tips[subject] || 'Review lecture notes and practice past papers.';
};

const generateDailySchedule = (days, subjects, hoursPerDay) => {
  const schedule = [];
  for (let i = 1; i <= Math.min(days, 7); i++) {
    const daySubjects = subjects.slice(0, Math.min(3, subjects.length));
    schedule.push({
      day: `Day ${i}`,
      sessions: daySubjects.map((sub, idx) => ({
        time: `${9 + idx * 2}:00 - ${11 + idx * 2}:00`,
        subject: sub,
        activity: idx === 0 ? 'New Topics' : idx === 1 ? 'Practice Problems' : 'Revision'
      }))
    });
  }
  return schedule;
};

// @desc    Get study tips
// @route   GET /api/planner/tips
const getStudyTips = async (req, res) => {
  const tips = [
    { category: 'Focus', tip: 'Use the Pomodoro Technique: 25 min study, 5 min break', icon: '⏱️' },
    { category: 'Memory', tip: 'Use spaced repetition - review material at increasing intervals', icon: '🧠' },
    { category: 'Notes', tip: 'Use the Cornell Note-Taking System for better retention', icon: '📝' },
    { category: 'Health', tip: 'Exercise for 30 minutes daily to boost brain function', icon: '💪' },
    { category: 'Sleep', tip: 'Sleep 7-8 hours. Memory consolidation happens during sleep', icon: '😴' },
    { category: 'Practice', tip: 'Teach concepts to others - the best way to learn', icon: '👥' }
  ];
  res.json({ success: true, data: tips });
};

module.exports = { generateStudyPlan, getStudyTips };

const { examsData } = require('../data/dummyData');

// @desc    Get all exams
// @route   GET /api/exams
const getExams = async (req, res) => {
  try {
    const now = new Date();
    const examsWithCountdown = examsData.map(exam => {
      const examDate = new Date(exam.date);
      const diffTime = examDate - now;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return { ...exam, daysLeft: diffDays > 0 ? diffDays : 0, isPast: diffDays < 0 };
    });

    res.json({ success: true, data: examsWithCountdown });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get upcoming exams
// @route   GET /api/exams/upcoming
const getUpcomingExams = async (req, res) => {
  try {
    const now = new Date();
    const upcoming = examsData
      .filter(exam => new Date(exam.date) > now)
      .map(exam => {
        const diffDays = Math.ceil((new Date(exam.date) - now) / (1000 * 60 * 60 * 24));
        return { ...exam, daysLeft: diffDays };
      })
      .sort((a, b) => new Date(a.date) - new Date(b.date));

    res.json({ success: true, data: upcoming });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getExams, getUpcomingExams };

const { attendanceData } = require('../data/dummyData');

// @desc    Get attendance data
// @route   GET /api/attendance
const getAttendance = async (req, res) => {
  try {
    // Add AI prediction for each subject
    const enriched = {
      ...attendanceData,
      subjects: attendanceData.subjects.map(sub => {
        const needed = Math.max(0, Math.ceil((0.75 * sub.total - sub.attended) / 0.25));
        const canMiss = Math.floor((sub.attended - 0.75 * sub.total) / 0.75);
        return {
          ...sub,
          classesNeeded: needed,
          canMissClasses: Math.max(0, canMiss),
          prediction: sub.percentage >= 75 ? 'On Track' : sub.percentage >= 65 ? 'At Risk' : 'Critical'
        };
      })
    };

    res.json({ success: true, data: enriched });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get attendance prediction
// @route   GET /api/attendance/predict
const predictAttendance = async (req, res) => {
  try {
    const predictions = attendanceData.subjects.map(sub => {
      const needed = Math.max(0, Math.ceil((0.75 * sub.total - sub.attended) / 0.25));
      return {
        subject: sub.subject,
        current: sub.percentage,
        status: sub.status,
        message: sub.percentage >= 75
          ? `✅ You can miss ${Math.floor((sub.attended - 0.75 * sub.total) / 0.75)} more classes`
          : `⚠️ Attend ${needed} more classes to reach 75%`
      };
    });

    res.json({ success: true, data: predictions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getAttendance, predictAttendance };
